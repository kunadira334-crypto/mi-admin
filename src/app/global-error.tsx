"use client"

const bodyStyle = { fontFamily: "sans-serif", padding: "40px", textAlign: "center" as const, lineHeight: 1.6 }

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="id">
      <body style={bodyStyle}>
        <h1>Terjadi kesalahan pada aplikasi</h1>
        <p>Silakan muat ulang halaman. Bila berlanjut, periksa konfigurasi environment dan koneksi Google Sheets.</p>
        {error?.digest ? <p>Kode: {error.digest}</p> : null}
        <button onClick={() => reset()}>Coba lagi</button>
      </body>
    </html>
  )
}
