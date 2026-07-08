"use client"

import Link from "next/link"
import { MessageCircle, Pencil, Trash2, Eye } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { generateWALink } from "@/lib/utils"

interface Props {
  data: Record<string, string>[]
  onEdit: (row: Record<string, string>) => void
  onDelete: (id: string) => void
}

export function SiswaTable({ data, onEdit, onDelete }: Props) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>NIS</TableHead>
          <TableHead>Nama</TableHead>
          <TableHead>Kelas</TableHead>
          <TableHead>No. HP Wali</TableHead>
          <TableHead className="text-right">Aksi</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((s) => (
          <TableRow key={s["id"]}>
            <TableCell className="font-mono text-xs">{s["nis"] || "-"}</TableCell>
            <TableCell className="font-medium">{s["nama"]}</TableCell>
            <TableCell>
              <Badge variant="secondary">Kelas {s["kelas"]}</Badge>
            </TableCell>
            <TableCell className="text-sm">{s["no_hp_wali"] || "-"}</TableCell>
            <TableCell>
              <div className="flex justify-end gap-1">
                {s["no_hp_wali"] && (
                  <a
                    href={generateWALink(s["no_hp_wali"], `Assalamu'alaikum, terkait ananda ${s["nama"]}`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Button size="icon" variant="ghost" title="Chat WA Wali">
                      <MessageCircle className="h-4 w-4 text-green-600" />
                    </Button>
                  </a>
                )}
                <Link href={`/dashboard/siswa/${s["id"]}`}>
                  <Button size="icon" variant="ghost" title="Profil">
                    <Eye className="h-4 w-4" />
                  </Button>
                </Link>
                <Button size="icon" variant="ghost" title="Edit" onClick={() => onEdit(s)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" title="Hapus" onClick={() => onDelete(s["id"])}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
