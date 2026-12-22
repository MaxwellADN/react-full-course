import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from './AppLayout'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')

  return (
    <form
      className="card"
      onSubmit={(e) => {
        e.preventDefault()
        login(name.trim() || 'guest')
        navigate('/projects')
      }}
    >
      <h1>Log in</h1>
      <div className="row">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" />
        <button type="submit">Log in</button>
      </div>
    </form>
  )
}
