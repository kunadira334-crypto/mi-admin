"use client"

import { useMemo, useState } from "react"
import { Plus, MessageCircle, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { useSheet } from "@/hooks/useSheets"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { EmptyState } from "@/components/shared/EmptyState"
import { ExportButton } from "@/components/shared/ExportButton"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { SEMUA_MAPEL } from "@/constants/kelas"
import { mutateSheet } from "@/lib/api"
import { genId, generateWALink } from "@/lib/utils"

export default function GuruPage() {
  const { data, loading, reload } = useSheet("guru")
  const [q, setQ] = useState("")
  const [open, setOpen] = useState(false)

  const filtered = useMemo(
    () => data.filter((g) => !q || (g["nama"] ?? "").toLowerCase().includes(q.toLowerCase())),
    [data, q],
  )

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus guru ini?")) return
    await mutateSheet("guru", "delete", { id })
    toast.success("Guru dihapus")
    reload()
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Guru</h1>
          <p className="text-sm text-muted-foreground">{data.length} guru terdaftar</p>
        </div>
        <div className="flex gap-2">
          <ExportButton data={filtered} filename="guru.csv" />
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> Tambah Guru
          </Button>
        </div>
      </div>

      <Card className="p-4">
        <Input placeholder="Cari nama guru..." value={q} onChange={(e) => setQ(e.target.value)} className="mb-4 max-w-xs" />
        {loading ? (
          <p className="py-8 text-center text-sm text-muted-foreground">Memuat...</p>
        ) : filtered.length === 0 ? (
          <EmptyState title="Belum ada guru" />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>NIP</TableHead>
                <TableHead>Nama</TableHead>
                <TableHead>Mapel</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((g) => (
                <TableRow key={g["id"]}>
                  <TableCell className="font-mono text-xs">{g["nip"] || "-"}</TableCell>
                  <TableCell className="font-medium">{g["nama"]}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {(g["mapel"] ?? "")
                        .split(",")
                        .filter(Boolean)
                        .map((m) => (
                          <Badge key={m} variant="secondary">
                            {m.trim()}
                          </Badge>
                        ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      {g["no_hp"] && (
                        <a href={generateWALink(g["no_hp"], `Assalamu'alaikum Ustadz/Ustadzah ${g["nama"]}`)} target="_blank" rel="noreferrer">
                          <Button size="icon" variant="ghost">
                            <MessageCircle className="h-4 w-4 text-green-600" />
                          </Button>
                        </a>
                      )}
                      <Button size="icon" variant="ghost" onClick={() => handleDelete(g["id"])}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tambah Guru</DialogTitle>
          </DialogHeader>
          <GuruForm
            onSaved={() => {
              setOpen(false)
              reload()
            }}
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

function GuruForm({ onSaved }: { onSaved: () => void }) {
  const [form, setForm] = useState({ nip: "", nama: "", no_hp: "", email: "" })
  const [mapel, setMapel] = useState<string[]>([])
  const [saving, setSaving] = useState(false)

  const toggle = (m: string) =>
    setMapel((cur) => (cur.includes(m) ? cur.filter((x) => x !== m) : [...cur, m]))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.nama.trim()) {
      toast.error("Nama wajib diisi")
      return
    }
    setSaving(true)
    try {
      const id = genId("G")
      await mutateSheet("guru", "append", {
        data: [id, form.nip, form.nama, mapel.join(", "), form.no_hp, form.email, new Date().toISOString()],
      })
      toast.success("Guru disimpan")
      onSaved()
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium">NIP</label>
          <Input value={form.nip} onChange={(e) => setForm((f) => ({ ...f, nip: e.target.value }))} />
        </div>
        <div>
          <label className="text-sm font-medium">No. HP</label>
          <Input value={form.no_hp} onChange={(e) => setForm((f) => ({ ...f, no_hp: e.target.value }))} />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium">Nama</label>
        <Input value={form.nama} onChange={(e) => setForm((f) => ({ ...f, nama: e.target.value }))} />
      </div>
      <div>
        <label className="text-sm font-medium">Email</label>
        <Input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
      </div>
      <div>
        <label className="text-sm font-medium">Mata Pelajaran</label>
        <div className="mt-1 grid grid-cols-2 gap-1">
          {SEMUA_MAPEL.map((m) => (
            <label key={m} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={mapel.includes(m)} onChange={() => toggle(m)} />
              {m}
            </label>
          ))}
        </div>
      </div>
      <div className="flex justify-end pt-2">
        <Button type="submit" disabled={saving}>
          {saving ? "Menyimpan..." : "Simpan"}
        </Button>
      </div>
    </form>
  )
}
