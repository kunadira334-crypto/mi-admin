"use client"

import { toast } from "sonner"
import { Check, X, Send } from "lucide-react"
import { useSheet } from "@/hooks/useSheets"
import { useRole } from "@/hooks/useRole"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ExportButton } from "@/components/shared/ExportButton"
import { EmptyState } from "@/components/shared/EmptyState"
import { mutateSheet } from "@/lib/api"
import { formatTanggal, generateWALink, templateDiterima, templateDitolak } from "@/lib/utils"

type Row = Record<string, string>

export default function PPDBAdminPage() {
  const { data, loading, reload } = useSheet("ppdb")
  const { canEdit } = useRole()

  const setStatus = async (row: Row, status: string) => {
    try {
      await mutateSheet("ppdb", "update", {
        id: row["id"],
        data: [row["id"], row["nama_calon"], row["ttl"], row["alamat"], row["nama_wali"], row["no_hp_wali"], row["asal_tk"], status, row["created_at"]],
      })
      toast.success("Status diperbarui")
      reload()
    } catch (e) {
      toast.error((e as Error).message)
    }
  }

  const badge = (s: string) => (s === "diterima" ? "success" : s === "ditolak" ? "destructive" : "warning") as const

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">PPDB</h1>
          <p className="text-sm text-muted-foreground">Pendaftaran Peserta Didik Baru - {data.length} pendaftar</p>
        </div>
        <ExportButton data={data} filename="ppdb.csv" />
      </div>
      {loading ? (
        <p className="text-sm text-muted-foreground">Memuat...</p>
      ) : data.length === 0 ? (
        <EmptyState title="Belum ada pendaftar" description="Pendaftar dari halaman publik /ppdb akan muncul di sini." />
      ) : (
        <div className="rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Calon</TableHead><TableHead>Wali</TableHead><TableHead>Asal TK</TableHead>
                <TableHead>Tanggal</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.slice().reverse().map((p) => (
                <TableRow key={p["id"]}>
                  <TableCell className="font-medium">{p["nama_calon"]}</TableCell>
                  <TableCell>{p["nama_wali"]}</TableCell>
                  <TableCell>{p["asal_tk"]}</TableCell>
                  <TableCell>{formatTanggal(p["created_at"] ?? "")}</TableCell>
                  <TableCell><Badge variant={badge(p["status"] ?? "pending")}>{p["status"] ?? "pending"}</Badge></TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-1">
                      <a href={generateWALink(p["no_hp_wali"] ?? "", p["status"] === "ditolak" ? templateDitolak(p["nama_calon"] ?? "") : templateDiterima(p["nama_calon"] ?? ""))} target="_blank" rel="noopener noreferrer">
                        <Button variant="ghost" size="icon"><Send className="h-4 w-4" /></Button>
                      </a>
                      {canEdit && (
                        <>
                          <Button variant="ghost" size="icon" onClick={() => setStatus(p, "diterima")}><Check className="h-4 w-4 text-green-600" /></Button>
                          <Button variant="ghost" size="icon" onClick={() => setStatus(p, "ditolak")}><X className="h-4 w-4 text-destructive" /></Button>
                        </>
                      )}
                    </div>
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
