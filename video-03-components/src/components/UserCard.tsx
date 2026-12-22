export interface UserCardProps {
  name: string
  role: string
  isOnline?: boolean
}

export function UserCard({ name, role, isOnline = false }: UserCardProps) {
  return (
    <div style={{
      background: '#1e293b',
      border: '1px solid #334155',
      borderRadius: 12,
      padding: '16px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    }}>
      <div>
        <h3 style={{ margin: 0, fontSize: '1.15rem' }}>{name}</h3>
        <p style={{ margin: '4px 0 0', color: '#94a3b8' }}>{role}</p>
      </div>
      <span style={{
        padding: '4px 12px',
        borderRadius: 999,
        fontSize: '0.85rem',
        background: isOnline ? '#065f46' : '#334155',
        color: isOnline ? '#6ee7b7' : '#cbd5e1',
      }}>
        {isOnline ? 'Online' : 'Offline'}
      </span>
    </div>
  )
}
