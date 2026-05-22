"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { MetricCards } from "@/components/metric-cards"
import { StreamChart } from "@/components/stream-chart"
import { CheckoutPanel } from "@/components/checkout-panel"
import { Bell, Search, Settings } from "lucide-react"

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("dashboard")

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      {/* Left Sidebar */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <main className="flex flex-1 flex-col overflow-hidden">
        {/* Top Header */}
        <header className="flex items-center justify-between border-b border-border bg-card/50 px-6 py-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Dashboard <span className="text-[#FF007F]">Geral</span>
            </h1>
            <p className="text-sm text-muted-foreground">
              Bem-vindo de volta, Walter! Aqui está o resumo das suas métricas.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar..."
                className="h-9 w-64 rounded-lg border border-border bg-input pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-[#FF007F] focus:outline-none focus:ring-1 focus:ring-[#FF007F]/20"
              />
            </div>
            {/* Notifications */}
            <button className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground">
              <Bell className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF007F] text-[10px] font-bold text-white">
                3
              </span>
            </button>
            {/* Settings */}
            <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground">
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Metric Cards */}
          <MetricCards />

          {/* Chart */}
          <div className="mt-6">
            <StreamChart />
          </div>

          {/* Activity Feed */}
          <div className="mt-6 rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">
              Atividade Recente
            </h3>
            <div className="space-y-3">
              {[
                { action: "Nova conexão API estabelecida", time: "2 min atrás", type: "success" },
                { action: "Playlist sincronizada: Top Hits Brasil", time: "15 min atrás", type: "info" },
                { action: "Campanha 'Summer Vibes' iniciada", time: "1 hora atrás", type: "primary" },
                { action: "Metadados atualizados para 12 faixas", time: "3 horas atrás", type: "info" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-xl bg-secondary/30 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        item.type === "success"
                          ? "bg-[#00FF66]"
                          : item.type === "primary"
                          ? "bg-[#FF007F]"
                          : "bg-purple-400"
                      }`}
                    />
                    <span className="text-sm text-foreground">{item.action}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Right Checkout Panel */}
      <CheckoutPanel />
    </div>
  )
}
