import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskCard } from '../components/TaskCard'
import type { Task } from '../types'

const task: Task = {
  id: 7, project_id: 1, title: 'Write docs', description: 'API docs', status: 'in_progress',
  priority: 'high', assignee: 'Sam Patel', created_at: '2025-01-01',
}

describe('TaskCard', () => {
  it('shows priority badge and assignee', () => {
    render(<TaskCard task={task} onMove={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.getByTestId('priority-badge')).toHaveTextContent('high')
    expect(screen.getByText('Sam Patel')).toBeInTheDocument()
  })

  it('moves via aria-labelled buttons, with mouse and keyboard', async () => {
    const onMove = vi.fn()
    const user = userEvent.setup()
    render(<TaskCard task={task} onMove={onMove} onDelete={vi.fn()} />)
    await user.click(screen.getByRole('button', { name: /move "write docs" to done/i }))
    expect(onMove).toHaveBeenCalledWith(task, 'done')
    screen.getByRole('button', { name: /move "write docs" to to do/i }).focus()
    await user.keyboard('{Enter}')
    expect(onMove).toHaveBeenLastCalledWith(task, 'todo')
  })

  it('deletes via keyboard (Space)', async () => {
    const onDelete = vi.fn()
    const user = userEvent.setup()
    render(<TaskCard task={task} onMove={vi.fn()} onDelete={onDelete} />)
    screen.getByRole('button', { name: /delete "write docs"/i }).focus()
    await user.keyboard(' ')
    expect(onDelete).toHaveBeenCalledWith(task)
  })

  it('hides the invalid move direction at board edges', () => {
    render(<TaskCard task={{ ...task, status: 'todo' }} onMove={vi.fn()} onDelete={vi.fn()} />)
    expect(screen.queryByRole('button', { name: /to do/i })).not.toBeInTheDocument()
  })
})
