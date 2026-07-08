"use client"

import { Medal } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { EmptyState } from "@/components/shared/EmptyState"

export interface RankEntry {
  nama: string
  kelas: string
  rata: number
}

const MEDAL = ["text-amber-500", "text-slate-400", "text-orange-600"]

export function RankingTable({ entries, showKelas = false }: { entries: RankEntry[]; showKelas?: boolean }) {
  if (entries.length === 0) return <EmptyState title="Belum ada data ranking" />
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-20">Ranking</TableHead>
          <TableHead>Nama</TableHead>
          {showKelas && <TableHead>Kelas</TableHead>}
          <TableHead className="text-right">Rata-rata</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {entries.map((e, i) => (
          <TableRow key={e.nama + "-" + i}>
            <TableCell>
              <div className="flex items-center gap-1">
                {i < 3 ? <Medal className={"h-4 w-4 " + MEDAL[i]} /> : null}
                <Badge variant={i < 3 ? "default" : "outline"}>#{i + 1}</Badge>
              </div>
            </TableCell>
            <TableCell className="font-medium">{e.nama}</TableCell>
            {showKelas && (
              <TableCell>
                <Badge variant="secondary">Kelas {e.kelas}</Badge>
              </TableCell>
            )}
            <TableCell className="text-right font-semibold">{e.rata || "-"}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
