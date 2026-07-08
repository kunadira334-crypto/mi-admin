"use client"

import { useMemo, useState } from "react"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { useSheet } from "@/hooks/useSheets"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { KelasSelector } from "@/components/shared/KelasSelector"
import { ExportButton } from "@/components/shared/ExportButton"
import { ImportButton } from "@/components/shared/ImportButton"
import { EmptyState } from "@/components/shared/EmptyState"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { SiswaTable } from "@/components/siswa/SiswaTable"
import { SiswaForm } from "@/components/siswa/SiswaForm"
import { mutateSheet } from "@/lib/api"
import { genId } from "@/lib/utils"

export default function SiswaPage() {
  const { data, loading, reload } = useSheet("siswa")
  const [q, setQ] = useState("")
  const [kelas, setKelas] = useState("")
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Record<string, string> | undefined>(undefined)

  const filtered = useMemo(
    () =>
      data.filter((s) => {
        const okQ = !q || (s["nama"] ?? "").toLowerCase().includes(q.toLowerCase())
        const okKelas = !kelas || s["kelas"] === kelas
        return okQ && okKelas
      }),
    [data, q, kelas],
  )

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus siswa ini?")) return
    try {
      await mutateSheet("siswa", "delete", { id })
      toast.success("Siswa dihapus")
      reload()
    } catch (e) {
      toast.error((e as Error).message)
    }
  }

  const handleImport = async (rows: Record<string, string>[]) => {
    try {
      for (const r of rows) {
        const id = r["id"] || genId("S")
        await mutateSheet("siswa", "append", {
          data: [
            id,
            r["nis"] ?? "",
            r["nama"] ?? "",
            r["kelas"] ?? "",
            r["alamat"] ?? "",
            r["no_hp"] ?? "",
            r["no_hp_wali"] ?? "",
            r["email"] ?? "",
            r["foto_url"] ?? "",
            new Date().toISOString(),
          ],
        })
      }
      toast.success(`${rows.length} siswa diimport`)
      reload()
    } catch (e) {
      toast.error((e as Error).message)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Siswa</h1>
          <p className="text-sm text-muted-foreground">{data.length} siswa terdaftar</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ImportButton onImport={handleImport} />
          <ExportButton data={filtered} filename="siswa.csv" />
          <Button
            onClick={() => {
              setEditing(undefined)
              setOpen(true)
            }}
          >
            <Plus className="h-4 w-4" />
            Tambah Siswa
          </Button>
        </div>
      </div>

      <Card className="p-4">
        <div className="mb-4 flex flex-wrap gap-2">
          <Input placeholder="Cari nama siswa..." value={q} onChange={(e) => setQ(e.target.value)} className="max-w-xs" />
          <KelasSelector value={kelas} onChange={setKelas} includeAll />
        </div>
        {loading ? (
          <p className="py-8 text-center text-sm text-muted-foreground">Memuat...</p>
        ) : filtered.length === 0 ? (
          <EmptyState title="Belum ada siswa" description="Tambahkan siswa atau import dari CSV." />
        ) : (
          <SiswaTable
            data={filtered}
            onEdit={(row) => {
              setEditing(row)
              setOpen(true)
            }}
            onDelete={handleDelete}
          />
        )}
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Siswa" : "Tambah Siswa"}</DialogTitle>
          </DialogHeader>
          <SiswaForm
            initial={editing}
            onSaved={() => {
              setOpen(false)
              reload()
            }}
            onCancel={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}
