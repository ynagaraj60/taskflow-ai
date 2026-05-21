import { useState } from 'react'
import { useTaskStore } from '../store/taskStore'

export default function TaskInput() {
  const [value, setValue] = useState('')
  const addTask = useTaskStore((s) => s.addTask)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    addTask(trimmed)
    setValue('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex mb-5 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900 focus-within:border-orange-500 transition-colors duration-200"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="add a task..."
        autoFocus
        className="flex-1 bg-transparent px-4 py-3.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none font-body tracking-wide caret-orange-500"
      />
      <button
        type="submit"
        disabled={!value.trim()}
        className="px-5 font-display text-lg tracking-widest border-l border-zinc-800 text-zinc-500 hover:text-orange-500 hover:bg-orange-500/10 disabled:opacity-20 disabled:cursor-default transition-all duration-200"
      >
        ADD
      </button>
    </form>
  )
}
