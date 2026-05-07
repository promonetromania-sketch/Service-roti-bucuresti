"use client"

import { useState } from "react"
import { Phone, X, MessageCircle } from "lucide-react"

const phoneNumbers = [
  { location: "Rahova", phone: "0724 028 290", tel: "0724028290" },
  { location: "Doamna Ghica", phone: "0729 088 920", tel: "0729088920" },
  { location: "Pantelimon", phone: "0771 250 364", tel: "0771250364" },
  { location: "Dudești", phone: "0724 028 291", tel: "0724028291" },
]

export function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Phone numbers panel */}
      {isOpen && (
        <div className="bg-card rounded-2xl shadow-2xl border border-border p-4 mb-2 animate-in slide-in-from-bottom-4 fade-in duration-200">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-border">
            <span className="font-semibold text-foreground text-sm">Sună-ne acum</span>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {phoneNumbers.map((item) => (
              <a
                key={item.tel}
                href={`tel:${item.tel}`}
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-primary/10 transition-colors group"
              >
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Phone className="h-4 w-4 text-primary group-hover:text-primary-foreground" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">{item.location}</p>
                  <p className="font-semibold text-foreground text-sm">{item.phone}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/40724028290"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-12 h-12 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-105 active:scale-95"
        aria-label="WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      {/* Main Phone Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 ${
          isOpen 
            ? "bg-secondary text-secondary-foreground" 
            : "bg-primary text-primary-foreground"
        }`}
        aria-label="Contact telefonic"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Phone className="h-6 w-6" />}
      </button>
    </div>
  )
}
