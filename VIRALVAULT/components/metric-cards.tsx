"use client"

import { Network, Database, ListMusic, TrendingUp, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface MetricCardProps {
  title: string
  value: string
  subtitle: string
  icon: React.ElementType
  trend?: string
  accentColor: "magenta" | "green" | "purple"
}

export function MetricCard({ title, value, subtitle, icon: Icon, trend, accentColor }: MetricCardProps) {
  const colorClasses = {
    magenta: {
      bg: "from-[#FF007F]/10 to-transparent",
      border: "border-[#FF007F]/30",
      icon: "text-[#FF007F]",
      glow: "glow-magenta",
      value: "text-[#FF007F]"
    },
    green: {
      bg: "from-[#00FF66]/10 to-transparent",
      border: "border-[#00FF66]/30",
      icon: "text-[#00FF66]",
      glow: "glow-green",
      value: "text-[#00FF66]"
    },
    purple: {
      bg: "from-purple-500/10 to-transparent",
      border: "border-purple-500/30",
      icon: "text-purple-400",
      glow: "",
      value: "text-purple-400"
    }
  }

  const colors = colorClasses[accentColor]

  return (
    <div className={cn(
      "group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-5 transition-all duration-300 hover:scale-[1.02]",
      colors.bg,
      colors.border,
      colors.glow
    )}>
      {/* Background decoration */}
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br from-white/5 to-transparent" />
      
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {title}
          </p>
          <div className="flex items-baseline gap-2">
            <span className={cn("text-3xl font-bold tabular-nums", colors.value)}>
              {value}
            </span>
            {trend && (
              <span className="flex items-center text-xs font-medium text-[#00FF66]">
                <ArrowUpRight className="h-3 w-3" />
                {trend}
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <div className={cn(
          "flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/50",
          colors.icon
        )}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  )
}

export function MetricCards() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <MetricCard
        title="Active API Connections"
        value="14"
        subtitle="Nodes"
        icon={Network}
        trend="+3"
        accentColor="magenta"
      />
      <MetricCard
        title="Total Track Metadata"
        value="2,847"
        subtitle="Registros armazenados"
        icon={Database}
        trend="+156"
        accentColor="green"
      />
      <MetricCard
        title="Synced Playlist IDs"
        value="182"
        subtitle="IDs"
        icon={ListMusic}
        trend="+12"
        accentColor="purple"
      />
    </div>
  )
}
