import type { ReactNode } from 'react'

interface PanelProps {
  title: string
  children: ReactNode
}

export function Panel({ title, children }: PanelProps) {
  return (
    <section style={{
      background: '#0f172a',
      border: '1px solid #334155',
      borderRadius: 16,
      padding: 24,
      marginBottom: 24,
      maxWidth: 640,
    }}>
      <h2 style={{ marginTop: 0, marginBottom: 16, fontSize: '1.35rem', color: '#38bdf8' }}>
        {title}
      </h2>
      {children}
    </section>
  )
}
