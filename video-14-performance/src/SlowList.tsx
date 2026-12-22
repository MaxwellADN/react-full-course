import { useDeferredValue, useState, useTransition } from 'react'

const ALL = Array.from({ length: 5000 }, (_, i) => `Task #${i + 1} — item ${(i * 7919) % 5000}`)

function Row({ text }: { text: string }) {
  // Artificially slow row so the difference is visible
  const start = performance.now()
  while (performance.now() - start < 0.05) { /* burn */ }
  return <li>{text}</li>
}

export function DeferredList() {
  const [query, setQuery] = useState('')
  const deferred = useDeferredValue(query) // lags behind while rendering is busy
  const items = ALL.filter((t) => t.includes(deferred))
  return (
    <section>
      <h2>useDeferredValue</h2>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter 5000 items" />
      <p style={{ color: '#94a3b8' }}>
        {items.length} matches {query !== deferred && '(updating…)'}
      </p>
      <ul style={{ maxHeight: 200, overflow: 'auto', opacity: query !== deferred ? 0.5 : 1 }}>
        {items.map((t) => <Row key={t} text={t} />)}
      </ul>
    </section>
  )
}

export function TransitionList() {
  const [page, setPage] = useState(0)
  const [isPending, startTransition] = useTransition()
  const items = ALL.slice(page * 1000, page * 1000 + 1000)
  return (
    <section>
      <h2>useTransition</h2>
      {[0, 1, 2, 3, 4].map((p) => (
        <button key={p} onClick={() => startTransition(() => setPage(p))} style={{ marginRight: 6 }}>
          Page {p + 1}
        </button>
      ))}
      {isPending && <span> loading…</span>}
      <ul style={{ maxHeight: 200, overflow: 'auto', opacity: isPending ? 0.5 : 1 }}>
        {items.map((t) => <Row key={t} text={t} />)}
      </ul>
    </section>
  )
}
