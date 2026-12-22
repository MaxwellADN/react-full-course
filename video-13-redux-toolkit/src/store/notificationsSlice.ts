import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface Notification {
  id: number
  message: string
  read: boolean
}

interface State {
  items: Notification[]
  nextId: number
}

const initialState: State = { items: [], nextId: 1 }

const slice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    added(state, action: PayloadAction<string>) {
      // Immer lets us "mutate" safely
      state.items.unshift({ id: state.nextId++, message: action.payload, read: false })
    },
    markRead(state, action: PayloadAction<number>) {
      const n = state.items.find((i) => i.id === action.payload)
      if (n) n.read = true
    },
    markAllRead(state) {
      state.items.forEach((i) => (i.read = true))
    },
    cleared(state) {
      state.items = []
    },
  },
})

export const { added, markRead, markAllRead, cleared } = slice.actions
export default slice.reducer

type Root = { notifications: State }
const selectItems = (s: Root) => s.notifications.items

export const selectUnread = createSelector([selectItems], (items) => items.filter((i) => !i.read))
export const selectUnreadCount = createSelector([selectUnread], (u) => u.length)
export { selectItems }
