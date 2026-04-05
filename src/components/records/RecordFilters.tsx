'use client'

interface Filters {
  type?: 'income' | 'expense'
  category?: string
  from?: string
  to?: string
  page: number
  limit: number
}

interface RecordFiltersProps {
  filters: Filters
  onChange: (filters: Partial<Filters>) => void
}

export default function RecordFilters({ filters, onChange }: RecordFiltersProps) {
  const handleTypeChange = (value: string) => {
    onChange({ type: value === 'all' ? undefined : value as 'income' | 'expense' })
  }

  const handleCategoryChange = (value: string) => {
    onChange({ category: value || undefined })
  }

  const handleFromChange = (value: string) => {
    onChange({ from: value || undefined })
  }

  const handleToChange = (value: string) => {
    onChange({ to: value || undefined })
  }

  const handleReset = () => {
    onChange({ type: undefined, category: undefined, from: undefined, to: undefined })
  }

  return (
    <div className="bg-white rounded-2xl border border-zinc-100 p-4 shadow-sm mb-4">
      <div className="flex flex-wrap gap-3 items-end">
        <div className="flex flex-col gap-1 w-36">
          <label htmlFor="type" className="text-xs font-medium text-zinc-500 uppercase tracking-wide">
            Type
          </label>
          <select
            id="type"
            value={filters.type || 'all'}
            onChange={(e) => handleTypeChange(e.target.value)}
            className="h-9 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-800 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400"
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        <div className="flex flex-col gap-1 w-40">
          <label htmlFor="category" className="text-xs font-medium text-zinc-500 uppercase tracking-wide">
            Category
          </label>
          <input
            id="category"
            type="text"
            placeholder="Search category..."
            value={filters.category || ''}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="h-9 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-800 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 placeholder:text-zinc-300"
          />
        </div>

        <div className="flex flex-col gap-1 w-36">
          <label htmlFor="from" className="text-xs font-medium text-zinc-500 uppercase tracking-wide">
            From
          </label>
          <input
            id="from"
            type="date"
            value={filters.from || ''}
            onChange={(e) => handleFromChange(e.target.value)}
            className="h-9 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-800 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400"
          />
        </div>

        <div className="flex flex-col gap-1 w-36">
          <label htmlFor="to" className="text-xs font-medium text-zinc-500 uppercase tracking-wide">
            To
          </label>
          <input
            id="to"
            type="date"
            value={filters.to || ''}
            onChange={(e) => handleToChange(e.target.value)}
            className="h-9 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-800 focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400"
          />
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="ml-auto text-xs text-zinc-500 hover:text-zinc-800 border border-zinc-200 rounded-lg px-3 py-1.5 h-9 hover:bg-zinc-50"
        >
          Reset
        </button>
      </div>
    </div>
  )
}
