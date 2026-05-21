export type Priority = 'high' | 'medium' | 'low'

export interface Task {
  id: string
  text: string
  completed: boolean
  createdAt: number
  priority: Priority
  dueDate?: string  // YYYY-MM-DD
}
