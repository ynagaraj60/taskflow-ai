import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Task, Priority } from '../types/task'

interface TaskState {
  tasks: Task[]
  addTask: (text: string, priority: Priority, dueDate?: string) => void
  toggleTask: (id: string) => void
  deleteTask: (id: string) => void
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasks: [],
      addTask: (text, priority, dueDate) =>
        set((state) => ({
          tasks: [
            {
              id: crypto.randomUUID(),
              text,
              completed: false,
              createdAt: Date.now(),
              priority,
              dueDate,
            },
            ...state.tasks,
          ],
        })),
      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),
      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),
    }),
    { name: 'taskflow-storage' }
  )
)
