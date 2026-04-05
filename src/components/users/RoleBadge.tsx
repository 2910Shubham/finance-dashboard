interface RoleBadgeProps {
  role: 'admin' | 'analyst' | 'viewer'
}

export default function RoleBadge({ role }: RoleBadgeProps) {
  const getBadgeClass = () => {
    switch (role) {
      case 'admin':
        return 'bg-violet-50 text-violet-700 border border-violet-200'
      case 'analyst':
        return 'bg-blue-50 text-blue-700 border border-blue-200'
      case 'viewer':
      default:
        return 'bg-zinc-50 text-zinc-600 border border-zinc-200'
    }
  }

  return (
    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${getBadgeClass()}`}>
      {role}
    </span>
  )
}
