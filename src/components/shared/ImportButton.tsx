"use client"

import { useRef } from "react"
import { Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { parseCSV } from "@/lib/csv"

interface ImportButtonProps {
  onImport: (rows: Record<string, string>[]) => void
  label?: string
}

/** Tombol import CSV: baca file, parse, kirim ke onImport. */
export function ImportButton({ onImport, label = "Import CSV" }: ImportButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const text = await file.text()
    onImport(parseCSV(text))
    if (inputRef.current) inputRef.current.value = ""
  }

  return (
    <>
      <input ref={inputRef} type="file" accept=".csv" className="hidden" onChange={handleFile} />
      <Button variant="outline" size="sm" onClick={() => inputRef.current?.click()}>
        <Upload className="h-4 w-4" />
        {label}
      </Button>
    </>
  )
}
