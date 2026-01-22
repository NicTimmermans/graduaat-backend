import type React from "react"
import type { Metadata } from "next"
import { Cinzel } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"
import { Providers } from "./providers"
// import { Analytics } from "@vercel/analytics/next"

const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" })
// const lora = Lora({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "D&D Leveler - Character Management System",
  description: "Comprehensive D&D character and class management system",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased ${cinzel.variable}`}>
        <Providers>{children}</Providers>
        <Toaster />
        {/*<Analytics />*/}
      </body>
    </html>
  )
}
