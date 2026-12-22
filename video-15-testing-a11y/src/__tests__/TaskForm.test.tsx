import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { TaskForm } from '../components/TaskForm'

describe('TaskForm', () => {
  it('submits a task using accessible labels', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TaskForm onAdd={onAdd} />)

    await user.type(screen.getByLabelText('Title'), 'Write tests')
    await user.selectOptions(screen.getByLabelText('Priority'), 'high')
    await user.click(screen.getByRole('button', { name: 'Add task' }))

    expect(onAdd).toHaveBeenCalledWith('Write tests', 'high')
    expect(screen.getByRole('status')).toHaveTextContent('Added "Write tests"')
    expect(screen.getByLabelText('Title')).toHaveValue('')
  })

  it('shows an accessible error when the title is empty', async () => {
    const user = userEvent.setup()
    const onAdd = vi.fn()
    render(<TaskForm onAdd={onAdd} />)

    await user.click(screen.getByRole('button', { name: 'Add task' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Title is required')
    expect(screen.getByLabelText('Title')).toBeInvalid()
    expect(onAdd).not.toHaveBeenCalled()
  })
})
