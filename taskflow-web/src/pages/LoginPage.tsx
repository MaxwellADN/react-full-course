import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { Navigate, useNavigate } from 'react-router'
import { TextField } from '../components/TextField'
import { useAuth } from '../context/AuthContext'

interface FormState {
  error?: string
  fieldErrors?: { email?: string; password?: string }
  email: string
}

export function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending} className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white shadow hover:bg-indigo-500 disabled:opacity-60">
      {pending ? 'Signing in…' : 'Sign in'}
    </button>
  )
}

export function LoginPage() {
  const { login, token } = useAuth()
  const navigate = useNavigate()

  const [state, action] = useActionState<FormState, FormData>(async (_prev, formData) => {
    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')
    const fieldErrors: FormState['fieldErrors'] = {}
    if (!email) fieldErrors.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(email)) fieldErrors.email = 'Enter a valid email address'
    if (!password) fieldErrors.password = 'Password is required'
    if (fieldErrors.email || fieldErrors.password) return { email, fieldErrors }
    try {
      await login(email, password)
      navigate('/projects/1', { replace: true })
      return { email }
    } catch (e) {
      return { email, error: e instanceof Error ? e.message : 'Login failed' }
    }
  }, { email: 'demo@taskflow.dev' })

  if (token) return <Navigate to="/projects/1" replace />

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-100 via-slate-50 to-sky-100 p-4 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
      <form action={action} noValidate className="w-full max-w-md space-y-5 rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-700 dark:bg-slate-900">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Sign in to TaskFlow</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Demo: demo@taskflow.dev / demo1234</p>
        </div>
        {state.error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">{state.error}</p>}
        <TextField label="Email" name="email" type="email" autoComplete="email" defaultValue={state.email} error={state.fieldErrors?.email} />
        <TextField label="Password" name="password" type="password" autoComplete="current-password" defaultValue="demo1234" error={state.fieldErrors?.password} />
        <SubmitButton />
      </form>
    </div>
  )
}
