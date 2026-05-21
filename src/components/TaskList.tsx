import type { Task } from '../types/task'
import TaskItem from './TaskItem'

interface Props {
  tasks: Task[]
}

export default function TaskList({ tasks }: Props) {
  if (tasks.length === 0) {
    return (
      <p className="text-center text-zinc-600 text-xs tracking-widest py-14">
        no tasks here — try a different filter.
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
