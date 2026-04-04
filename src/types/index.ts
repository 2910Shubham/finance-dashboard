export interface User {
  _id: string
  name: string
  email: string
  role: 'admin' | 'analyst' | 'viewer'
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface FinancialRecord {
  _id: string
  amount: number
  type: 'income' | 'expense'
  category: string
  date: string
  notes: string
  createdBy: Pick<User, '_id' | 'name' | 'email'>
  deletedAt: string | null
  createdAt: string
  updatedAt: string
}

export interface Pagination {
  total: number
  page: number
  limit: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

export interface RecordsResponse {
  success: boolean
  records: FinancialRecord[]
  pagination: Pagination
}

export interface DashboardSummary {
  totalIncome: number
  totalExpenses: number
  netBalance: number
  recordCount: number
}

export interface CategoryTotal {
  category: string
  total: number
  breakdown: {
    income?: { total: number; count: number }
    expense?: { total: number; count: number }
  }
}

export interface MonthlyTrend {
  month: string
  label: string
  income: number
  expense: number
  net: number
  incomeCount: number
  expenseCount: number
}

export interface AuthToken {
  id: string
  email: string
  role: 'admin' | 'analyst' | 'viewer'
  iat: number
  exp: number
}

export interface ApiResponse<T = unknown> {
  success: boolean
  message?: string
  data?: T
  errors?: { field: string; message: string; value: unknown }[]
}