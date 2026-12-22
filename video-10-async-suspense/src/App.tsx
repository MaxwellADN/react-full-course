import { Activity, Suspense, use, useState } from 'react'
import { ErrorBoundary, type FallbackProps } from 'react-error-boundary'

interface Project { id: number; name: string; owner: string }

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

// use() needs a stable promise: cache it outside render, keyed by input.
const cache = new Map<string, Promise<Project[]>>()
function loadProjects(key: string): Promise<Project[]> {
  if (!cache.has(key)) {
    cache.set(key, sleep(1000).then(() => {
      if (key === 'broken') throw new Error('Server returned 500')
      return [
        { id: 1, name: 'TaskFlow Web', owner: 'Alex' },
        { id: 2, name: 'TaskFlow API', owner: 'Sam' },
      ]
    }))
  }
  return cache.get(key)!
}

function ProjectList({ source }: { source: string }) {
  const projects = use(loadProjects(source)) // suspends until resolved, throws on reject
  return (
    <ul className="card">
      {projects.map((p) => (
        <li key={p.id}><span>{p.name}</span><span className="muted">{p.owner}</span></li>
      ))}
    </ul>
  )
}

function ErrorFallback({ error, resetErrorBoundary }: FallbackProps) {
  return (
    <div className="card" role="alert">
      <p className="error">Something went wrong: {(error as Error).message}</p>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  )
}

function Counter() {
  const [n, setN] = useState(0)
  return <button onClick={() => setN(n + 1)}>Clicked {n} times (state survives tab switch)</button>
}

export default function App() {
  const [source, setSource] = useState('ok')
  const [tab, setTab] = useState<'projects' | 'counter'>('projects')

  function fix() {
    cache.delete('broken') // drop the rejected promise before retrying
    setSource('ok')
  }

  return (
    <>
      <h1>Async &amp; Suspense</h1>
      <p>use(), Suspense, ErrorBoundary and Activity.</p>

      <div className="row">
        <button className="ghost" onClick={() => setSource('ok')}>Load OK</button>
        <button className="ghost" onClick={() => setSource('broken')}>Load broken</button>
      </div>
      <ErrorBoundary FallbackComponent={ErrorFallback} onReset={fix} resetKeys={[source]}>
        <Suspense fallback={<p className="muted">Loading projects…</p>}>
          <ProjectList source={source} />
        </Suspense>
      </ErrorBoundary>

      <h2>{'<Activity>'} keeps hidden UI state</h2>
      <nav>
        <button className={tab === 'projects' ? '' : 'ghost'} onClick={() => setTab('projects')}>Projects</button>
        <button className={tab === 'counter' ? '' : 'ghost'} onClick={() => setTab('counter')}>Counter</button>
      </nav>
      <Activity mode={tab === 'projects' ? 'visible' : 'hidden'}>
        <p className="card">Projects tab content (hidden, not unmounted).</p>
      </Activity>
      <Activity mode={tab === 'counter' ? 'visible' : 'hidden'}>
        <div className="card"><Counter /></div>
      </Activity>
    </>
  )
}
