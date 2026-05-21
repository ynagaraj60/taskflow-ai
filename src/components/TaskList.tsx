import { useTaskStore } from '../store/taskStore'
import TaskItem from './TaskItem'

export default function TaskList() {
  const tasks = useTaskStore((s) => s.tasks)

  if (tasks.length === 0) {
    return <p className="empty">no tasks yet — add one above.</p>
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  )
}
