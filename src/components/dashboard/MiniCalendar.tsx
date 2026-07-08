"use client"

import { Card } from "@/components/ui/card"
import { formatTanggal } from "@/lib/utils"

interface EventItem {
  judul: string
  tanggal_mulai: string
  warna?: string
}

export function MiniCalendar({ events }: { events: EventItem[] }) {
  const upcoming = events
    .filter((e) => e.tanggal_mulai)
    .sort((a, b) => a.tanggal_mulai.localeCompare(b.tanggal_mulai))
    .slice(0, 5)

  return (
    <Card className="p-5">
      <h3 className="mb-3 font-semibold">Kalender Akademik</h3>
      <div className="space-y-2">
        {upcoming.length === 0 && <p className="text-sm text-muted-foreground">Belum ada agenda.</p>}
        {upcoming.map((e, i) => {
          const barStyle = { backgroundColor: e.warna || "hsl(var(--primary))" }
          return (
            <div key={i} className="flex items-center gap-3 rounded-lg border p-2">
              <div className="h-8 w-1.5 rounded-full" style={barStyle} />
              <div>
                <p className="text-sm font-medium">{e.judul}</p>
                <p className="text-xs text-muted-foreground">{formatTanggal(e.tanggal_mulai)}</p>
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
