export default function App() {
  const name = 'Alex'
  const year = new Date().getFullYear()

  return (
    <>
      <h1 className="title" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
        Hello, {name}! Welcome to React 19.3 ({year})
      </h1>
      <p style={{ color: '#94a3b8', fontSize: '1.2rem' }}>
        JSX lets you write HTML-like markup right inside TypeScript.
      </p>
      <div style={{ marginTop: '1.5rem' }}>
        <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem' }}>
          Email address
        </label>
        <input
          id="email"
          type="email"
          placeholder="alex@taskflow.dev"
          style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid #334155', background: '#1e293b', color: '#fff', fontSize: '1rem', width: 320 }}
        />
      </div>
    </>
  )
}
