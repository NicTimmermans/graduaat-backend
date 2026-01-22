"use client"

import type { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  icon?: LucideIcon
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <Card>
      <CardContent className="py-12 text-center space-y-4">
        {Icon && (
          <div className="flex justify-center">
            <div className="p-4 rounded-full bg-muted">
              <Icon className="w-8 h-8 text-muted-foreground" />
            </div>
          </div>
        )}
        <div>
          <h3 className="font-semibold text-lg mb-1">{title}</h3>
          {description && <p className="text-sm text-muted-foreground">{description}</p>}
        </div>
        {action && (
          <Button
            onClick={action.onClick}
            className="bg-[color:var(--color-fantasy-gold)] hover:bg-[color:var(--color-fantasy-bronze)] text-[color:var(--color-fantasy-wood)]"
          >
            {action.label}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
