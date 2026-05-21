import { useTaskStore } from '../store/taskStore'
import TaskItem from './TaskItem'

export default function TaskList() {
  const tasks = useTaskStore((s) => s.tasks)

  if (tasks.length === 0) {
    return (
      <p className="text-center text-zinc-600 text-xs tracking-widest py-14">
        no tasks yet — add one above.
      </p>
    )
  }

  return (
    <ul className="flex flex-col gap-2">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  )
}
