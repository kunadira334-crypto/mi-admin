"use client"

import { useSheet } from "@/hooks/useSheets"
import { Card } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { EmptyState } from "@/components/shared/EmptyState"

export function KelasDetail({ kelasValue }: { kelasValue: string }) {
  const { data: siswa } = useSheet("siswa")
  const anggota = siswa.filter((s) => s["kelas"] === kelasValue)

  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold">Daftar Siswa</h3>
        <span className="text-sm text-muted-foreground">{anggota.length} siswa</span>
      </div>
      {anggota.length === 0 ? (
        <EmptyState title="Belum ada siswa di kelas ini" />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>NIS</TableHead>
              <TableHead>Nama</TableHead>
              <TableHead>No. HP Wali</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {anggota.map((s) => (
              <TableRow key={s["id"]}>
                <TableCell>{s["nis"]}</TableCell>
                <TableCell className="font-medium">{s["nama"]}</TableCell>
                <TableCell>{s["no_hp_wali"]}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Card>
  )
}
