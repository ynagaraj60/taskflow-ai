import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import { useTaskStore } from './store/taskStore'

export default function App() {
  const tasks = useTaskStore((s) => s.tasks)
  const done = tasks.filter((t) => t.completed).length
  const pending = tasks.length - done

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="max-w-xl mx-auto px-6 py-16">
        <header className="mb-10">
          <h1 className="font-display text-[clamp(72px,15vw,108px)] leading-[0.88] tracking-wider">
            TASKFLOW
            <span className="font-body text-[0.2em] tracking-[0.4em] text-orange-500 align-super ml-2 font-medium">
              AI
            </span>
          </h1>
          <p className="text-xs text-zinc-500 mt-3 tracking-widest flex items-center gap-2">
            <span className="text-zinc-200 font-medium">{pending}</span> pending
            <span className="text-zinc-700">·</span>
            <span className="text-green-500 font-medium">{done}</span> done
          </p>
        </header>

        <TaskInput />
        <TaskList />
      </div>
    </div>
  )
}
