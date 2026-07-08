"use client"

import { KelasGrid } from "@/components/kelas/KelasGrid"

export default function KelasPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Kelas</h1>
        <p className="text-sm text-muted-foreground">7 rombongan belajar (Kelas 1-5, 6A, 6B)</p>
      </div>
      <KelasGrid />
    </div>
  )
}
