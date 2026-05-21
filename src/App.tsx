import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import { useTaskStore } from './store/taskStore'

export default function App() {
  const tasks = useTaskStore((s) => s.tasks)
  const done = tasks.filter((t) => t.completed).length
  const pending = tasks.length - done

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">TASKFLOW<span className="title-ai">AI</span></h1>
        <p className="subtitle">
          <span className="count-pending">{pending}</span> pending
          <span className="dot">·</span>
          <span className="count-done">{done}</span> done
        </p>
      </header>
      <TaskInput />
      <TaskList />
    </div>
  )
}
