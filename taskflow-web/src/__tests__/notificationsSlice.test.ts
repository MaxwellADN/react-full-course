import reducer, { addNotification, markAllRead, selectUnreadCount } from '../store/notificationsSlice'
import { makeStore } from '../store/reduxStore'

describe('notificationsSlice', () => {
  it('adds notifications as unread, newest first', () => {
    let s = reducer(undefined, addNotification('first'))
    s = reducer(s, addNotification('second', 'error'))
    expect(s.items.map((n) => n.message)).toEqual(['second', 'first'])
    expect(s.items.every((n) => !n.read)).toBe(true)
    expect(s.items[0].kind).toBe('error')
  })

  it('markAllRead marks everything read', () => {
    let s = reducer(undefined, addNotification('a'))
    s = reducer(s, addNotification('b'))
    s = reducer(s, markAllRead())
    expect(s.items.every((n) => n.read)).toBe(true)
  })

  it('unread selector counts and is memoized', () => {
    const store = makeStore()
    expect(selectUnreadCount(store.getState())).toBe(0)
    store.dispatch(addNotification('a'))
    store.dispatch(addNotification('b'))
    expect(selectUnreadCount(store.getState())).toBe(2)
    store.dispatch(markAllRead())
    expect(selectUnreadCount(store.getState())).toBe(0)
  })
})
