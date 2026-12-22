import { useState } from 'react'

export function CounterDemo() {
  const [count, setCount] = useState(0)

  function handleTriple() {
    // Functional updater uses the latest queued state
    setCount((prev) => prev + 1)
    setCount((prev) => prev + 1)
    setCount((prev) => prev + 1)
  }

  return (
    <div style={{ background: '#1e293b', padding: 20, borderRadius: 12, marginBottom: 20 }}>
      <h2 style={{ marginTop: 0 }}>Count: {count}</h2>
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={() => setCount((c) => c + 1)} style={{ padding: '8px 16px', borderRadius: 8, background: '#4f46e5', color: '#fff', border: 'none', cursor: 'pointer' }}>
          +1
        </button>
        <button onClick={handleTriple} style={{ padding: '8px 16px', borderRadius: 8, background: '#0ea5e9', color: '#fff', border: 'none', cursor: 'pointer' }}>
          +3 (Functional Updater)
        </button>
      </div>
    </div>
  )
}
