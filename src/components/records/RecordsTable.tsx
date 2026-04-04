'use client'

import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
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
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Notes</TableHead>
            <TableHead>Created By</TableHead>
            {isAdmin && <TableHead>Actions</TableHead>}
          </TableRow>
        </TableHeader>
        <TableBody>
          {records.map((record) => {
            const truncatedNotes = record.notes.length > 40
              ? `${record.notes.substring(0, 40)}...`
              : record.notes

            return (
              <TableRow key={record._id}>
                <TableCell>{formatShortDate(record.date)}</TableCell>
                <TableCell className="capitalize">{record.category}</TableCell>
                <TableCell>
                  <Badge
                    variant={record.type === 'income' ? 'default' : 'destructive'}
                    className={record.type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
                  >
                    {record.type}
                  </Badge>
                </TableCell>
                <TableCell className={`font-medium ${record.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  {record.type === 'income' ? '+' : '-'}{formatCurrency(record.amount)}
                </TableCell>
                <TableCell title={record.notes.length > 40 ? record.notes : undefined}>
                  {truncatedNotes}
                </TableCell>
                <TableCell>{record.createdBy.name}</TableCell>
                {isAdmin && (
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditClick(record)}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteClick(record._id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                )}
              </TableRow>
            )
          })}
        </TableBody>
      </Table>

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