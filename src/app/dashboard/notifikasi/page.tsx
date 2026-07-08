"use client"

import { useSheet } from "@/hooks/useSheets"
import { Card } from "@/components/ui/card"
import { EmptyState } from "@/components/shared/EmptyState"
import { formatTanggal } from "@/lib/utils"

export default function NotifikasiPage() {
  const { data, loading } = useSheet("notifications")
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Notifikasi</h1>
        <p className="text-sm text-muted-foreground">Semua pemberitahuan sistem</p>
      </div>
      {loading ? (
        <p className="text-sm text-muted-foreground">Memuat...</p>
      ) : data.length === 0 ? (
        <EmptyState title="Belum ada notifikasi" />
      ) : (
        <div className="space-y-3">
          {data.slice().reverse().map((n) => (
            <Card key={n["id"]} className="p-4">
              <p className="font-medium">{n["judul"]}</p>
              <p className="text-sm text-muted-foreground">{n["pesan"]}</p>
              <p className="mt-1 text-xs text-muted-foreground">{formatTanggal(n["created_at"] ?? "")}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
