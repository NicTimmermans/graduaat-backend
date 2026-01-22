"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { QuickLinkCard } from "@/components/v0/quick-link-card"
import { Shield, Wand2, Users, Swords, Sparkles, List, Calendar, User, Target } from "lucide-react"
import {Role} from '@/generated/prisma/enums'
import { useProfile } from "@/app/(authenticated)/profileContext"

export default function DashboardPage() {
  const { profile } = useProfile()

  const quickLinks = [
    {
      title: "Classes",
      description: "Manage classes & subclasses",
      icon: Shield,
      href: "/classes",
      display: profile?.role === Role.Admin,
    },
    {
      title: "Spells",
      description: "Spell database",
      icon: Wand2,
      href: "/spells",
      display: profile?.role === Role.Admin,
    },
    {
      title: "Features",
      description: "Class features & abilities",
      icon: Sparkles,
      href: "/features",
      display: profile?.role === Role.Admin,
    },
    {
      title: "Feature Choices",
      description: "Optional feature groups",
      icon: List,
      href: "/feature-choices",
      display: profile?.role === Role.Admin,
    },
    {
      title: "Races",
      description: "Character races",
      icon: Users,
      href: "/races",
      display: profile?.role === Role.Admin,
    },
    {
      title: "Skills",
      description: "Character skill proficiencies",
      icon: Target,
      href: "/skills",
      display: profile?.role === Role.Admin,
    },
    {
      title: "Characters",
      description: "Manage player characters",
      icon: Swords,
      href: "/characters",
      display: true,
    },
    {
      title: "Calendar",
      description: "Session scheduling",
      icon: Calendar,
      href: "/calendar",
      display: true,
    },
    {
      title: "Accounts",
      description: "User management",
      icon: User,
      href: "/accounts",
      display: profile?.role === Role.Admin,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl lg:text-4xl font-bold text-balance mb-2">Welcome to D&D Leveler</h1>
        <p className="text-sm lg:text-base text-muted-foreground text-balance">
          Your comprehensive tool for managing campaigns, characters, and game data
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {quickLinks.map((link) => {
          if (link.display) {
            return (
              <QuickLinkCard key={link.href} {...link} />
            )
          }
        })}
      </div>

      <Card className="border-[color:var(--color-fantasy-gold)]/20">
        <CardHeader>
          <CardTitle>Quick Start Guide</CardTitle>
          <CardDescription>Everything you need to know to get started</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-[color:var(--color-fantasy-gold)] mt-2 flex-shrink-0"></div>
            <p className="text-sm text-muted-foreground">
              Create <strong>Classes</strong> and <strong>Subclasses</strong> to define character archetypes
            </p>
          </div>
          <div className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-[color:var(--color-fantasy-gold)] mt-2 flex-shrink-0"></div>
            <p className="text-sm text-muted-foreground">
              Add <strong>Spells</strong> and <strong>Features</strong> to classes at specific levels
            </p>
          </div>
          <div className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-[color:var(--color-fantasy-gold)] mt-2 flex-shrink-0"></div>
            <p className="text-sm text-muted-foreground">
              Use <strong>Feature Choices</strong> to group optional features players can choose from
            </p>
          </div>
          <div className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-[color:var(--color-fantasy-gold)] mt-2 flex-shrink-0"></div>
            <p className="text-sm text-muted-foreground">
              Build <strong>Characters</strong> by assigning classes, races, and skill proficiencies
            </p>
          </div>
          <div className="flex gap-3">
            <div className="w-2 h-2 rounded-full bg-[color:var(--color-fantasy-gold)] mt-2 flex-shrink-0"></div>
            <p className="text-sm text-muted-foreground">
              Schedule sessions with the <strong>Calendar</strong> and assign characters to appointments
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
