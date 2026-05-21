import type { Task } from '../types/task'
import { useTaskStore } from '../store/taskStore'

interface Props {
  task: Task
}

export default function TaskItem({ task }: Props) {
  const toggleTask = useTaskStore((s) => s.toggleTask)
  const deleteTask = useTaskStore((s) => s.deleteTask)

  return (
    <li className={`task-item${task.completed ? ' completed' : ''}`}>
      <button
        className="checkbox"
        onClick={() => toggleTask(task.id)}
        aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {task.completed && (
          <svg className="check-icon" viewBox="0 0 12 12">
            <polyline points="1.5,6 4.5,9 10.5,3" />
          </svg>
        )}
      </button>
      <span className="task-text">{task.text}</span>
      <button
        className="delete-btn"
        onClick={() => deleteTask(task.id)}
        aria-label="Delete task"
      >
        ×
      </button>
    </li>
  )
}
