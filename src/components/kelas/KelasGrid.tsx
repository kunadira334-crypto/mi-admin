"use client"

import { useSheet } from "@/hooks/useSheets"
import { DAFTAR_KELAS } from "@/constants/kelas"
import { KelasCard } from "@/components/kelas/KelasCard"

export function KelasGrid() {
  const { data: siswa } = useSheet("siswa")
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {DAFTAR_KELAS.map((k) => {
        const nilaiKelas = k.nama.replace("Kelas ", "")
        const jumlah = siswa.filter((s) => s["kelas"] === nilaiKelas).length
        return <KelasCard key={k.id} id={k.id} nama={k.nama} rombel={k.rombel} jumlahSiswa={jumlah} />
      })}
    </div>
  )
}
