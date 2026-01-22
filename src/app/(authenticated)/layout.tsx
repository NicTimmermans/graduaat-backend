import type React from "react"
import {AuthGuard} from '@/components/v0/auth-guard'
import {AppLayout} from '@/components/v0/app-layout'
import {getSessionProfileFromCookie} from '@/lib/sessionUtils'

export default async function NavLayout({children}: Readonly<{children: React.ReactNode}>) {
  const profile = await getSessionProfileFromCookie()

  return (
    <AuthGuard>
      <AppLayout profile={profile}>{children}</AppLayout>
    </AuthGuard>
  )
}