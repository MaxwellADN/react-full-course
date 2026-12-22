import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

export interface Task {
  id: number
  title: string
  done: boolean
}

// Local fake API with artificial latency (no server needed).
let db: Task[] = [
  { id: 1, title: 'Learn useQuery', done: true },
  { id: 2, title: 'Try optimistic updates', done: false },
  { id: 3, title: 'Prefetch on hover', done: false },
]
const delay = (ms = 600) => new Promise((r) => setTimeout(r, ms))

export const api = {
  async list(): Promise<Task[]> {
    await delay()
    return db.map((t) => ({ ...t }))
  },
  async toggle(id: number): Promise<Task> {
    await delay(1000)
    if (id === 3 && Math.random() < 0.3) throw new Error('Random server failure')
    db = db.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    return db.find((t) => t.id === id)!
  },
}

export const tasksQuery = queryOptions({
  queryKey: ['tasks'],
  queryFn: api.list,
})

export function useTasks() {
  return useQuery(tasksQuery)
}

export function usePrefetchTasks() {
  const qc = useQueryClient()
  return () => qc.prefetchQuery(tasksQuery)
}

export function useToggleTask() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: api.toggle,
    onMutate: async (id: number) => {
      await qc.cancelQueries({ queryKey: tasksQuery.queryKey })
      const previous = qc.getQueryData<Task[]>(tasksQuery.queryKey)
      qc.setQueryData<Task[]>(tasksQuery.queryKey, (old = []) =>
        old.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
      )
      return { previous }
    },
    onError: (_err, _id, ctx) => {
      if (ctx?.previous) qc.setQueryData(tasksQuery.queryKey, ctx.previous) // rollback
    },
    onSettled: () => qc.invalidateQueries({ queryKey: tasksQuery.queryKey }),
  })
}
