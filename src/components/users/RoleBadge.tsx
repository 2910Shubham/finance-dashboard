import { Badge } from '@/components/ui/badge'

interface RoleBadgeProps {
  role: 'admin' | 'analyst' | 'viewer'
}

export default function RoleBadge({ role }: RoleBadgeProps) {
  const getBadgeClass = () => {
    switch (role) {
      case 'admin':
        return 'bg-purple-100 text-purple-800'
      case 'analyst':
        return 'bg-blue-100 text-blue-800'
      case 'viewer':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Badge variant="secondary" className={getBadgeClass()}>
      {role}
    </Badge>
  )
}