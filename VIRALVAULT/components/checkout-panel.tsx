"use client"

import { useState } from "react"
import { CreditCard, Mail, User, Lock, Shield, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export function CheckoutPanel() {
  const [formData, setFormData] = useState({
    name: "Walter Jose Ramos",
    email: "walter.ramos@email.com",
    cardNumber: "",
    expiry: "",
    cvv: "",
  })
  const [showSuccess, setShowSuccess] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsProcessing(false)
    setShowSuccess(true)
    
    // Show browser alert
    window.alert("Sucesso! Assinatura simulada via Stripe Sandbox com sucesso para Walter Jose Ramos.")
    
    // Hide success message after 5 seconds
    setTimeout(() => setShowSuccess(false), 5000)
  }

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ""
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    return parts.length ? parts.join(" ") : value
  }

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4)
    }
    return v
  }

  return (
    <>
      {/* Success Alert - Full Screen Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="mx-4 max-w-md rounded-2xl border border-[#00FF66]/50 bg-sidebar p-8 glow-green animate-in fade-in zoom-in duration-300">
            <div className="flex flex-col items-center text-center">
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#00FF66] animate-pulse">
                <Check className="h-10 w-10 text-black" />
              </div>
              <p className="text-2xl font-bold text-[#00FF66] glow-green-text">Sucesso!</p>
              <p className="mt-4 text-base text-foreground/90 leading-relaxed">
                Assinatura simulada via Stripe Sandbox com sucesso para <span className="font-semibold text-[#FF007F]">Walter Jose Ramos</span>.
              </p>
              <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                <div className="h-2 w-2 rounded-full bg-[#00FF66] animate-pulse" />
                <span>Transação processada com sucesso</span>
              </div>
            </div>
          </div>
        </div>
      )}
      
    <div className="flex h-full w-80 flex-col border-l border-border bg-sidebar">

      {/* Header */}
      <div className="border-b border-border px-5 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#635BFF]">
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-white" fill="currentColor">
              <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z" />
            </svg>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              Stripe Integrated Gateway
            </h2>
            <p className="text-[10px] text-muted-foreground">Pagamento seguro</p>
          </div>
        </div>
      </div>

      {/* Order Summary */}
      <div className="border-b border-border p-5">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Resumo do Pedido
        </h3>
        <div className="rounded-xl bg-secondary/50 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-foreground">
                ViralVault Pro Subscription
              </p>
              <p className="text-xs text-muted-foreground">Plano mensal</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-[#00FF66]">R$ 99,90</p>
              <p className="text-[10px] text-muted-foreground">/mês</p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-[#FF007F]/20 px-2 py-0.5 text-[10px] font-medium text-[#FF007F]">
              API Ilimitada
            </span>
            <span className="rounded-full bg-[#00FF66]/20 px-2 py-0.5 text-[10px] font-medium text-[#00FF66]">
              Suporte 24/7
            </span>
            <span className="rounded-full bg-purple-500/20 px-2 py-0.5 text-[10px] font-medium text-purple-400">
              Analytics Pro
            </span>
          </div>
        </div>
      </div>

      {/* Payment Form */}
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5">
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Dados de Pagamento
        </h3>
        
        <div className="space-y-4">
          {/* Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Nome Completo</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-10 border-border bg-input pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#FF007F] focus:ring-[#FF007F]/20"
                placeholder="Seu nome"
                required
              />
            </div>
          </div>

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="h-10 border-border bg-input pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#FF007F] focus:ring-[#FF007F]/20"
                placeholder="seu@email.com"
                required
              />
            </div>
          </div>

          {/* Card Number */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Número do Cartão</label>
            <div className="relative">
              <CreditCard className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                value={formData.cardNumber}
                onChange={(e) => setFormData({ ...formData, cardNumber: formatCardNumber(e.target.value) })}
                className="h-10 border-border bg-input pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#FF007F] focus:ring-[#FF007F]/20"
                placeholder="0000 0000 0000 0000"
                maxLength={19}
                required
              />
            </div>
          </div>

          {/* Expiry & CVV */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Validade</label>
              <Input
                type="text"
                value={formData.expiry}
                onChange={(e) => setFormData({ ...formData, expiry: formatExpiry(e.target.value) })}
                className="h-10 border-border bg-input text-sm text-foreground placeholder:text-muted-foreground focus:border-[#FF007F] focus:ring-[#FF007F]/20"
                placeholder="MM/AA"
                maxLength={5}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">CVV</label>
              <div className="relative">
                <Input
                  type="text"
                  value={formData.cvv}
                  onChange={(e) => setFormData({ ...formData, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                  className="h-10 border-border bg-input pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#FF007F] focus:ring-[#FF007F]/20"
                  placeholder="123"
                  maxLength={4}
                  required
                />
                <Lock className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isProcessing}
          className={cn(
            "mt-6 h-12 w-full rounded-xl bg-[#00FF66] text-sm font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-[#00FF66]/90 hover:shadow-[0_0_30px_rgba(0,255,102,0.4)]",
            isProcessing && "animate-pulse"
          )}
        >
          {isProcessing ? (
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Processando...
            </span>
          ) : (
            "CONCLUIR ASSINATURA"
          )}
        </Button>

        {/* Security Badge */}
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Shield className="h-3.5 w-3.5" />
          <span>Pagamento protegido por criptografia SSL</span>
        </div>
      </form>
    </div>
    </>
  )
}
