"use client"

// Klien untuk memanggil API internal (route handlers). Dipakai di komponen client.

type Row = Record<string, string>

/** Ambil semua baris dari sebuah sheet. */
export async function fetchSheet(sheet: string): Promise<Row[]> {
  const res = await fetch(`/api/sheets?sheet=${encodeURIComponent(sheet)}`, { cache: "no-store" })
  if (!res.ok) throw new Error("Gagal memuat data")
  const json = await res.json()
  return (json.rows ?? []) as Row[]
}

export type MutatePayload = { id?: string; data?: (string | number)[] }

/** Tambah / ubah / hapus baris pada sebuah sheet. */
export async function mutateSheet(
  sheet: string,
  action: "append" | "update" | "delete",
  payload: MutatePayload = {},
): Promise<void> {
  const res = await fetch("/api/sheets", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sheet, action, ...payload }),
  })
  if (!res.ok) throw new Error("Gagal menyimpan data")
}

/** Upload file ke storage (Drive/Blob), kembalikan URL publik. */
export async function uploadToDrive(file: File): Promise<string> {
  const form = new FormData()
  form.append("file", file)
  const res = await fetch("/api/drive", { method: "POST", body: form })
  if (!res.ok) throw new Error("Gagal upload file")
  const json = await res.json()
  return json.url as string
}
