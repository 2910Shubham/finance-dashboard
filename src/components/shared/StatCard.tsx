import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  title: string
  value: string
  subtitle?: string
  icon: LucideIcon
  accentColor: 'green' | 'red' | 'blue' | 'purple'
  valueClassName?: string
}

const accentClasses = {
  green: 'bg-emerald-50 text-emerald-600',
  red: 'bg-red-50 text-red-600',
  blue: 'bg-blue-50 text-blue-600',
  purple: 'bg-violet-50 text-violet-600',
}

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accentColor,
  valueClassName,
}: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-zinc-100 p-6 flex flex-col gap-4 shadow-sm">
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium text-zinc-500 uppercase tracking-wide">{title}</p>
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', accentClasses[accentColor])}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div>
        <div className={cn('text-2xl font-semibold text-zinc-900 num', valueClassName)}>
          {value}
        </div>
        {subtitle && (
          <p className="text-xs text-zinc-400 mt-1">{subtitle}</p>
        )}
      </div>
    </div>
  )
}
