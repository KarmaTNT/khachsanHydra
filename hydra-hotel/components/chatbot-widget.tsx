"use client"

import { useState, useEffect } from "react"
import { MessageCircle, X } from "lucide-react"

export default function ChatBotWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) return null

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Widget Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        aria-label="Open chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat Container */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-96 h-96 bg-white rounded-2xl shadow-2xl overflow-hidden border border-amber-100 animate-in fade-in slide-in-from-bottom-4 duration-300 flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-amber-500 to-amber-600 text-white p-4 flex-shrink-0">
            <h3 className="font-semibold text-lg">Hydra Hotel Support</h3>
            <p className="text-sm text-amber-50">Chúng tôi sẵn sàng giúp bạn</p>
          </div>

          {/* Botpress Iframe */}
          <iframe
            src="https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/17/03/20251017030711-VEXE5QSW.json"
            className="flex-1 w-full border-0"
            title="Hydra Hotel Chatbot"
          />
        </div>
      )}
    </div>
  )
}
