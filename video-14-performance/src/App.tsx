import { DeferredList, TransitionList } from './SlowList'

export default function App() {
  return (
    <>
      <h1>Performance</h1>
      <p style={{ color: '#94a3b8' }}>
        React Compiler is on (see vite.config.ts), so no manual memoization below.
      </p>
      <DeferredList />
      <TransitionList />
    </>
  )
}
