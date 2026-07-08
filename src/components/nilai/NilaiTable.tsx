"use client"

import { Trash2 } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

type Row = Record<string, string>

export function NilaiTable({
  data,
  siswaMap,
  canEdit,
  onDelete,
}: {
  data: Row[]
  siswaMap: Record<string, string>
  canEdit: boolean
  onDelete: (row: Row) => void
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Siswa</TableHead>
          <TableHead>Mapel</TableHead>
          <TableHead>Semester</TableHead>
          <TableHead className="text-center">Tugas</TableHead>
          <TableHead className="text-center">UTS</TableHead>
          <TableHead className="text-center">UAS</TableHead>
          <TableHead className="text-center">Rata</TableHead>
          {canEdit && <TableHead />}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((n) => (
          <TableRow key={n["id"]}>
            <TableCell className="font-medium">{siswaMap[n["siswa_id"]] ?? n["siswa_id"]}</TableCell>
            <TableCell>{n["mapel"]}</TableCell>
            <TableCell>{n["semester"]}</TableCell>
            <TableCell className="text-center">{n["tugas"]}</TableCell>
            <TableCell className="text-center">{n["uts"]}</TableCell>
            <TableCell className="text-center">{n["uas"]}</TableCell>
            <TableCell className="text-center"><Badge>{n["rata_rata"]}</Badge></TableCell>
            {canEdit && (
              <TableCell>
                <Button variant="ghost" size="icon" onClick={() => onDelete(n)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
