import { Card } from "@/components/ui/card"
import { formatTanggal } from "@/lib/utils"

interface ActivityItem {
  aksi: string
  detail: string
  created_at: string
}

export function ActivityLog({ items }: { items: ActivityItem[] }) {
  return (
    <Card className="p-5">
      <h3 className="mb-3 font-semibold">Aktivitas Terbaru</h3>
      <div className="space-y-3">
        {items.length === 0 && <p className="text-sm text-muted-foreground">Belum ada aktivitas.</p>}
        {items.map((it, i) => (
          <div key={i} className="flex gap-3">
            <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
            <div className="min-w-0">
              <p className="text-sm font-medium">{it.aksi}</p>
              <p className="truncate text-xs text-muted-foreground">{it.detail}</p>
              <p className="text-[10px] text-muted-foreground">{formatTanggal(it.created_at)}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
