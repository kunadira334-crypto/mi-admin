"use client"

import { useMemo, useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { mutateSheet } from "@/lib/api"
import { genId, hitungRataRata } from "@/lib/utils"
import { SEMUA_MAPEL } from "@/constants/kelas"

type Row = Record<string, string>

export function NilaiForm({ siswaList, onSaved }: { siswaList: Row[]; onSaved: () => void }) {
  const [siswaId, setSiswaId] = useState("")
  const [mapel, setMapel] = useState<string>(SEMUA_MAPEL[0])
  const [semester, setSemester] = useState("Ganjil")
  const [tugas, setTugas] = useState("")
  const [uts, setUts] = useState("")
  const [uas, setUas] = useState("")
  const [saving, setSaving] = useState(false)

  const rata = useMemo(
    () => hitungRataRata(Number(tugas) || 0, Number(uts) || 0, Number(uas) || 0),
    [tugas, uts, uas],
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const siswa = siswaList.find((s) => s["id"] === siswaId)
    if (!siswa) { toast.error("Pilih siswa terlebih dahulu"); return }
    setSaving(true)
    try {
      const id = genId("N")
      const data = [id, siswaId, siswa["kelas"], mapel, semester, tugas || "0", uts || "0", uas || "0", String(rata), new Date().toISOString()]
      await mutateSheet("nilai", "append", { id, data })
      toast.success("Nilai berhasil disimpan")
      setTugas(""); setUts(""); setUas("")
      onSaved()
    } catch (err) {
      toast.error((err as Error).message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <select value={siswaId} onChange={(e) => setSiswaId(e.target.value)} className="w-full rounded-lg border bg-card px-3 py-2 text-sm" required>
        <option value="">-- Pilih Siswa --</option>
        {siswaList.map((s) => (
          <option key={s["id"]} value={s["id"]}>{s["nama"]} (Kelas {s["kelas"]})</option>
        ))}
      </select>
      <select value={mapel} onChange={(e) => setMapel(e.target.value)} className="w-full rounded-lg border bg-card px-3 py-2 text-sm">
        {SEMUA_MAPEL.map((m) => <option key={m} value={m}>{m}</option>)}
      </select>
      <select value={semester} onChange={(e) => setSemester(e.target.value)} className="w-full rounded-lg border bg-card px-3 py-2 text-sm">
        <option value="Ganjil">Ganjil</option>
        <option value="Genap">Genap</option>
      </select>
      <div className="grid grid-cols-3 gap-2">
        <Input type="number" placeholder="Tugas" value={tugas} onChange={(e) => setTugas(e.target.value)} min="0" max="100" />
        <Input type="number" placeholder="UTS" value={uts} onChange={(e) => setUts(e.target.value)} min="0" max="100" />
        <Input type="number" placeholder="UAS" value={uas} onChange={(e) => setUas(e.target.value)} min="0" max="100" />
      </div>
      <p className="text-sm text-muted-foreground">Rata-rata (30/30/40): <span className="font-semibold text-foreground">{rata}</span></p>
      <Button type="submit" disabled={saving} className="w-full">{saving ? "Menyimpan..." : "Simpan Nilai"}</Button>
    </form>
  )
}
