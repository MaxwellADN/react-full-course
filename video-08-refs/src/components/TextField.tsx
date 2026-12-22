import type { ComponentPropsWithRef } from 'react'

interface Props extends ComponentPropsWithRef<'input'> {
  label: string
}

// React 19: `ref` is just a prop on function components — no forwardRef needed.
export default function TextField({ label, ref, id, ...rest }: Props) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-')
  return (
    <div style={{ display: 'grid', gap: 4 }}>
      <label htmlFor={inputId}>{label}</label>
      <input id={inputId} ref={ref} {...rest} />
    </div>
  )
}
