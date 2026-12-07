import { ListChecks, BarChart3, LayoutTemplate, GraduationCap, Users, BookOpen, TrendingUp } from 'lucide-react'

const map = {
  tasks: ListChecks,
  chart: BarChart3,
  layout: LayoutTemplate,
  school: GraduationCap,
  team: Users,
  book: BookOpen,
  growth: TrendingUp,
}

export default function Icon({ name, size = 24 }) {
  const Component = map[name]
  return Component ? <Component size={size} strokeWidth={1.8} aria-hidden="true" /> : null
}
