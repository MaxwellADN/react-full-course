import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import db, { seed } from './db.js';

const PORT = Number(process.env.PORT) || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev-only-secret-change-me';
const CORS_ORIGIN = (process.env.CORS_ORIGIN || 'http://localhost:5173').split(',').map((s) => s.trim());
const STATUSES = ['todo', 'in_progress', 'done'];
const PRIORITIES = ['low', 'medium', 'high'];

seed();

const app = express();
app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());

const publicUser = (u) => ({ id: u.id, email: u.email, name: u.name });
const signToken = (u) => jwt.sign({ sub: u.id }, JWT_SECRET, { expiresIn: '7d' });

function auth(req, res, next) {
  const [scheme, token] = (req.headers.authorization || '').split(' ');
  if (scheme !== 'Bearer' || !token) return res.status(401).json({ error: 'Missing token' });
  try {
    const { sub } = jwt.verify(token, JWT_SECRET);
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(sub);
    if (!user) return res.status(401).json({ error: 'Invalid token' });
    req.user = user;
    next();
  } catch {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

// Auth
app.post('/api/auth/register', (req, res) => {
  const { email, password, name } = req.body ?? {};
  if (!email || !password || !name) return res.status(400).json({ error: 'name, email and password are required' });
  if (String(password).length < 6) return res.status(400).json({ error: 'Password must be at least 6 characters' });
  const normalized = String(email).trim().toLowerCase();
  if (db.prepare('SELECT 1 FROM users WHERE email = ?').get(normalized))
    return res.status(409).json({ error: 'Email already registered' });
  const { lastInsertRowid } = db
    .prepare('INSERT INTO users (email, name, password_hash) VALUES (?, ?, ?)')
    .run(normalized, String(name).trim(), bcrypt.hashSync(String(password), 10));
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(lastInsertRowid);
  res.status(201).json({ token: signToken(user), user: publicUser(user) });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password) return res.status(400).json({ error: 'email and password are required' });
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(String(email).trim().toLowerCase());
  if (!user || !bcrypt.compareSync(String(password), user.password_hash))
    return res.status(401).json({ error: 'Invalid email or password' });
  res.json({ token: signToken(user), user: publicUser(user) });
});

app.get('/api/auth/me', auth, (req, res) => res.json({ user: publicUser(req.user) }));

// Projects & tasks
app.get('/api/projects', auth, (_req, res) => {
  res.json(db.prepare('SELECT * FROM projects ORDER BY id').all());
});

const getTask = (id) => db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
const projectExists = (id) => db.prepare('SELECT 1 FROM projects WHERE id = ?').get(id);

app.get('/api/projects/:id/tasks', auth, (req, res) => {
  if (!projectExists(req.params.id)) return res.status(404).json({ error: 'Project not found' });
  res.json(db.prepare('SELECT * FROM tasks WHERE project_id = ? ORDER BY id').all(req.params.id));
});

function validate(body, partial) {
  const { title, description, status, priority, assignee } = body ?? {};
  if (!partial && (typeof title !== 'string' || !title.trim())) return 'title is required';
  if (partial && title !== undefined && (typeof title !== 'string' || !title.trim())) return 'title cannot be empty';
  if (status !== undefined && !STATUSES.includes(status)) return `status must be one of ${STATUSES.join(', ')}`;
  if (priority !== undefined && !PRIORITIES.includes(priority)) return `priority must be one of ${PRIORITIES.join(', ')}`;
  if (description !== undefined && description !== null && typeof description !== 'string') return 'description must be a string';
  if (assignee !== undefined && assignee !== null && typeof assignee !== 'string') return 'assignee must be a string or null';
  return null;
}

app.post('/api/projects/:id/tasks', auth, (req, res) => {
  if (!projectExists(req.params.id)) return res.status(404).json({ error: 'Project not found' });
  const err = validate(req.body, false);
  if (err) return res.status(400).json({ error: err });
  const { title, description, status = 'todo', priority = 'medium', assignee } = req.body;
  const { lastInsertRowid } = db
    .prepare('INSERT INTO tasks (project_id, title, description, status, priority, assignee) VALUES (?, ?, ?, ?, ?, ?)')
    .run(req.params.id, title.trim(), description ?? '', status, priority, assignee || null);
  res.status(201).json(getTask(lastInsertRowid));
});

app.patch('/api/tasks/:id', auth, (req, res) => {
  const task = getTask(req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  const err = validate(req.body, true);
  if (err) return res.status(400).json({ error: err });
  const next = { ...task };
  for (const k of ['title', 'description', 'status', 'priority', 'assignee'])
    if (req.body[k] !== undefined) next[k] = req.body[k];
  db.prepare('UPDATE tasks SET title=?, description=?, status=?, priority=?, assignee=? WHERE id=?')
    .run(next.title.trim(), next.description ?? '', next.status, next.priority, next.assignee || null, task.id);
  res.json(getTask(task.id));
});

app.delete('/api/tasks/:id', auth, (req, res) => {
  const { changes } = db.prepare('DELETE FROM tasks WHERE id = ?').run(req.params.id);
  if (!changes) return res.status(404).json({ error: 'Task not found' });
  res.status(204).end();
});

app.use((_req, res) => res.status(404).json({ error: 'Not found' }));
app.use((err, _req, res, _next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON' });
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => console.log(`TaskFlow API listening on http://localhost:${PORT}`));
