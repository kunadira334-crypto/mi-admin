"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { School, Users } from "lucide-react"
import { Card } from "@/components/ui/card"
import { RombelBadge } from "@/components/kelas/RombelBadge"

const hoverAnim = { y: -4 }

interface KelasCardProps {
  id: string
  nama: string
  rombel: string | null
  jumlahSiswa: number
}

export function KelasCard({ id, nama, rombel, jumlahSiswa }: KelasCardProps) {
  return (
    <motion.div whileHover={hoverAnim}>
      <Link href={"/dashboard/kelas/" + id}>
        <Card className="p-5 transition-shadow hover:shadow-md">
          <div className="flex items-center justify-between">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <School className="h-5 w-5" />
            </div>
            <RombelBadge rombel={rombel} />
          </div>
          <h3 className="mt-3 text-lg font-semibold">{nama}</h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
            <Users className="h-4 w-4" /> {jumlahSiswa} siswa
          </p>
        </Card>
      </Link>
    </motion.div>
  )
}
