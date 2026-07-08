"use client"

import { useParams, useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/EmptyState"
import { KelasDetail } from "@/components/kelas/KelasDetail"
import { ParalelComparison } from "@/components/kelas/ParalelComparison"
import { DAFTAR_KELAS, isKelas6 } from "@/constants/kelas"

export default function KelasDetailPage() {
  const params = useParams()
  const router = useRouter()
  const id = String(params?.id ?? "")
  const kelas = DAFTAR_KELAS.find((k) => k.id === id)

  if (!kelas) return <EmptyState title="Kelas tidak ditemukan" />
  const kelasValue = kelas.nama.replace("Kelas ", "")

  return (
    <div className="space-y-4">
      <Button variant="ghost" size="sm" onClick={() => router.push("/dashboard/kelas")}>
        <ArrowLeft className="h-4 w-4" /> Kembali
      </Button>
      <div>
        <h1 className="text-2xl font-bold">{kelas.nama}</h1>
        <p className="text-sm text-muted-foreground">Tingkat {kelas.tingkat}{kelas.rombel ? " - Rombel " + kelas.rombel : ""}</p>
      </div>
      <KelasDetail kelasValue={kelasValue} />
      {isKelas6(kelasValue) && <ParalelComparison />}
    </div>
  )
}
