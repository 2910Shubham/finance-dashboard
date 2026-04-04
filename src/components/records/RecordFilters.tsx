'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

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
    <div className="flex flex-wrap gap-4 items-end mb-6 p-4 bg-gray-50 rounded-lg">
      <div className="flex-1 min-w-0">
        <Label htmlFor="type">Type</Label>
        <Select
          value={filters.type || 'all'}
          onValueChange={handleTypeChange}
        >
          <SelectTrigger id="type">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="income">Income</SelectItem>
            <SelectItem value="expense">Expense</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex-1 min-w-0">
        <Label htmlFor="category">Category</Label>
        <Input
          id="category"
          type="text"
          placeholder="Search category..."
          value={filters.category || ''}
          onChange={(e) => handleCategoryChange(e.target.value)}
        />
      </div>

      <div className="flex-1 min-w-0">
        <Label htmlFor="from">From Date</Label>
        <Input
          id="from"
          type="date"
          value={filters.from || ''}
          onChange={(e) => handleFromChange(e.target.value)}
        />
      </div>

      <div className="flex-1 min-w-0">
        <Label htmlFor="to">To Date</Label>
        <Input
          id="to"
          type="date"
          value={filters.to || ''}
          onChange={(e) => handleToChange(e.target.value)}
        />
      </div>

      <Button variant="outline" onClick={handleReset}>
        Reset
      </Button>
    </div>
  )
}