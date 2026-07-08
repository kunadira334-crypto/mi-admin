import { google, sheets_v4 } from "googleapis"
import { hitungRataRata } from "@/constants/kelas"

const SCOPES = [
  "https://www.googleapis.com/auth/spreadsheets",
  "https://www.googleapis.com/auth/drive",
]

let cachedClient: sheets_v4.Sheets | null = null

/** Inisialisasi Google Sheets client (Service Account / JWT). Server-only. */
export function getSheetClient(): sheets_v4.Sheets {
  if (cachedClient) return cachedClient
  const email = process.env.GOOGLE_CLIENT_EMAIL
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n")
  if (!email || !key) throw new Error("GOOGLE_CLIENT_EMAIL / GOOGLE_PRIVATE_KEY belum di-set")
  const auth = new google.auth.JWT({ email, key, scopes: SCOPES })
  cachedClient = google.sheets({ version: "v4", auth })
  return cachedClient
}

function sheetId(): string {
  const id = process.env.GOOGLE_SHEET_ID
  if (!id) throw new Error("GOOGLE_SHEET_ID belum di-set")
  return id
}

type Row = Record<string, string>

/** Baca semua data dari sheet tertentu, dipetakan ke objek berdasarkan header (baris 1). */
export async function readSheet(sheetName: string): Promise<Row[]> {
  const client = getSheetClient()
  const res = await client.spreadsheets.values.get({
    spreadsheetId: sheetId(),
    range: `${sheetName}!A1:ZZ`,
  })
  const values = res.data.values ?? []
  if (values.length < 2) return []
  const header = (values[0] ?? []).map(String)
  return values.slice(1).map((rowArr) => {
    const row: Row = {}
    header.forEach((col, i) => {
      row[col] = rowArr[i] != null ? String(rowArr[i]) : ""
    })
    return row
  })
}

/** Cari nomor baris (1-based di sheet, termasuk header) berdasarkan kolom id (kolom A). */
async function findRowNumber(sheetName: string, id: string): Promise<number> {
  const client = getSheetClient()
  const res = await client.spreadsheets.values.get({
    spreadsheetId: sheetId(),
    range: `${sheetName}!A1:A`,
  })
  const ids = (res.data.values ?? []).map((r) => String(r[0] ?? ""))
  const idx = ids.findIndex((v, i) => i > 0 && v === id)
  return idx === -1 ? -1 : idx + 1
}

/** Tambah baris baru (data harus urut sesuai header). */
export async function appendRow(sheetName: string, data: (string | number)[]): Promise<void> {
  const client = getSheetClient()
  await client.spreadsheets.values.append({
    spreadsheetId: sheetId(),
    range: `${sheetName}!A1`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [data.map(String)] },
  })
}

/** Update baris berdasarkan id (upsert: bila tidak ada, tambah baru). */
export async function updateRow(sheetName: string, id: string, data: (string | number)[]): Promise<void> {
  const rowNumber = await findRowNumber(sheetName, id)
  if (rowNumber === -1) {
    await appendRow(sheetName, data)
    return
  }
  const client = getSheetClient()
  await client.spreadsheets.values.update({
    spreadsheetId: sheetId(),
    range: `${sheetName}!A${rowNumber}`,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [data.map(String)] },
  })
}

/** Hapus isi baris berdasarkan id (clear; sederhana & aman untuk free tier). */
export async function deleteRow(sheetName: string, id: string): Promise<void> {
  const rowNumber = await findRowNumber(sheetName, id)
  if (rowNumber === -1) return
  const client = getSheetClient()
  await client.spreadsheets.values.clear({
    spreadsheetId: sheetId(),
    range: `${sheetName}!A${rowNumber}:ZZ${rowNumber}`,
  })
}

/** Cari 1 baris berdasarkan kondisi key = value. */
export async function findRow(sheetName: string, key: string, value: string): Promise<Row | null> {
  const rows = await readSheet(sheetName)
  return rows.find((r) => r[key] === value) ?? null
}

/** Filter baris berdasarkan kolom kelas. */
export async function filterByKelas(sheetName: string, kelas: string): Promise<Row[]> {
  const rows = await readSheet(sheetName)
  return rows.filter((r) => r["kelas"] === kelas)
}

/** Baca settings sebagai map key -> value. */
export async function getSettings(): Promise<Record<string, string>> {
  const rows = await readSheet("settings")
  const out: Record<string, string> = {}
  for (const r of rows) if (r["key"]) out[r["key"]] = r["value"] ?? ""
  return out
}

/** Update satu setting (upsert). */
export async function updateSettings(key: string, value: string): Promise<void> {
  await updateRow("settings", key, [key, value])
}

export type RankingEntry = {
  siswa_id: string
  nama: string
  kelas: string
  rata_rata: number
  ranking: number
}

/** Hitung ranking siswa dalam satu kelas untuk semester tertentu. */
export async function hitungRanking(kelas: string, semester: string): Promise<RankingEntry[]> {
  const [nilai, siswa] = await Promise.all([readSheet("nilai"), readSheet("siswa")])
  const namaById = new Map(siswa.map((s) => [s["id"], s["nama"]]))
  const perSiswa = new Map<string, number[]>()
  for (const n of nilai) {
    if (n["kelas"] !== kelas || n["semester"] !== semester) continue
    const arr = perSiswa.get(n["siswa_id"]) ?? []
    arr.push(Number(n["rata_rata"]) || 0)
    perSiswa.set(n["siswa_id"], arr)
  }
  const list: RankingEntry[] = [...perSiswa.entries()].map(([siswa_id, arr]) => ({
    siswa_id,
    nama: namaById.get(siswa_id) ?? "-",
    kelas,
    rata_rata: arr.length ? Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 100) / 100 : 0,
    ranking: 0,
  }))
  list.sort((a, b) => b.rata_rata - a.rata_rata)
  return list.map((e, i) => ({ ...e, ranking: i + 1 }))
}

/** Hitung ranking paralel gabungan 6A + 6B. */
export async function hitungRankingParalel(
  semester: string,
): Promise<Array<RankingEntry & { ranking_kelas: number; ranking_paralel: number }>> {
  const [r6a, r6b] = await Promise.all([
    hitungRanking("6A", semester),
    hitungRanking("6B", semester),
  ])
  const withKelas = [
    ...r6a.map((e) => ({ ...e, ranking_kelas: e.ranking })),
    ...r6b.map((e) => ({ ...e, ranking_kelas: e.ranking })),
  ]
  withKelas.sort((a, b) => b.rata_rata - a.rata_rata)
  return withKelas.map((e, i) => ({ ...e, ranking_paralel: i + 1 }))
}

export { hitungRataRata }
