"use client"

import { useState } from "react"
import { 
  LayoutDashboard, 
  Music2, 
  Megaphone, 
  FileText,
  ChevronRight,
  Zap
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const menuItems = [
  { id: "dashboard", label: "Dashboard Geral", icon: LayoutDashboard },
  { id: "tracks", label: "Banco de Faixas", icon: Music2 },
  { id: "campaigns", label: "Módulos de Campanha", icon: Megaphone },
  { id: "invoices", label: "Histórico de Faturas", icon: FileText },
]

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <aside className="flex h-full w-64 flex-col border-r border-border bg-sidebar">
      {/* Logo */}
      <div className="flex items-center gap-3 border-b border-border px-6 py-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF007F] to-[#00FF66] glow-magenta">
          <Zap className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-foreground">
            Viral<span className="text-[#FF007F]">Vault</span>
          </h1>
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
            Music Marketing
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Menu Principal
        </p>
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "group flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  activeTab === item.id
                    ? "bg-gradient-to-r from-[#FF007F]/20 to-transparent text-[#FF007F] glow-magenta"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn(
                    "h-4 w-4 transition-colors",
                    activeTab === item.id ? "text-[#FF007F]" : "text-muted-foreground group-hover:text-foreground"
                  )} />
                  {item.label}
                </div>
                {activeTab === item.id && (
                  <ChevronRight className="h-4 w-4 text-[#FF007F]" />
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Profile Card */}
      <div className="border-t border-border p-4">
        <div className="rounded-xl bg-gradient-to-br from-secondary to-background p-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#FF007F] to-[#00FF66] text-sm font-bold text-white">
                WR
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-sidebar bg-[#00FF66]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                Walter Jose Ramos
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="inline-flex items-center rounded-full bg-[#00FF66]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#00FF66]">
                  <span className="mr-1 h-1.5 w-1.5 rounded-full bg-[#00FF66] animate-pulse" />
                  Active Pro
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
