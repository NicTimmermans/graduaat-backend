import type { LucideIcon } from "lucide-react"

interface StatBadgeProps {
  icon: LucideIcon
  value: string | number
  color?: string
  label?: string
}

export function StatBadge({ icon: Icon, value, color = "text-muted-foreground", label }: StatBadgeProps) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50 border border-border">
      <Icon className={`w-4 h-4 ${color}`} />
      <div className="flex flex-col">
        <span className="font-bold text-sm">{value}</span>
        {label && <span className="text-xs text-muted-foreground">{label}</span>}
      </div>
    </div>
  )
}
