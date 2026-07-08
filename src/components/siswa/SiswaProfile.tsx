"use client"

import { useMemo } from "react"
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts"
import { MessageCircle } from "lucide-react"
import { useSheet } from "@/hooks/useSheets"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/EmptyState"
import { generateWALink } from "@/lib/utils"

const outerRadius = "70%"

export function SiswaProfile({ id }: { id: string }) {
  const { data: siswa } = useSheet("siswa")
  const { data: nilai } = useSheet("nilai")
  const { data: absensi } = useSheet("absensi")

  const s = siswa.find((x) => x["id"] === id)

  const radarData = useMemo(() => {
    const rows = nilai.filter((n) => n["siswa_id"] === id)
    return rows.map((n) => ({ mapel: n["mapel"], nilai: Number(n["rata_rata"]) || 0 }))
  }, [nilai, id])

  const absenRows = absensi.filter((a) => a["siswa_id"] === id)
  const rekap = {
    hadir: absenRows.filter((a) => a["status"] === "hadir").length,
    sakit: absenRows.filter((a) => a["status"] === "sakit").length,
    izin: absenRows.filter((a) => a["status"] === "izin").length,
    alpa: absenRows.filter((a) => a["status"] === "alpa").length,
  }

  if (!s) return <EmptyState title="Siswa tidak ditemukan" />

  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center gap-4 p-5">
        {s["foto_url"] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={s["foto_url"]} alt={s["nama"]} className="h-20 w-20 rounded-2xl object-cover" />
        ) : (
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-2xl font-bold text-primary">
            {s["nama"]?.charAt(0)}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold">{s["nama"]}</h2>
          <p className="text-sm text-muted-foreground">NIS {s["nis"] || "-"}</p>
          <div className="mt-1 flex flex-wrap gap-2">
            <Badge variant="secondary">Kelas {s["kelas"]}</Badge>
            {s["email"] && <Badge variant="outline">{s["email"]}</Badge>}
          </div>
        </div>
        {s["no_hp_wali"] && (
          <a
            href={generateWALink(s["no_hp_wali"], `Assalamu'alaikum, terkait ananda ${s["nama"]}`)}
            target="_blank"
            rel="noreferrer"
          >
            <Button variant="outline">
              <MessageCircle className="h-4 w-4 text-green-600" /> Chat Wali
            </Button>
          </a>
        )}
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="mb-4 font-semibold">Peta Nilai per Mapel</h3>
          {radarData.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">Belum ada nilai.</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={radarData} outerRadius={outerRadius}>
                <PolarGrid />
                <PolarAngleAxis dataKey="mapel" fontSize={10} />
                <Radar dataKey="nilai" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.5} />
              </RadarChart>
            </ResponsiveContainer>
          )}
        </Card>

        <Card className="p-5">
          <h3 className="mb-4 font-semibold">Rekap Kehadiran</h3>
          <div className="grid grid-cols-2 gap-3">
            <RekapBox label="Hadir" value={rekap.hadir} color="text-green-600" />
            <RekapBox label="Sakit" value={rekap.sakit} color="text-amber-600" />
            <RekapBox label="Izin" value={rekap.izin} color="text-sky-600" />
            <RekapBox label="Alpa" value={rekap.alpa} color="text-destructive" />
          </div>
        </Card>
      </div>
    </div>
  )
}

function RekapBox({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="rounded-xl border p-4 text-center">
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  )
}
