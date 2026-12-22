import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, Navigate, useParams } from 'react-router'
import AppLayout, { useAuth } from './components/AppLayout'
import LoginPage from './components/LoginPage'

const SettingsPage = lazy(() => import('./components/SettingsPage'))

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

function ProjectsPage() {
  return (
    <>
      <h1>Projects</h1>
      <ul className="card">
        {['alpha', 'beta', 'gamma'].map((id) => (
          <li key={id}><a href={`/projects/${id}`}>Project {id}</a></li>
        ))}
      </ul>
    </>
  )
}

function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>()
  return <h1>Project: {projectId}</h1>
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/projects" replace /> },
      { path: 'login', element: <LoginPage /> },
      {
        path: 'projects',
        element: <ProtectedRoute><ProjectsPage /></ProtectedRoute>,
      },
      {
        path: 'projects/:projectId',
        element: <ProtectedRoute><ProjectDetail /></ProtectedRoute>,
      },
      {
        path: 'settings',
        element: (
          <ProtectedRoute>
            <Suspense fallback={<p className="muted">Loading settings…</p>}><SettingsPage /></Suspense>
          </ProtectedRoute>
        ),
      },
      { path: '*', element: <h1>404 — Not found</h1> },
    ],
  },
])
