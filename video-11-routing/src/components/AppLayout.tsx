import { createContext, use, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router'

interface Auth { user: string | null; login: (name: string) => void; logout: () => void }
const AuthContext = createContext<Auth>({ user: null, login: () => {}, logout: () => {} })
export const useAuth = () => use(AuthContext)

const linkStyle = ({ isActive }: { isActive: boolean }) => ({
  fontWeight: isActive ? 700 : 400,
  textDecoration: isActive ? 'underline' : 'none',
})

export default function AppLayout() {
  const [user, setUser] = useState<string | null>(null)
  const auth: Auth = { user, login: setUser, logout: () => setUser(null) }

  return (
    <AuthContext value={auth}>
      <nav aria-label="Main">
        <Link to="/" style={{ fontWeight: 800 }}>TaskFlow</Link>
        <NavLink to="/projects" style={linkStyle}>Projects</NavLink>
        <NavLink to="/settings" style={linkStyle}>Settings</NavLink>
        <span style={{ flex: 1 }} />
        {user ? <button className="ghost" onClick={auth.logout}>Log out ({user})</button> : <NavLink to="/login">Log in</NavLink>}
      </nav>
      <main><Outlet /></main>
    </AuthContext>
  )
}
