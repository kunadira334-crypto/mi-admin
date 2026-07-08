type Row = Record<string, string>

/** Ubah array objek menjadi teks CSV. */
export function toCSV(rows: Row[]): string {
  if (!rows.length) return ""
  const headers = Object.keys(rows[0] ?? {})
  const escape = (v: string) => `"${String(v ?? "").replace(/"/g, '""')}"`
  const lines = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => escape(r[h] ?? "")).join(",")),
  ]
  return lines.join("\n")
}

/** Parse teks CSV sederhana menjadi array objek (mendukung koma & tanda kutip). */
export function parseCSV(text: string): Row[] {
  const rows: string[][] = []
  let field = ""
  let row: string[] = []
  let inQuotes = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"'
          i++
        } else {
          inQuotes = false
        }
      } else {
        field += c
      }
    } else if (c === '"') {
      inQuotes = true
    } else if (c === ",") {
      row.push(field)
      field = ""
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++
      row.push(field)
      rows.push(row)
      field = ""
      row = []
    } else {
      field += c
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field)
    rows.push(row)
  }
  const nonEmpty = rows.filter((r) => r.some((v) => v.trim() !== ""))
  if (nonEmpty.length < 1) return []
  const headers = (nonEmpty[0] ?? []).map((h) => h.trim())
  return nonEmpty.slice(1).map((r) => {
    const obj: Row = {}
    headers.forEach((h, idx) => {
      obj[h] = r[idx] ?? ""
    })
    return obj
  })
}
