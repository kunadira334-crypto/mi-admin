"use client"

import { DAFTAR_KELAS } from "@/constants/kelas"
import { cn } from "@/lib/utils"

interface KelasSelectorProps {
  value: string
  onChange: (value: string) => void
  includeAll?: boolean
  className?: string
}

/** Dropdown reusable berisi 7 kelas MI (nilai = kolom `kelas` di sheet). */
export function KelasSelector({ value, onChange, includeAll = false, className }: KelasSelectorProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        "rounded-lg border bg-card px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring",
        className,
      )}
    >
      {includeAll && <option value="">Semua Kelas</option>}
      {DAFTAR_KELAS.map((k) => (
        <option key={k.id} value={k.nama.replace("Kelas ", "")}>
          {k.nama}
        </option>
      ))}
    </select>
  )
}
