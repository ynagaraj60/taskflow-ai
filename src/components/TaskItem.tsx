import type { Task } from '../types/task'
import { useTaskStore } from '../store/taskStore'

interface Props {
  task: Task
}

export default function TaskItem({ task }: Props) {
  const toggleTask = useTaskStore((s) => s.toggleTask)
  const deleteTask = useTaskStore((s) => s.deleteTask)

  return (
    <li
      className={[
        'task-enter group flex items-center gap-3 px-4 py-3.5 rounded-xl',
        'border border-zinc-800 bg-zinc-900',
        'hover:border-zinc-700 hover:bg-zinc-800/80 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/40',
        'transition-all duration-200',
        task.completed ? 'opacity-50' : '',
      ].join(' ')}
    >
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
          task.completed
            ? 'line-through text-zinc-600 decoration-zinc-600'
            : 'text-zinc-100',
        ].join(' ')}
      >
        {task.text}
      </span>

      <button
        onClick={() => deleteTask(task.id)}
        aria-label="Delete task"
        className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-red-400 text-xl leading-none px-0.5 transition-all duration-150"
      >
        ×
      </button>
    </li>
  )
}
