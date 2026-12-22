import { queryOptions, useMutation, useQuery, useQueryClient, useSuspenseQuery } from '@tanstack/react-query'
import { api } from '../api/client'
import { useAppDispatch } from '../store/reduxStore'
import { addNotification } from '../store/notificationsSlice'
import { STATUSES, type NewTaskInput, type Task, type TaskStatus } from '../types'

export const projectsKey = ['projects'] as const
export const tasksKey = (projectId: number | string) => ['tasks', Number(projectId)] as const

export const tasksQuery = (projectId: number | string) =>
  queryOptions({ queryKey: tasksKey(projectId), queryFn: () => api.getTasks(projectId), staleTime: 30_000 })

export const statusLabel = (s: TaskStatus) => STATUSES.find((x) => x.id === s)?.label ?? s

export function useProjects() {
  return useQuery({ queryKey: projectsKey, queryFn: api.getProjects, staleTime: 60_000 })
}

export function useSuspenseTasks(projectId: number | string) {
  return useSuspenseQuery(tasksQuery(projectId))
}

export function prefetchTasks(qc: ReturnType<typeof useQueryClient>, projectId: number | string) {
  return qc.prefetchQuery(tasksQuery(projectId))
}

export function useCreateTask(projectId: number | string) {
  const qc = useQueryClient()
  const dispatch = useAppDispatch()
  return useMutation({
    mutationFn: (input: NewTaskInput) => api.createTask(projectId, input),
    onSuccess: (task) => {
      qc.setQueryData<Task[]>(tasksKey(projectId), (old = []) => [...old, task])
      dispatch(addNotification(`Created "${task.title}"`, 'success'))
    },
    onError: (e: Error) => dispatch(addNotification(`Could not create task: ${e.message}`, 'error')),
  })
}

export function useMoveTask(projectId: number | string) {
  const qc = useQueryClient()
  const dispatch = useAppDispatch()
  const key = tasksKey(projectId)
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: TaskStatus }) => api.moveTask(id, status),
    onMutate: async ({ id, status }) => {
      await qc.cancelQueries({ queryKey: key })
      const previous = qc.getQueryData<Task[]>(key)
      qc.setQueryData<Task[]>(key, (old = []) => old.map((t) => (t.id === id ? { ...t, status } : t)))
      return { previous }
    },
    onError: (e, _vars, ctx) => {
      if (ctx?.previous) qc.setQueryData(key, ctx.previous)
      dispatch(addNotification(`Move failed, changes rolled back: ${e.message}`, 'error'))
    },
    onSuccess: (task) => {
      dispatch(addNotification(`Moved "${task.title}" to ${statusLabel(task.status)}`, 'info'))
    },
    onSettled: () => qc.invalidateQueries({ queryKey: key }),
  })
}

export function useDeleteTask(projectId: number | string) {
  const qc = useQueryClient()
  const dispatch = useAppDispatch()
  const key = tasksKey(projectId)
  return useMutation({
    mutationFn: (task: Task) => api.deleteTask(task.id),
    onMutate: async (task) => {
      await qc.cancelQueries({ queryKey: key })
      const previous = qc.getQueryData<Task[]>(key)
      qc.setQueryData<Task[]>(key, (old = []) => old.filter((t) => t.id !== task.id))
      return { previous }
    },
    onError: (e, _task, ctx) => {
      if (ctx?.previous) qc.setQueryData(key, ctx.previous)
      dispatch(addNotification(`Delete failed: ${e.message}`, 'error'))
    },
    onSuccess: (_d, task) => dispatch(addNotification(`Deleted "${task.title}"`, 'info')),
    onSettled: () => qc.invalidateQueries({ queryKey: key }),
  })
}
