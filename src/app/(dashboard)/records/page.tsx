'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import PageHeader from '@/components/shared/PageHeader'
import RecordFilters from '@/components/records/RecordFilters'
import RecordsTable from '@/components/records/RecordsTable'
import CreateRecordDialog from '@/components/records/CreateRecordDialog'
import LoadingSkeleton from '@/components/shared/LoadingSkeleton'
import { useRecords } from '@/hooks/useRecords'
import { useAuth } from '@/hooks/useAuth'
import { RecordsResponse, FinancialRecord } from '@/types'

interface Filters {
  type?: 'income' | 'expense'
  category?: string
  from?: string
  to?: string
  page: number
  limit: number
}

export default function RecordsPage() {
  const { isAdmin } = useAuth()
  const { fetchRecords, createRecord, updateRecord, deleteRecord, loading } = useRecords()

  const [records, setRecords] = useState<FinancialRecord[]>([])
  const [pagination, setPagination] = useState<RecordsResponse['pagination'] | null>(null)
  const [filters, setFilters] = useState<Filters>({
    page: 1,
    limit: 10,
  })
  const [createDialogOpen, setCreateDialogOpen] = useState(false)

  const loadRecords = async () => {
    const response = await fetchRecords(filters)
    if (response) {
      setRecords(response.records)
      setPagination(response.pagination)
    }
  }

  useEffect(() => {
    loadRecords()
  }, [filters])

  const handleFiltersChange = (newFilters: Partial<Filters>) => {
    setFilters(prev => ({ ...prev, ...newFilters, page: 1 })) // Reset to page 1 on filter change
  }

  const handleCreateRecord = async (data: {
    amount: number
    type: 'income' | 'expense'
    category: string
    date: string
    notes?: string
  }) => {
    const newRecord = await createRecord(data)
    if (newRecord) {
      setCreateDialogOpen(false)
      loadRecords() // Refetch
    }
  }

  const handleEditRecord = async (id: string, data: Partial<{
    amount: number
    type: 'income' | 'expense'
    category: string
    date: string
    notes: string
  }>) => {
    const updated = await updateRecord(id, data)
    if (updated) {
      loadRecords()
    }
  }

  const handleDeleteRecord = async (id: string) => {
    const success = await deleteRecord(id)
    if (success) {
      loadRecords()
    }
  }

  const handlePageChange = (newPage: number) => {
    setFilters(prev => ({ ...prev, page: newPage }))
  }

  return (
    <div>
      <PageHeader
        title="Records"
        subtitle={pagination ? `${pagination.total} total records` : ''}
        action={
          isAdmin && (
            <button
              type="button"
              onClick={() => setCreateDialogOpen(true)}
              className="bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium px-4 py-2 rounded-xl flex items-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create Record
            </button>
          )
        }
      />

      <RecordFilters filters={filters} onChange={handleFiltersChange} />

      {loading ? (
        <LoadingSkeleton type="table" rows={10} />
      ) : (
        <RecordsTable
          records={records}
          onEdit={handleEditRecord}
          onDelete={handleDeleteRecord}
          isAdmin={isAdmin}
        />
      )}

      {pagination && pagination.totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <Button
            variant="outline"
            onClick={() => handlePageChange(pagination.page - 1)}
            disabled={!pagination.hasPrev}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <span className="text-sm text-muted-foreground">
            Page {pagination.page} of {pagination.totalPages}
          </span>

          <Button
            variant="outline"
            onClick={() => handlePageChange(pagination.page + 1)}
            disabled={!pagination.hasNext}
          >
            Next
            <ChevronRight className="w-4 h-4 mr-2" />
          </Button>
        </div>
      )}

      <CreateRecordDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        onSuccess={handleCreateRecord}
      />
    </div>
  )
}
