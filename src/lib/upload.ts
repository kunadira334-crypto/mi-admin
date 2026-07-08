import { uploadFile as uploadToDrive } from "@/lib/drive"

// Abstraksi provider upload. Dipilih lewat env UPLOAD_PROVIDER: "drive" | "blob".
export async function uploadFile(
  file: Buffer,
  fileName: string,
  mimeType: string,
): Promise<string> {
  const provider = process.env.UPLOAD_PROVIDER ?? "drive"
  if (provider === "blob") return uploadToBlob(file, fileName, mimeType)
  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID
  if (!folderId) throw new Error("GOOGLE_DRIVE_FOLDER_ID belum di-set")
  return uploadToDrive(file, fileName, mimeType, folderId)
}

// Vercel Blob: hemat & cocok untuk deploy di Vercel free tier.
async function uploadToBlob(file: Buffer, fileName: string, mimeType: string): Promise<string> {
  const token = process.env.BLOB_READ_WRITE_TOKEN
  if (!token) throw new Error("BLOB_READ_WRITE_TOKEN belum di-set")
  const { put } = await import("@vercel/blob")
  const safeName = `${Date.now()}-${fileName}`
  const blob = await put(safeName, file, { access: "public", contentType: mimeType, token })
  return blob.url
}
