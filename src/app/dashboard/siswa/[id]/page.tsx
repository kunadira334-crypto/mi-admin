"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiswaProfile } from "@/components/siswa/SiswaProfile"

export default function SiswaDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-4">
      <Link href="/dashboard/siswa">
        <Button variant="ghost" size="sm">
          <ArrowLeft className="h-4 w-4" /> Kembali
        </Button>
      </Link>
      <SiswaProfile id={params.id} />
    </div>
  )
}
