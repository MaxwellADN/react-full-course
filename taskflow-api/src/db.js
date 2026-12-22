import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';

const db = new Database(process.env.DB_PATH || 'taskflow.db');
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo','in_progress','done')),
  priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low','medium','high')),
  assignee TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_tasks_project ON tasks(project_id);
`);

export function seed() {
  if (!db.prepare('SELECT 1 FROM users LIMIT 1').get()) {
    db.prepare('INSERT INTO users (email, name, password_hash) VALUES (?, ?, ?)')
      .run('demo@taskflow.dev', 'Alex Rivera', bcrypt.hashSync('demo1234', 10));
  }
  if (db.prepare('SELECT 1 FROM projects LIMIT 1').get()) return;

  const addProject = db.prepare('INSERT INTO projects (name, description) VALUES (?, ?)');
  const addTask = db.prepare(
    'INSERT INTO tasks (project_id, title, description, status, priority, assignee) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const data = [
    ['Website Redesign', 'Refresh the marketing site with a new brand identity', [
      ['Audit existing site content', 'Inventory pages and flag outdated copy', 'done', 'medium', 'Alex Rivera'],
      ['Design new homepage mockups', 'Hero, features and pricing sections in Figma', 'in_progress', 'high', 'Jordan Lee'],
      ['Implement responsive navigation', 'Mobile-first nav with accessible menu', 'todo', 'medium', 'Sam Patel'],
      ['Set up analytics tracking', 'Add privacy-friendly analytics and conversion events', 'todo', 'low', null],
    ]],
    ['Mobile App v2', 'Second major release of the iOS and Android apps', [
      ['Migrate to new navigation library', 'Replace legacy stack navigator', 'in_progress', 'high', 'Sam Patel'],
      ['Add offline mode for tasks', 'Cache tasks locally and sync on reconnect', 'todo', 'high', 'Alex Rivera'],
      ['Fix push notification crash on Android 14', 'Crash when app is cold-started from a notification', 'done', 'high', 'Jordan Lee'],
      ['Update onboarding screens', 'New illustrations and shorter flow', 'todo', 'low', null],
    ]],
    ['API Platform', 'Public developer API and supporting infrastructure', [
      ['Write OpenAPI specification', 'Document all public endpoints', 'done', 'medium', 'Alex Rivera'],
      ['Implement rate limiting', 'Per-key limits with sensible defaults', 'in_progress', 'high', 'Jordan Lee'],
      ['Add webhook delivery retries', 'Exponential backoff with dead-letter queue', 'todo', 'medium', 'Sam Patel'],
      ['Publish developer portal', 'Docs site with API key self-service', 'done', 'low', null],
    ]],
  ];
  db.transaction(() => {
    for (const [name, desc, tasks] of data) {
      const { lastInsertRowid } = addProject.run(name, desc);
      for (const t of tasks) addTask.run(lastInsertRowid, ...t);
    }
  })();
}

export default db;
