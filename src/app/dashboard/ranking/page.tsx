"use client"

import { useMemo, useState } from "react"
import { useSheet } from "@/hooks/useSheets"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { KelasSelector } from "@/components/shared/KelasSelector"
import { RankingTable, type RankEntry } from "@/components/ranking/RankingTable"

function buildRanking(siswa: Record<string, string>[], nilai: Record<string, string>[], filterKelas: (k: string) => boolean): RankEntry[] {
  return siswa
    .filter((s) => filterKelas(s["kelas"] ?? ""))
    .map((s) => {
      const rows = nilai.filter((n) => n["siswa_id"] === s["id"])
      const rata = rows.length ? Math.round((rows.reduce((a, n) => a + (Number(n["rata_rata"]) || 0), 0) / rows.length) * 100) / 100 : 0
      return { nama: s["nama"] ?? "", kelas: s["kelas"] ?? "", rata }
    })
    .sort((a, b) => b.rata - a.rata)
}

export default function RankingPage() {
  const { data: siswa } = useSheet("siswa")
  const { data: nilai } = useSheet("nilai")
  const [kelas, setKelas] = useState("1")

  const perKelas = useMemo(() => buildRanking(siswa, nilai, (k) => k === kelas), [siswa, nilai, kelas])
  const paralel6 = useMemo(() => buildRanking(siswa, nilai, (k) => k === "6A" || k === "6B"), [siswa, nilai])

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Ranking</h1>
        <p className="text-sm text-muted-foreground">Peringkat berdasarkan rata-rata nilai</p>
      </div>
      <Tabs defaultValue="kelas">
        <TabsList>
          <TabsTrigger value="kelas">Per Kelas</TabsTrigger>
          <TabsTrigger value="paralel">Paralel Kelas 6</TabsTrigger>
        </TabsList>
        <TabsContent value="kelas">
          <div className="mb-4"><KelasSelector value={kelas} onChange={setKelas} /></div>
          <Card className="p-5"><RankingTable entries={perKelas} /></Card>
        </TabsContent>
        <TabsContent value="paralel">
          <Card className="p-5">
            <p className="mb-4 text-sm text-muted-foreground">Peringkat gabungan Kelas 6A &amp; 6B</p>
            <RankingTable entries={paralel6} showKelas />
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
