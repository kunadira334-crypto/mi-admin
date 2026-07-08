"use client"

import { useState } from "react"
import { Bell } from "lucide-react"
import { useSession } from "next-auth/react"
import { useSheet } from "@/hooks/useSheets"
import { formatTanggal } from "@/lib/utils"

export function NotificationBell() {
  const { data: session } = useSession()
  const { data } = useSheet("notifications")
  const [open, setOpen] = useState(false)
  const uid = session?.user?.id ?? ""

  const mine = data.filter((n) => !n["user_id"] || n["user_id"] === uid)
  const unread = mine.filter((n) => n["is_read"] !== "true").length

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="relative rounded-md p-2 hover:bg-accent"
        aria-label="Notifikasi"
      >
        <Bell className="h-5 w-5" />
        {unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground">
            {unread}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 top-11 z-50 w-80 rounded-xl border bg-card p-2 shadow-lg">
          <p className="px-2 py-1 text-sm font-semibold">Notifikasi</p>
          <div className="max-h-80 space-y-1 overflow-y-auto">
            {mine.length === 0 && (
              <p className="px-2 py-6 text-center text-sm text-muted-foreground">Belum ada notifikasi</p>
            )}
            {mine
              .slice()
              .reverse()
              .map((n) => (
                <div key={n["id"]} className="rounded-lg px-2 py-2 hover:bg-accent">
                  <p className="text-sm font-medium">{n["judul"]}</p>
                  <p className="text-xs text-muted-foreground">{n["pesan"]}</p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">{formatTanggal(n["created_at"] ?? "")}</p>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}
