"use client"

import { useMemo, useState } from "react"
import { toast } from "sonner"
import { Plus } from "lucide-react"
import { useSheet } from "@/hooks/useSheets"
import { useRole } from "@/hooks/useRole"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { KelasSelector } from "@/components/shared/KelasSelector"
import { ExportButton } from "@/components/shared/ExportButton"
import { EmptyState } from "@/components/shared/EmptyState"
import { NilaiForm } from "@/components/nilai/NilaiForm"
import { NilaiTable } from "@/components/nilai/NilaiTable"
import { RaporExport } from "@/components/nilai/RaporExport"
import { mutateSheet } from "@/lib/api"

type Row = Record<string, string>

export default function NilaiPage() {
  const { data: nilai, loading, reload } = useSheet("nilai")
  const { data: siswa } = useSheet("siswa")
  const { canEdit } = useRole()
  const [kelas, setKelas] = useState("")
  const [open, setOpen] = useState(false)

  const siswaMap = useMemo(() => {
    const m: Record<string, string> = {}
    for (const s of siswa) m[s["id"]] = s["nama"] ?? ""
    return m
  }, [siswa])

  const filtered = useMemo(() => (kelas ? nilai.filter((n) => n["kelas"] === kelas) : nilai), [nilai, kelas])

  const handleDelete = async (row: Row) => {
    if (!confirm("Hapus nilai ini?")) return
    try { await mutateSheet("nilai", "delete", { id: row["id"] }); toast.success("Dihapus"); reload() }
    catch (e) { toast.error((e as Error).message) }
  }

  return (
    <div className="space-y-5 print-area">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Nilai</h1>
          <p className="text-sm text-muted-foreground">Rumus rata-rata: Tugas 30% + UTS 30% + UAS 40%</p>
        </div>
        <div className="flex flex-wrap gap-2 no-print">
          <ExportButton data={nilai} filename="nilai.csv" />
          <RaporExport />
          {canEdit && (
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild><Button><Plus className="h-4 w-4" /> Input Nilai</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Input Nilai</DialogTitle></DialogHeader>
                <NilaiForm siswaList={siswa} onSaved={() => { setOpen(false); reload() }} />
              </DialogContent>
            </Dialog>
          )}
        </div>
      </div>
      <div className="no-print"><KelasSelector value={kelas} onChange={setKelas} includeAll /></div>
      {loading ? (
        <p className="text-sm text-muted-foreground">Memuat...</p>
      ) : filtered.length === 0 ? (
        <EmptyState title="Belum ada nilai" />
      ) : (
        <div className="rounded-xl border bg-card">
          <NilaiTable data={filtered} siswaMap={siswaMap} canEdit={canEdit} onDelete={handleDelete} />
        </div>
      )}
    </div>
  )
}
