'use client'

import { useState } from 'react'
import { PencilLine as Pencil2, Trash2 } from 'lucide-react'
import { FinancialRecord } from '@/types'
import { formatShortDate, formatCurrency } from '@/lib/utils'
import EmptyState from '@/components/shared/EmptyState'
import ConfirmDialog from '@/components/shared/ConfirmDialog'
import EditRecordDialog from '@/components/records/EditRecordDialog'
import { FileText } from 'lucide-react'

interface RecordsTableProps {
  records: FinancialRecord[]
  onEdit: (id: string, data: Partial<{
    amount: number
    type: 'income' | 'expense'
    category: string
    date: string
    notes: string
  }>) => void
  onDelete: (id: string) => void
  isAdmin: boolean
}

export default function RecordsTable({ records, onEdit, onDelete, isAdmin }: RecordsTableProps) {
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [recordToDelete, setRecordToDelete] = useState<string | null>(null)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [editingRecord, setEditingRecord] = useState<FinancialRecord | null>(null)

  const handleDeleteClick = (id: string) => {
    setRecordToDelete(id)
    setDeleteConfirmOpen(true)
  }

  const handleDeleteConfirm = () => {
    if (recordToDelete) {
      onDelete(recordToDelete)
      setDeleteConfirmOpen(false)
      setRecordToDelete(null)
    }
  }

  const handleEditClick = (record: FinancialRecord) => {
    setEditingRecord(record)
    setEditDialogOpen(true)
  }

  const handleEditSuccess = (data: Partial<{
    amount: number
    type: 'income' | 'expense'
    category: string
    date: string
    notes: string
  }>) => {
    if (editingRecord) {
      onEdit(editingRecord._id, data)
      setEditDialogOpen(false)
      setEditingRecord(null)
    }
  }

  if (!records || records.length === 0) {
    return (
      <EmptyState
        title="No records found"
        description="No financial records match your current filters."
        icon={FileText}
      />
    )
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-zinc-100 overflow-hidden shadow-sm">
        <table className="w-full">
          <thead className="bg-zinc-50 border-b border-zinc-100">
            <tr>
              <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3">Date</th>
              <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3">Category</th>
              <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3">Type</th>
              <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3">Amount</th>
              <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3">Notes</th>
              <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3">Created By</th>
              {isAdmin && (
                <th className="text-left text-xs font-medium text-zinc-500 uppercase tracking-wide px-4 py-3">Actions</th>
              )}
            </tr>
          </thead>
          <tbody>
            {records.map((record) => {
              const isIncome = record.type === 'income'
              const truncatedNotes =
                record.notes.length > 40 ? `${record.notes.substring(0, 40)}...` : record.notes
              const initials = record.createdBy?.name
                ?.split(' ')
                .map((n) => n[0])
                .join('')
                .toUpperCase()
              return (
                <tr key={record._id} className="hover:bg-zinc-50/80 transition-colors">
                  <td className="text-xs text-zinc-400 px-4 py-3.5 border-b border-zinc-50">
                    {formatShortDate(record.date)}
                  </td>
                  <td className="text-sm text-zinc-800 font-medium px-4 py-3.5 border-b border-zinc-50 capitalize">
                    {record.category}
                  </td>
                  <td className="text-sm px-4 py-3.5 border-b border-zinc-50">
                    <span
                      className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                        isIncome
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-red-50 text-red-700'
                      }`}
                    >
                      {record.type}
                    </span>
                  </td>
                  <td className={`text-sm font-semibold num px-4 py-3.5 border-b border-zinc-50 ${isIncome ? 'text-emerald-600' : 'text-red-600'}`}>
                    {isIncome ? '+' : '-'}
                    {formatCurrency(record.amount)}
                  </td>
                  <td
                    className="text-xs text-zinc-400 px-4 py-3.5 border-b border-zinc-50 max-w-[160px] truncate"
                    title={record.notes.length > 40 ? record.notes : undefined}
                  >
                    {truncatedNotes}
                  </td>
                  <td className="text-sm text-zinc-700 px-4 py-3.5 border-b border-zinc-50">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full bg-zinc-100 text-zinc-600 text-[10px] font-medium flex items-center justify-center">
                        {initials || 'U'}
                      </div>
                      <span className="text-sm text-zinc-700">{record.createdBy?.name}</span>
                    </div>
                  </td>
                  {isAdmin && (
                    <td className="text-sm text-zinc-700 px-4 py-3.5 border-b border-zinc-50">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEditClick(record)}
                          className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100"
                          aria-label="Edit record"
                        >
                          <Pencil2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteClick(record._id)}
                          className="p-1.5 rounded-lg text-zinc-400 hover:text-red-600 hover:bg-red-50"
                          aria-label="Delete record"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={deleteConfirmOpen}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteConfirmOpen(false)}
        title="Delete Record"
        description="Are you sure you want to delete this record? This action cannot be undone."
        confirmLabel="Delete"
        variant="destructive"
      />

      {editingRecord && (
        <EditRecordDialog
          open={editDialogOpen}
          onOpenChange={setEditDialogOpen}
          record={editingRecord}
          onSuccess={handleEditSuccess}
        />
      )}
    </>
  )
}
