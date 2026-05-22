"use client"

import { useEffect, useState } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts"
import { TrendingUp } from "lucide-react"

const generateData = () => {
  const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"]
  return months.map((month, index) => ({
    name: month,
    streams: Math.floor(Math.random() * 50000) + 20000 + (index * 5000),
    engagement: Math.floor(Math.random() * 3000) + 1000 + (index * 500),
  }))
}

export function StreamChart() {
  const [data, setData] = useState(generateData())
  const [animatedData, setAnimatedData] = useState<typeof data>([])

  useEffect(() => {
    // Animate data points appearing
    const timer = setInterval(() => {
      setAnimatedData((prev) => {
        if (prev.length >= data.length) {
          clearInterval(timer)
          return prev
        }
        return [...prev, data[prev.length]]
      })
    }, 100)

    return () => clearInterval(timer)
  }, [data])

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Historical Stream Ingestion
          </h3>
          <p className="text-sm text-muted-foreground">
            Monitoramento de reproduções ao longo do tempo
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-[#00FF66]/10 px-3 py-1.5">
          <TrendingUp className="h-4 w-4 text-[#00FF66]" />
          <span className="text-sm font-medium text-[#00FF66]">+23.5%</span>
        </div>
      </div>

      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={animatedData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="streamGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF007F" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#FF007F" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="engagementGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00FF66" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#00FF66" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
              vertical={false}
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12 }}
              tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
              dx={-10}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(20, 15, 35, 0.95)",
                border: "1px solid rgba(255, 0, 127, 0.3)",
                borderRadius: "12px",
                boxShadow: "0 0 20px rgba(255, 0, 127, 0.2)",
              }}
              labelStyle={{ color: "#fff", fontWeight: 600 }}
              itemStyle={{ color: "#fff" }}
              formatter={(value: number) => [value.toLocaleString(), ""]}
            />
            <Area
              type="monotone"
              dataKey="streams"
              stroke="#FF007F"
              strokeWidth={2}
              fill="url(#streamGradient)"
              dot={false}
              activeDot={{
                r: 6,
                fill: "#FF007F",
                stroke: "#fff",
                strokeWidth: 2,
              }}
              name="Streams"
            />
            <Area
              type="monotone"
              dataKey="engagement"
              stroke="#00FF66"
              strokeWidth={2}
              fill="url(#engagementGradient)"
              dot={false}
              activeDot={{
                r: 6,
                fill: "#00FF66",
                stroke: "#fff",
                strokeWidth: 2,
              }}
              name="Engagement"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-[#FF007F]" />
          <span className="text-sm text-muted-foreground">Streams</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-[#00FF66]" />
          <span className="text-sm text-muted-foreground">Engagement</span>
        </div>
      </div>
    </div>
  )
}
