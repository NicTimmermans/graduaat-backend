"use client"

import { createContext, useContext } from "react"
import type { Profile } from "@/models/users"

interface ProfileContextValue {
  profile: Profile | null
}

const ProfileContext = createContext<ProfileContextValue | undefined>(undefined)

export function ProfileProvider({
                                  profile,
                                  children,
                                }: {
  profile: Profile | null
  children: React.ReactNode
}) {
  return (
    <ProfileContext.Provider value={{ profile }}>
      {children}
    </ProfileContext.Provider>
  )
}

export function useProfile() {
  const context = useContext(ProfileContext)

  if (!context) {
    throw new Error("useProfile must be used within a ProfileProvider")
  }

  return context
}