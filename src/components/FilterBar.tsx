import type { Priority } from '../types/task'

type PriorityFilter = 'all' | Priority
type StatusFilter = 'all' | 'pending' | 'done'

interface Props {
  priorityFilter: PriorityFilter
  statusFilter: StatusFilter
  onPriorityChange: (p: PriorityFilter) => void
  onStatusChange: (s: StatusFilter) => void
}

const PRIORITY_OPTIONS: { value: PriorityFilter; label: string; active: string }[] = [
  { value: 'all',    label: 'All',  active: 'border-orange-500 text-orange-500 bg-orange-500/10' },
  { value: 'high',   label: 'High', active: 'border-red-500/50 text-red-400 bg-red-500/10' },
  { value: 'medium', label: 'Med',  active: 'border-amber-500/50 text-amber-400 bg-amber-500/10' },
  { value: 'low',    label: 'Low',  active: 'border-zinc-600 text-zinc-400 bg-zinc-800' },
]

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: 'all',     label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'done',    label: 'Done' },
]

const inactive = 'border-zinc-800 text-zinc-600 hover:border-zinc-700 hover:text-zinc-400'

export default function FilterBar({ priorityFilter, statusFilter, onPriorityChange, onStatusChange }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-5">
      <div className="flex gap-1.5">
        {PRIORITY_OPTIONS.map(({ value, label, active }) => (
          <button
            key={value}
            onClick={() => onPriorityChange(value)}
            className={`px-2.5 py-1 rounded-lg border text-[10px] font-medium tracking-widest uppercase transition-all duration-150 ${
              priorityFilter === value ? active : inactive
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="h-3.5 w-px bg-zinc-800" />

      <div className="flex gap-1.5">
        {STATUS_OPTIONS.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onStatusChange(value)}
            className={`px-2.5 py-1 rounded-lg border text-[10px] font-medium tracking-widest uppercase transition-all duration-150 ${
              statusFilter === value
                ? 'border-orange-500 text-orange-500 bg-orange-500/10'
                : inactive
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
