"use client"

import { useEffect } from "react"
import { Shield, RefreshCw, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import type { Route } from "next"

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[v0] Error caught:", error)
  }, [error])

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-md w-full border-destructive/30">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full bg-destructive/10">
              <Shield className="w-12 h-12 text-destructive" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold mb-2">Something Went Wrong</CardTitle>
          <CardDescription className="text-balance">
            An unexpected error occurred while processing your request.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-3 bg-muted rounded-lg">
            <p className="text-sm font-mono text-muted-foreground break-words">{error.message}</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={reset} className="flex-1 bg-transparent" variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Try Again
            </Button>
            <Link href={'/dashboard' as Route} className="flex-1">
              <Button className="w-full bg-[color:var(--color-fantasy-gold)] hover:bg-[color:var(--color-fantasy-bronze)] text-[color:var(--color-fantasy-wood)]">
                <Home className="w-4 h-4 mr-2" />
                Dashboard
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
