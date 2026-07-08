"use client"

import { Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toCSV } from "@/lib/csv"

interface ExportButtonProps {
  data: Record<string, string>[]
  filename?: string
  label?: string
}

/** Tombol export data ke file CSV (diunduh di browser). */
export function ExportButton({ data, filename = "data.csv", label = "Export CSV" }: ExportButtonProps) {
  const handleExport = () => {
    const csv = toCSV(data)
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Button variant="outline" size="sm" onClick={handleExport} disabled={!data.length}>
      <Download className="h-4 w-4" />
      {label}
    </Button>
  )
}
