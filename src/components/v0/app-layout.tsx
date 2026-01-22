"use client"

import { type ReactNode, type PropsWithChildren, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Shield,
  Home,
  Wand2,
  Users,
  Swords,
  Sparkles,
  LogOut,
  Menu,
  X,
  User,
  List,
  Calendar,
  Target,
} from "lucide-react"
import type {Route} from 'next'
import {signOutServerFunction} from '@/serverFunctions/users'
import type {Profile} from '@/models/users'
import {Role} from '@/generated/prisma/enums'
import { ProfileProvider } from "@/app/(authenticated)/profileContext"

interface AppLayoutProps {
  children: ReactNode
}

interface AppLayoutProps extends PropsWithChildren {
  profile: Profile | null
}

export function AppLayout({ children, profile }: AppLayoutProps) {
  const user = profile
  const pathname = usePathname()
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: Home, display: true },
    { name: "Races", href: "/races", icon: Users, display: user?.role === Role.Admin },
    { name: "Skills", href: "/skills", icon: Target, display: user?.role === Role.Admin },
    { name: "Spells", href: "/spells", icon: Wand2, display: user?.role === Role.Admin },
    { name: "Features", href: "/features", icon: Sparkles, display: user?.role === Role.Admin },
    { name: "Feature Choices", href: "/feature-choices", icon: List, display: user?.role === Role.Admin },
    { name: "Classes", href: "/classes", icon: Shield, display: user?.role === Role.Admin },
    { name: "Characters", href: "/characters", icon: Swords, display: true },
    { name: "Calendar", href: "/calendar", icon: Calendar, display: true },
    { name: "Accounts", href: "/accounts", icon: User, display: user?.role === Role.Admin },
  ]

  return (
    <ProfileProvider profile={profile}>
      <div className="min-h-screen bg-background">
        {/* Sidebar */}
        <aside
          className={cn(
            "fixed top-0 left-0 z-40 h-screen transition-transform bg-card border-r border-border",
            "w-64",
            isSidebarOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-3 p-4 lg:p-6 border-b border-border">
              <Shield className="w-6 h-6 lg:w-8 lg:h-8 text-[color:var(--color-fantasy-gold)]" />
              <div className="min-w-0">
                <h1 className="text-lg lg:text-xl font-bold truncate">D&D Leveler</h1>
                <p className="text-xs text-muted-foreground truncate">{user?.role}</p>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto p-3 lg:p-4 space-y-1">
              {navigation.map((item) => {
                if (item.display) {
                  const Icon = item.icon
                  const isActive = pathname === item.href || pathname?.startsWith(item.href + "/")

                  return (
                    <Link
                      key={item.name}
                      href={item.href as Route}
                      className={cn(
                        "flex items-center gap-3 px-3 lg:px-4 py-2 lg:py-3 rounded-lg transition-colors text-sm font-medium",
                        isActive
                          ? "bg-[color:var(--color-fantasy-gold)]/20 text-[color:var(--color-fantasy-gold)] border border-[color:var(--color-fantasy-gold)]/30"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      <span className="truncate">{item.name}</span>
                    </Link>
                  )
                }
              })}
            </nav>

            <div className="p-3 lg:p-4 border-t border-border space-y-2">
              <Button
                variant="ghost"
                className="w-full justify-start text-destructive hover:text-destructive"
                onClick={signOutServerFunction}
              >
                <LogOut className="w-5 h-5 mr-3 flex-shrink-0" />
                <span className="truncate">Logout</span>
              </Button>
            </div>
          </div>
        </aside>

        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className={cn("transition-all duration-300", "lg:ml-0", isSidebarOpen && "lg:ml-64")}>
          {/* Header */}
          <header className="sticky top-0 z-30 bg-card/95 backdrop-blur border-b border-border">
            <div className="flex items-center justify-between px-4 lg:px-6 py-3 lg:py-4">
              <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>

              <div className="flex items-center gap-2 lg:gap-4 min-w-0">
                <span className="text-xs lg:text-sm text-muted-foreground truncate">{user?.username}</span>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="p-4 lg:p-6">{children}</main>
        </div>
      </div>
    </ProfileProvider>
  )
}
