import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import ChatBot from "@/components/chatbot"
import ChatBotWidget from "@/components/chatbot-widget"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Hydra Hotel - Luxury 5-Star Experience",
  description:
    "Experience luxury at Hydra Hotel, a premier 5-star destination offering world-class amenities and exceptional service.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          src="https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/17/03/20251017030711-VEXE5QSW.json"
          async
        ></script>
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <ChatBot />
        <ChatBotWidget />
        <Analytics />
      </body>
    </html>
  )
}
