"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"
import { Save } from "lucide-react"
import { useRole } from "@/hooks/useRole"
import { fetchSheet, mutateSheet } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"

const FIELDS: { key: string; label: string }[] = [
  { key: "school_name", label: "Nama Sekolah" },
  { key: "school_npsn", label: "NPSN" },
  { key: "school_address", label: "Alamat" },
  { key: "school_phone", label: "No. Telepon" },
  { key: "kepala_sekolah", label: "Kepala Madrasah" },
  { key: "accreditation", label: "Akreditasi" },
  { key: "logo_url", label: "URL Logo" },
  { key: "hero_text", label: "Teks Sambutan" },
  { key: "footer_text", label: "Teks Footer" },
]

export default function SettingsPage() {
  const { isAdmin } = useRole()
  const [values, setValues] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    fetchSheet("settings")
      .then((rows) => {
        const map: Record<string, string> = {}
        for (const r of rows) if (r["key"]) map[r["key"]] = r["value"] ?? ""
        setValues(map)
      })
      .catch(() => {})
  }, [])

  const set = (k: string, v: string) => setValues((s) => ({ ...s, [k]: v }))

  const simpan = async () => {
    setSaving(true)
    try {
      for (const f of FIELDS) {
        await mutateSheet("settings", "update", { id: f.key, data: [f.key, values[f.key] ?? ""] })
      }
      toast.success("Pengaturan disimpan")
    } catch (e) {
      toast.error((e as Error).message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Pengaturan</h1>
        <p className="text-sm text-muted-foreground">Identitas dan branding madrasah</p>
      </div>
      {!isAdmin ? (
        <Card className="p-6"><p className="text-sm text-muted-foreground">Hanya admin yang dapat mengubah pengaturan.</p></Card>
      ) : (
        <Card className="max-w-2xl space-y-4 p-6">
          {FIELDS.map((f) => (
            <div key={f.key}>
              <label className="text-sm font-medium">{f.label}</label>
              <Input value={values[f.key] ?? ""} onChange={(e) => set(f.key, e.target.value)} className="mt-1" />
            </div>
          ))}
          <Button onClick={simpan} disabled={saving}><Save className="h-4 w-4" /> {saving ? "Menyimpan..." : "Simpan Pengaturan"}</Button>
        </Card>
      )}
    </div>
  )
}
