import { ReactNode } from 'react'

interface DashboardShellProps {
  children: ReactNode
}

export default function DashboardShell({ children }: DashboardShellProps) {
  return (
    <div className="px-4 py-5 md:p-6 max-w-none w-full">
      {children}
    </div>
  )
}
