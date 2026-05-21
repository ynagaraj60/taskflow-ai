import { useState } from 'react'
import { useTaskStore } from '../store/taskStore'
import type { Priority } from '../types/task'

const PRIORITIES: { value: Priority; label: string; active: string }[] = [
  { value: 'high',   label: 'High', active: 'border-red-500/60 text-red-400 bg-red-500/10' },
  { value: 'medium', label: 'Med',  active: 'border-amber-500/60 text-amber-400 bg-amber-500/10' },
  { value: 'low',    label: 'Low',  active: 'border-zinc-600 text-zinc-400 bg-zinc-800' },
]

export default function TaskInput() {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [dueDate, setDueDate] = useState('')
  const addTask = useTaskStore((s) => s.addTask)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    addTask(trimmed, priority, dueDate || undefined)
    setText('')
    setDueDate('')
    setPriority('medium')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-5 rounded-xl border border-zinc-800 bg-zinc-900 focus-within:border-orange-500/60 transition-colors duration-200 overflow-hidden"
    >
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="add a task..."
        autoFocus
        className="w-full bg-transparent px-4 pt-4 pb-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none font-body tracking-wide caret-orange-500"
      />

      <div className="border-t border-zinc-800 px-3 py-2.5 flex items-center gap-3">
        <div className="flex gap-1.5">
          {PRIORITIES.map(({ value, label, active }) => (
            <button
              key={value}
              type="button"
              onClick={() => setPriority(value)}
              className={`px-2 py-0.5 text-[10px] rounded border font-medium tracking-widest uppercase transition-all duration-150 ${
                priority === value
                  ? active
                  : 'border-zinc-700 text-zinc-600 hover:border-zinc-600 hover:text-zinc-400'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="h-3 w-px bg-zinc-700" />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="bg-transparent text-zinc-500 text-xs outline-none [color-scheme:dark] cursor-pointer hover:text-zinc-300 transition-colors duration-150"
        />

        <div className="flex-1" />

        <button
          type="submit"
          disabled={!text.trim()}
          className="px-4 py-1.5 font-display text-base tracking-widest text-zinc-500 hover:text-orange-500 disabled:opacity-20 disabled:cursor-default transition-colors duration-200"
        >
          ADD
        </button>
      </div>
    </form>
  )
}
