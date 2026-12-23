import { Fragment, useEffect, useRef, useState } from 'react'
import TextField from './components/TextField'

const fmt = (ms: number) => (ms / 1000).toFixed(1) + 's'

export default function App() {
  const [elapsed, setElapsed] = useState(0)
  const [running, setRunning] = useState(false)
  const intervalId = useRef<number | null>(null) // mutable value that doesn't trigger renders
  const nameRef = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const [fragmentInfo, setFragmentInfo] = useState('')

  function start() {
    if (intervalId.current !== null) return
    const startedAt = Date.now() - elapsed
    intervalId.current = window.setInterval(() => setElapsed(Date.now() - startedAt), 100)
    setRunning(true)
  }

  function stop() {
    if (intervalId.current !== null) clearInterval(intervalId.current)
    intervalId.current = null
    setRunning(false)
  }

  function reset() {
    stop()
    setElapsed(0)
  }

  useEffect(() => () => { // clear on unmount
    if (intervalId.current !== null) clearInterval(intervalId.current)
  }, [])

  return (
    <>
      <h1>Refs</h1>
      <p>useRef for mutable values and DOM nodes.</p>

      <h2>Stopwatch (interval ID in a ref)</h2>
      <div className="card row">
        <strong style={{ fontSize: '1.6rem', minWidth: 90 }}>{fmt(elapsed)}</strong>
        <button onClick={start} disabled={running}>Start</button>
        <button className="ghost" onClick={stop} disabled={!running}>Stop</button>
        <button className="ghost" onClick={reset}>Reset</button>
      </div>

      <h2>Focus a DOM node (ref as prop)</h2>
      <div className="card row" style={{ alignItems: 'end' }}>
        <TextField label="Your name" ref={nameRef} placeholder="Alex" />
        <button onClick={() => nameRef.current?.focus()}>Focus input</button>
      </div>

      <h2>Fragment Ref (React 19.2)</h2>
      <div className="card">
        <Fragment
          ref={(fragment) => {
            if (!fragment) return
            setFragmentInfo(`Fragment ref attached: ${fragment.getClientRects().length} boxes measured`)
            // Ref callback cleanup: returned function runs on unmount / ref change.
            return () => setFragmentInfo('')
          }}
        >
          <span className="muted">Child A · </span>
          <span className="muted">Child B · </span>
          <span className="muted">Child C</span>
        </Fragment>
        <p>{fragmentInfo}</p>
      </div>

      <div className="row">
        <button onClick={() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' })}>Scroll to bottom</button>
      </div>
      <div style={{ height: 600 }} className="muted">…lots of content…</div>
      <div ref={bottomRef} className="card">You made it to the bottom 👇</div>
    </>
  )
}
