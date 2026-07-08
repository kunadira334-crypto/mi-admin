"use client"

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { useSheet } from "@/hooks/useSheets"
import { Card } from "@/components/ui/card"

function rata(nilai: Record<string, string>[], ids: Set<string>): number {
  const rows = nilai.filter((n) => ids.has(n["siswa_id"]))
  if (!rows.length) return 0
  return Math.round((rows.reduce((s, n) => s + (Number(n["rata_rata"]) || 0), 0) / rows.length) * 10) / 10
}

export function ParalelComparison() {
  const { data: siswa } = useSheet("siswa")
  const { data: nilai } = useSheet("nilai")

  const id6A = new Set(siswa.filter((s) => s["kelas"] === "6A").map((s) => s["id"]))
  const id6B = new Set(siswa.filter((s) => s["kelas"] === "6B").map((s) => s["id"]))

  const chartData = [
    { kelas: "Kelas 6A", siswa: id6A.size, rata: rata(nilai, id6A) },
    { kelas: "Kelas 6B", siswa: id6B.size, rata: rata(nilai, id6B) },
  ]

  return (
    <Card className="p-5">
      <h3 className="mb-4 font-semibold">Perbandingan Paralel Kelas 6 (6A vs 6B)</h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
          <XAxis dataKey="kelas" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip />
          <Legend />
          <Bar dataKey="siswa" name="Jumlah Siswa" fill="#4ade80" radius={[6, 6, 0, 0]} />
          <Bar dataKey="rata" name="Rata-rata Nilai" fill="#16a34a" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
