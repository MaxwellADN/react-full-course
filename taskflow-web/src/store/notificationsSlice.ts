import { createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface AppNotification {
  id: string
  message: string
  kind: 'info' | 'success' | 'error'
  read: boolean
  createdAt: number
}

export interface NotificationsState {
  items: AppNotification[]
}

const initialState: NotificationsState = { items: [] }

let counter = 0

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: {
      reducer(state, action: PayloadAction<AppNotification>) {
        state.items.unshift(action.payload)
      },
      prepare(message: string, kind: AppNotification['kind'] = 'info') {
        return {
          payload: { id: `n${Date.now()}-${++counter}`, message, kind, read: false, createdAt: Date.now() },
        }
      },
    },
    markAllRead(state) {
      state.items.forEach((n) => {
        n.read = true
      })
    },
  },
})

export const { addNotification, markAllRead } = notificationsSlice.actions
export default notificationsSlice.reducer

type RootLike = { notifications: NotificationsState }

export const selectNotifications = (s: RootLike) => s.notifications.items
export const selectUnreadNotifications = createSelector([selectNotifications], (items) =>
  items.filter((n) => !n.read),
)
export const selectUnreadCount = createSelector([selectUnreadNotifications], (unread) => unread.length)
