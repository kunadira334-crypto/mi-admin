"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { Card } from "@/components/ui/card"

interface Datum {
  name: string
  value: number
}

const COLORS = ["#16a34a", "#22c55e", "#4ade80", "#0ea5e9", "#6366f1", "#f59e0b", "#ef4444"]
const tooltipStyle = { borderRadius: 12, border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }

export function StudentPieChart({ data }: { data: Datum[] }) {
  return (
    <Card className="p-5">
      <h3 className="mb-4 font-semibold">Distribusi Siswa per Kelas</h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} innerRadius={50}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  )
}
