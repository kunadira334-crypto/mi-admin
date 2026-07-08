"use client"

import { useState } from "react"
import { toast } from "sonner"
import { GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

export default function PPDBPublicPage() {
  const [form, setForm] = useState({ nama_calon: "", ttl: "", alamat: "", nama_wali: "", no_hp_wali: "", asal_tk: "" })
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch("/api/ppdb", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error("Gagal mengirim pendaftaran")
      setDone(true)
      toast.success("Pendaftaran berhasil dikirim")
    } catch (err) {
      toast.error((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/10 to-background p-4">
      <Card className="w-full max-w-lg p-8">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <GraduationCap className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Pendaftaran Siswa Baru</h1>
            <p className="text-sm text-muted-foreground">Madrasah Ibtidaiyah</p>
          </div>
        </div>
        {done ? (
          <div className="rounded-lg bg-primary/10 p-6 text-center">
            <p className="font-semibold text-primary">Terima kasih!</p>
            <p className="mt-1 text-sm text-muted-foreground">Pendaftaran Anda telah kami terima. Pihak sekolah akan menghubungi Anda.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <Input placeholder="Nama Calon Siswa" value={form.nama_calon} onChange={(e) => set("nama_calon", e.target.value)} required />
            <Input placeholder="Tempat, Tanggal Lahir" value={form.ttl} onChange={(e) => set("ttl", e.target.value)} />
            <Input placeholder="Alamat" value={form.alamat} onChange={(e) => set("alamat", e.target.value)} />
            <Input placeholder="Nama Wali" value={form.nama_wali} onChange={(e) => set("nama_wali", e.target.value)} required />
            <Input placeholder="No. HP Wali" value={form.no_hp_wali} onChange={(e) => set("no_hp_wali", e.target.value)} required />
            <Input placeholder="Asal TK/RA" value={form.asal_tk} onChange={(e) => set("asal_tk", e.target.value)} />
            <Button type="submit" className="w-full" disabled={loading}>{loading ? "Mengirim..." : "Kirim Pendaftaran"}</Button>
          </form>
        )}
      </Card>
    </div>
  )
}
