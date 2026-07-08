import { google } from "googleapis"
import { Readable } from "node:stream"

const SCOPES = ["https://www.googleapis.com/auth/drive"]

function getDriveClient() {
  const email = process.env.GOOGLE_CLIENT_EMAIL
  const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n")
  if (!email || !key) throw new Error("Kredensial Google Drive belum di-set")
  const auth = new google.auth.JWT({ email, key, scopes: SCOPES })
  return google.drive({ version: "v3", auth })
}

/** Upload file ke Google Drive, jadikan publik, kembalikan URL view. Server-only. */
export async function uploadFile(
  file: Buffer,
  fileName: string,
  mimeType: string,
  folderId: string,
): Promise<string> {
  const drive = getDriveClient()
  const res = await drive.files.create({
    requestBody: { name: fileName, parents: [folderId] },
    media: { mimeType, body: Readable.from(file) },
    fields: "id",
  })
  const fileId = res.data.id
  if (!fileId) throw new Error("Gagal upload: file id kosong")
  await makeFilePublic(fileId)
  return `https://drive.google.com/uc?id=${fileId}`
}

/** Hapus file dari Google Drive. */
export async function deleteFile(fileId: string): Promise<void> {
  const drive = getDriveClient()
  await drive.files.delete({ fileId })
}

/** Set permission file jadi publik (anyone reader). */
export async function makeFilePublic(fileId: string): Promise<void> {
  const drive = getDriveClient()
  await drive.permissions.create({ fileId, requestBody: { role: "reader", type: "anyone" } })
}

/** Ambil file id dari URL uc?id=... */
export function fileIdFromUrl(url: string): string | null {
  const m = url.match(/[?&]id=([^&]+)/)
  return m?.[1] ?? null
}
