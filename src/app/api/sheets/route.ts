import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { readSheet, appendRow, updateRow, deleteRow } from "@/lib/sheets"

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  const sheet = req.nextUrl.searchParams.get("sheet")
  if (!sheet) return NextResponse.json({ error: "Parameter sheet wajib" }, { status: 400 })
  try {
    const rows = await readSheet(sheet)
    return NextResponse.json({ rows })
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message, rows: [] }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  try {
    const body = await req.json()
    const { sheet, action, id, data } = body as {
      sheet: string
      action: "append" | "update" | "delete"
      id?: string
      data?: (string | number)[]
    }
    if (!sheet || !action) return NextResponse.json({ error: "sheet & action wajib" }, { status: 400 })

    if (action === "append") {
      await appendRow(sheet, data ?? [])
    } else if (action === "update") {
      if (!id) return NextResponse.json({ error: "id wajib untuk update" }, { status: 400 })
      await updateRow(sheet, id, data ?? [])
    } else if (action === "delete") {
      if (!id) return NextResponse.json({ error: "id wajib untuk delete" }, { status: 400 })
      await deleteRow(sheet, id)
    } else {
      return NextResponse.json({ error: "action tidak dikenal" }, { status: 400 })
    }
    return NextResponse.json({ ok: true })
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 })
  }
}
