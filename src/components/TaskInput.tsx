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
    <form className="input-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="add a task..."
        autoFocus
      />
      <button className="add-btn" type="submit" disabled={!value.trim()}>
        ADD
      </button>
    </form>
  )
}
