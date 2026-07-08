"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Plus, Send, Trash2 } from "lucide-react"
import { useSession } from "next-auth/react"
import { useSheet } from "@/hooks/useSheets"
import { useRole } from "@/hooks/useRole"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { EmptyState } from "@/components/shared/EmptyState"
import { mutateSheet } from "@/lib/api"
import { genId, formatTanggal, generateWALink, templatePengumuman } from "@/lib/utils"

export default function PengumumanPage() {
  const { data, loading, reload } = useSheet("pengumuman")
  const { canEdit } = useRole()
  const { data: session } = useSession()
  const [open, setOpen] = useState(false)
  const [judul, setJudul] = useState("")
  const [isi, setIsi] = useState("")

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const id = genId("PG")
      await mutateSheet("pengumuman", "append", { id, data: [id, judul, isi, "semua", session?.user?.name ?? "Admin", new Date().toISOString()] })
      toast.success("Pengumuman dipublikasikan")
      setJudul(""); setIsi(""); setOpen(false); reload()
    } catch (err) { toast.error((err as Error).message) }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Hapus pengumuman?")) return
    try { await mutateSheet("pengumuman", "delete", { id }); toast.success("Dihapus"); reload() }
    catch (err) { toast.error((err as Error).message) }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Pengumuman</h1>
          <p className="text-sm text-muted-foreground">Informasi untuk warga madrasah</p>
        </div>
        {canEdit && (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild><Button><Plus className="h-4 w-4" /> Buat</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Buat Pengumuman</DialogTitle></DialogHeader>
              <form onSubmit={submit} className="space-y-3">
                <Input placeholder="Judul" value={judul} onChange={(e) => setJudul(e.target.value)} required />
                <textarea placeholder="Isi pengumuman" value={isi} onChange={(e) => setIsi(e.target.value)} required rows={5} className="w-full rounded-lg border bg-card px-3 py-2 text-sm" />
                <Button type="submit" className="w-full">Publikasikan</Button>
              </form>
            </DialogContent>
          </Dialog>
        )}
      </div>
      {loading ? (
        <p className="text-sm text-muted-foreground">Memuat...</p>
      ) : data.length === 0 ? (
        <EmptyState title="Belum ada pengumuman" />
      ) : (
        <div className="space-y-3">
          {data.slice().reverse().map((p) => (
            <Card key={p["id"]} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{p["judul"]}</h3>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground">{p["isi"]}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{p["created_by"]} - {formatTanggal(p["created_at"] ?? "")}</p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <a href={generateWALink("", templatePengumuman(p["judul"] ?? "", p["isi"] ?? ""))} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="icon"><Send className="h-4 w-4" /></Button>
                  </a>
                  {canEdit && <Button variant="ghost" size="icon" onClick={() => handleDelete(p["id"])}><Trash2 className="h-4 w-4 text-destructive" /></Button>}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
