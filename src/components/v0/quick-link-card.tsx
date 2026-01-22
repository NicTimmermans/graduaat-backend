import Link from "next/link"
import type { Route } from "next"
import type { LucideIcon } from "lucide-react"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface QuickLinkCardProps {
  title: string
  description: string
  icon: LucideIcon
  href: string
}

export function QuickLinkCard({ title, description, icon: Icon, href }: QuickLinkCardProps) {
  return (
    <Link href={href as Route}>
      <Card className="transition-all hover:border-[color:var(--color-fantasy-gold)] hover:shadow-lg cursor-pointer h-full">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="p-3 rounded-lg bg-primary/10">
              <Icon className="w-6 h-6 text-[color:var(--color-fantasy-gold)]" />
            </div>
          </div>
          <CardTitle className="mt-4">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  )
}
