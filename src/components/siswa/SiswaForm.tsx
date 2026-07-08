"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { KelasSelector } from "@/components/shared/KelasSelector"
import { mutateSheet, uploadToDrive } from "@/lib/api"
import { genId } from "@/lib/utils"

interface Props {
  initial?: Record<string, string>
  onSaved: () => void
  onCancel?: () => void
}

export function SiswaForm({ initial, onSaved, onCancel }: Props) {
  const [form, setForm] = useState({
    nis: initial?.["nis"] ?? "",
    nama: initial?.["nama"] ?? "",
    kelas: initial?.["kelas"] ?? "1",
    alamat: initial?.["alamat"] ?? "",
    no_hp: initial?.["no_hp"] ?? "",
    no_hp_wali: initial?.["no_hp_wali"] ?? "",
    email: initial?.["email"] ?? "",
    foto_url: initial?.["foto_url"] ?? "",
  })
  const [file, setFile] = useState<File | null>(null)
  const [saving, setSaving] = useState(false)

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.nama.trim()) {
      toast.error("Nama wajib diisi")
      return
    }
    setSaving(true)
    try {
      let foto = form.foto_url
      if (file) foto = await uploadToDrive(file)
      const id = initial?.["id"] ?? genId("S")
      const data = [
        id,
        form.nis,
        form.nama,
        form.kelas,
        form.alamat,
        form.no_hp,
        form.no_hp_wali,
        form.email,
        foto,
        initial?.["created_at"] ?? new Date().toISOString(),
      ]
      await mutateSheet("siswa", initial ? "update" : "append", initial ? { id, data } : { data })
      toast.success("Data siswa disimpan")
      onSaved()
    } catch (err) {
      toast.error((err as Error).message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium">NIS</label>
          <Input value={form.nis} onChange={(e) => set("nis", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium">Kelas</label>
          <KelasSelector value={form.kelas} onChange={(v) => set("kelas", v)} className="w-full" />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium">Nama Lengkap</label>
        <Input value={form.nama} onChange={(e) => set("nama", e.target.value)} />
      </div>
      <div>
        <label className="text-sm font-medium">Alamat</label>
        <Input value={form.alamat} onChange={(e) => set("alamat", e.target.value)} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-sm font-medium">No. HP Siswa</label>
          <Input value={form.no_hp} onChange={(e) => set("no_hp", e.target.value)} />
        </div>
        <div>
          <label className="text-sm font-medium">No. HP Wali</label>
          <Input value={form.no_hp_wali} onChange={(e) => set("no_hp_wali", e.target.value)} />
        </div>
      </div>
      <div>
        <label className="text-sm font-medium">Email</label>
        <Input type="email" value={form.email} onChange={(e) => set("email", e.target.value)} />
      </div>
      <div>
        <label className="text-sm font-medium">Foto (opsional)</label>
        <Input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Batal
          </Button>
        )}
        <Button type="submit" disabled={saving}>
          {saving ? "Menyimpan..." : "Simpan"}
        </Button>
      </div>
    </form>
  )
}
