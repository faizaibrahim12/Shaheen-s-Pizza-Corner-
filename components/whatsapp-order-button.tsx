"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"
import { openWhatsApp, SHAHEEN_PHONE } from "@/lib/whatsapp"
import { useCart } from "@/hooks/use-cart"

interface WhatsAppOrderButtonProps {
  variant?: "default" | "outline" | "ghost"
  size?: "sm" | "default" | "lg"
  className?: string
  children?: React.ReactNode
}

export function WhatsAppOrderButton({
  variant = "default",
  size = "default",
  className = "",
  children,
}: WhatsAppOrderButtonProps) {
  const { state } = useCart()

  const handleOrder = () => {
    openWhatsApp(SHAHEEN_PHONE, state.items)
  }

  return (
    <Button variant={variant} size={size} className={className} onClick={handleOrder}>
      <Phone className="w-4 h-4 mr-2" />
      {children || "Order via WhatsApp"}
    </Button>
  )
}
