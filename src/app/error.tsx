"use client"

import { useEffect } from "react"

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-xl font-bold">Terjadi kesalahan</h1>
      <p className="max-w-md text-sm text-muted-foreground">
        Aplikasi mengalami gangguan. Umumnya ini karena koneksi ke Google Sheets atau konfigurasi environment belum lengkap.
      </p>
      {error?.digest ? <p className="text-xs text-muted-foreground">Kode: {error.digest}</p> : null}
      <button onClick={() => reset()} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
        Coba lagi
      </button>
    </div>
  )
}
