"use client"

import { useEffect } from "react"

export default function ChatBot() {
  useEffect(() => {
    // Load Botpress chatbot script
    const script = document.createElement("script")
    script.src =
      "https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/17/03/20251017030711-VEXE5QSW.json"
    script.async = true
    document.body.appendChild(script)

    return () => {
      // Cleanup if needed
      if (script.parentNode) {
        script.parentNode.removeChild(script)
      }
    }
  }, [])

  return null
}
