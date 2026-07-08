import { NextRequest, NextResponse } from "next/server"
import { appendRow } from "@/lib/sheets"
import { genId } from "@/lib/utils"

export const dynamic = "force-dynamic"

// Endpoint PUBLIK untuk pendaftaran PPDB (tanpa login). Hanya menambah baris.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { nama_calon, ttl, alamat, nama_wali, no_hp_wali, asal_tk } = body as Record<string, string>
    if (!nama_calon || !no_hp_wali) {
      return NextResponse.json({ error: "Nama calon & no HP wali wajib" }, { status: 400 })
    }
    const id = genId("PPDB")
    await appendRow("ppdb", [
      id,
      nama_calon,
      ttl ?? "",
      alamat ?? "",
      nama_wali ?? "",
      no_hp_wali,
      asal_tk ?? "",
      "pending",
      new Date().toISOString(),
    ])
    return NextResponse.json({ ok: true, id })
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 })
  }
}
