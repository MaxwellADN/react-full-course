import { useFormStatus } from 'react-dom'

// useFormStatus reads the status of the closest parent <form> — no prop drilling.
export default function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus()
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Saving…' : label}
    </button>
  )
}
