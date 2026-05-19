"use client"

import { MessageCircle, Phone } from "lucide-react"

export function FloatingContact() {
  return (
    <div className="pointer-events-none fixed bottom-5 right-2.5 z-50 flex max-w-[calc(100vw-1rem)] flex-col items-end gap-1.5 sm:bottom-5 sm:right-4 max-sm:bottom-[calc(6.75rem+env(safe-area-inset-bottom,0px))]">
      <a
        href="tel:0729088920"
        data-analytics-location="floating_phone"
        className="pointer-events-auto flex h-9 items-center gap-1.5 rounded-full border border-white/10 bg-primary px-3 py-1.5 text-[11px] font-semibold leading-none text-primary-foreground shadow-[0_4px_14px_rgba(0,0,0,0.22)] ring-1 ring-black/5 transition-[transform,box-shadow] duration-200 hover:-translate-y-px hover:bg-red-700 hover:shadow-[0_6px_18px_rgba(0,0,0,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:translate-y-0 active:scale-[0.98] sm:h-10 sm:px-3.5 sm:text-xs"
        aria-label="Sună acum"
      >
        <Phone className="size-[15px] shrink-0 sm:size-4" />
        <span>Sună acum</span>
      </a>

      <a
        href="https://wa.me/40729088920"
        data-analytics-location="floating_whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold leading-none text-white shadow-[0_3px_12px_rgba(0,0,0,0.18)] ring-1 ring-black/5 transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-px hover:bg-emerald-700 hover:shadow-[0_5px_16px_rgba(0,0,0,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 active:translate-y-0 active:scale-[0.98] sm:h-10 sm:px-3.5 sm:text-xs"
        aria-label="WhatsApp"
      >
        <MessageCircle className="size-[15px] shrink-0 sm:size-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  )
}
