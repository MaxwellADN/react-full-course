import { Provider } from 'react-redux'
import { store, useAppDispatch, useAppSelector } from './store'
import { added, cleared, markAllRead, markRead, selectItems, selectUnreadCount } from './store/notificationsSlice'

const messages = ['Build passed', 'New comment on TaskFlow', 'Deploy finished', 'Review requested']

function Badge() {
  const count = useAppSelector(selectUnreadCount)
  return (
    <span
      aria-label={`${count} unread`}
      style={{ background: count ? '#ef4444' : '#334155', borderRadius: 999, padding: '2px 10px', marginLeft: 8, fontSize: 14 }}
    >
      {count}
    </span>
  )
}

function List() {
  const items = useAppSelector(selectItems)
  const dispatch = useAppDispatch()
  if (!items.length) return <p style={{ color: '#94a3b8' }}>No notifications.</p>
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {items.map((n) => (
        <li key={n.id} style={{ margin: '8px 0', opacity: n.read ? 0.5 : 1 }}>
          {n.message}{' '}
          {!n.read && <button onClick={() => dispatch(markRead(n.id))}>Mark read</button>}
        </li>
      ))}
    </ul>
  )
}

function Controls() {
  const dispatch = useAppDispatch()
  return (
    <div style={{ display: 'flex', gap: 8, margin: '16px 0' }}>
      <button onClick={() => dispatch(added(messages[Math.floor(Math.random() * messages.length)]))}>
        Add notification
      </button>
      <button onClick={() => dispatch(markAllRead())}>Mark all read</button>
      <button onClick={() => dispatch(cleared())}>Clear</button>
    </div>
  )
}

export default function App() {
  return (
    <Provider store={store}>
      <h1>Redux Toolkit<Badge /></h1>
      <Controls />
      <List />
    </Provider>
  )
}
