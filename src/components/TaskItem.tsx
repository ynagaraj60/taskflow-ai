import type { Task, Priority } from '../types/task'
import { useTaskStore } from '../store/taskStore'

interface Props {
  task: Task
}

const BADGE: Record<Priority, string> = {
  high:   'bg-red-500/10 text-red-400 border-red-500/20',
  medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  low:    'bg-zinc-800/80 text-zinc-500 border-zinc-700/50',
}

const BADGE_LABEL: Record<Priority, string> = {
  high: 'HIGH', medium: 'MED', low: 'LOW',
}

function formatDueDate(dateStr: string): string {
  const due = new Date(dateStr + 'T00:00:00')
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const tomorrow = new Date(today)
  tomorrow.setDate(today.getDate() + 1)
  if (due.getTime() === today.getTime()) return 'Today'
  if (due.getTime() === tomorrow.getTime()) return 'Tomorrow'
  return due.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function isOverdue(dateStr: string): boolean {
  const due = new Date(dateStr + 'T00:00:00')
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return due < today
}

export default function TaskItem({ task }: Props) {
  const toggleTask = useTaskStore((s) => s.toggleTask)
  const deleteTask = useTaskStore((s) => s.deleteTask)

  const priority: Priority = task.priority ?? 'medium'
  const overdue = !task.completed && !!task.dueDate && isOverdue(task.dueDate)

  return (
    <li
      className={[
        'task-enter group px-4 py-3.5 rounded-xl border',
        overdue
          ? 'border-red-900/40 bg-red-950/20 hover:border-red-800/50'
          : 'border-zinc-800 bg-zinc-900 hover:border-zinc-700 hover:bg-zinc-800/80',
        'hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/40',
        'transition-all duration-200',
        task.completed ? 'opacity-50' : '',
      ].join(' ')}
    >
      <div className="flex items-center gap-3">
        <button
          onClick={() => toggleTask(task.id)}
          aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
          className={[
            'w-[18px] h-[18px] min-w-[18px] rounded border-2 flex items-center justify-center',
            'transition-all duration-150',
            task.completed
              ? 'border-green-500 bg-green-500/15'
              : 'border-zinc-600 hover:border-orange-500',
          ].join(' ')}
        >
          {task.completed && (
            <svg
              className="check-pop w-2.5 h-2.5 fill-none stroke-green-500"
              viewBox="0 0 12 12"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="1.5,6 4.5,9 10.5,3" />
            </svg>
          )}
        </button>

        <span
          className={[
            'flex-1 text-sm tracking-wide leading-relaxed break-words',
            task.completed ? 'line-through text-zinc-600 decoration-zinc-600' : 'text-zinc-100',
          ].join(' ')}
        >
          {task.text}
        </span>

        <span
          className={`text-[10px] px-1.5 py-0.5 rounded border font-medium tracking-widest ${BADGE[priority]}`}
        >
          {BADGE_LABEL[priority]}
        </span>

        <button
          onClick={() => deleteTask(task.id)}
          aria-label="Delete task"
          className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-red-400 text-xl leading-none px-0.5 transition-all duration-150"
        >
          ×
        </button>
      </div>

      {task.dueDate && (
        <div className="mt-1.5 ml-7">
          <span
            className={`text-[11px] ${
              overdue ? 'text-red-400' : 'text-zinc-600'
            }`}
          >
            {overdue ? '⚠ Overdue · ' : 'Due '}
            {formatDueDate(task.dueDate)}
          </span>
        </div>
      )}
    </li>
  )
}
