"use client"

import { useMemo, useState } from "react"
import { toast } from "sonner"
import { Save } from "lucide-react"
import { useSheet } from "@/hooks/useSheets"
import { useRole } from "@/hooks/useRole"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { KelasSelector } from "@/components/shared/KelasSelector"
import { EmptyState } from "@/components/shared/EmptyState"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { mutateSheet } from "@/lib/api"
import { genId } from "@/lib/utils"
import { STATUS_ABSENSI } from "@/constants/kelas"

export default function AbsensiPage() {
  const { data: siswa } = useSheet("siswa")
  const { canEdit } = useRole()
  const [kelas, setKelas] = useState("1")
  const [tanggal, setTanggal] = useState(() => new Date().toISOString().slice(0, 10))
  const [status, setStatus] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  const anggota = useMemo(() => siswa.filter((s) => s["kelas"] === kelas), [siswa, kelas])

  const simpan = async () => {
    if (!canEdit) return
    setSaving(true)
    try {
      for (const s of anggota) {
        const st = status[s["id"]] ?? "hadir"
        const id = genId("A")
        await mutateSheet("absensi", "append", { id, data: [id, s["id"], kelas, tanggal, st, "", new Date().toISOString()] })
      }
      toast.success("Absensi tersimpan")
      setStatus({})
    } catch (e) {
      toast.error((e as Error).message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Absensi</h1>
        <p className="text-sm text-muted-foreground">Catat kehadiran siswa per kelas</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <KelasSelector value={kelas} onChange={setKelas} />
        <Input type="date" value={tanggal} onChange={(e) => setTanggal(e.target.value)} className="max-w-[180px]" />
        {canEdit && <Button onClick={simpan} disabled={saving || !anggota.length}><Save className="h-4 w-4" /> {saving ? "Menyimpan..." : "Simpan Absensi"}</Button>}
      </div>
      {anggota.length === 0 ? (
        <EmptyState title="Belum ada siswa di kelas ini" />
      ) : (
        <div className="rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow><TableHead>Nama</TableHead><TableHead>Status</TableHead></TableRow>
            </TableHeader>
            <TableBody>
              {anggota.map((s) => (
                <TableRow key={s["id"]}>
                  <TableCell className="font-medium">{s["nama"]}</TableCell>
                  <TableCell>
                    <select
                      value={status[s["id"]] ?? "hadir"}
                      onChange={(e) => setStatus((st) => ({ ...st, [s["id"]]: e.target.value }))}
                      disabled={!canEdit}
                      className="rounded-lg border bg-card px-3 py-1.5 text-sm"
                    >
                      {STATUS_ABSENSI.map((x) => <option key={x} value={x}>{x.charAt(0).toUpperCase() + x.slice(1)}</option>)}
                    </select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
