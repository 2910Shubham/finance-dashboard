'use client'

import { useState } from 'react'
import { z } from 'zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const createRecordSchema = z.object({
  amount: z.number().positive(),
  type: z.enum(['income', 'expense']),
  category: z.string().min(1),
  date: z.string().min(1),
  notes: z.string().optional(),
})

interface CreateRecordDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: (data: {
    amount: number
    type: 'income' | 'expense'
    category: string
    date: string
    notes?: string
  }) => void
}

export default function CreateRecordDialog({ open, onOpenChange, onSuccess }: CreateRecordDialogProps) {
  const [formData, setFormData] = useState({
    amount: '',
    type: '' as 'income' | 'expense' | '',
    category: '',
    date: '',
    notes: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    try {
      const validatedData = createRecordSchema.parse({
        amount: parseFloat(formData.amount),
        type: formData.type,
        category: formData.category,
        date: formData.date,
        notes: formData.notes || undefined,
      })

      setLoading(true)
      await onSuccess(validatedData)
      toast.success('Record created successfully')
      handleClose()
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {}
        error.issues.forEach((err) => {
          fieldErrors[err.path[0] as string] = err.message
        })
        setErrors(fieldErrors)
      }
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setFormData({
      amount: '',
      type: '',
      category: '',
      date: '',
      notes: '',
    })
    setErrors({})
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 gap-0">
        <div className="p-6 border-b border-zinc-100">
          <DialogHeader>
            <DialogTitle className="text-base">Create Record</DialogTitle>
          </DialogHeader>
        </div>
        <form onSubmit={handleSubmit} className="p-6 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="amount" className="text-xs font-medium text-zinc-600 mb-1 block uppercase tracking-wide">
                Amount
              </label>
              <input
                id="amount"
                type="number"
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
                placeholder="0.00"
                className="w-full border border-zinc-200 rounded-xl px-3 py-2 text-sm text-zinc-900 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 placeholder:text-zinc-300"
              />
              {errors.amount && <p className="text-xs text-red-500 mt-1">{errors.amount}</p>}
            </div>

            <div>
              <label htmlFor="type" className="text-xs font-medium text-zinc-600 mb-1 block uppercase tracking-wide">
                Type
              </label>
              <select
                id="type"
                value={formData.type}
                onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as 'income' | 'expense' }))}
                className="w-full border border-zinc-200 rounded-xl px-3 py-2 text-sm text-zinc-900 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400"
              >
                <option value="" disabled>
                  Select type
                </option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              {errors.type && <p className="text-xs text-red-500 mt-1">{errors.type}</p>}
            </div>

            <div>
              <label htmlFor="category" className="text-xs font-medium text-zinc-600 mb-1 block uppercase tracking-wide">
                Category
              </label>
              <input
                id="category"
                value={formData.category}
                onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                placeholder="e.g., salary, groceries"
                className="w-full border border-zinc-200 rounded-xl px-3 py-2 text-sm text-zinc-900 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 placeholder:text-zinc-300"
              />
              {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category}</p>}
            </div>

            <div>
              <label htmlFor="date" className="text-xs font-medium text-zinc-600 mb-1 block uppercase tracking-wide">
                Date
              </label>
              <input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                className="w-full border border-zinc-200 rounded-xl px-3 py-2 text-sm text-zinc-900 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400"
              />
              {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date}</p>}
            </div>

            <div className="col-span-2">
              <label htmlFor="notes" className="text-xs font-medium text-zinc-600 mb-1 block uppercase tracking-wide">
                Notes
              </label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Additional notes..."
                rows={3}
                className="w-full border border-zinc-200 rounded-xl px-3 py-2 text-sm text-zinc-900 bg-white focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400 placeholder:text-zinc-300"
              />
              {errors.notes && <p className="text-xs text-red-500 mt-1">{errors.notes}</p>}
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-violet-600 hover:bg-violet-700 text-white rounded-xl py-2.5 text-sm font-medium transition-colors mt-6"
          >
            {loading ? 'Creating...' : 'Create Record'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

