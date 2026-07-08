import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { hitungRataRata } from "@/constants/kelas"

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/** Generate ID unik sederhana (tanpa dependency eksternal). */
export function genId(prefix = ""): string {
  return `${prefix}${Date.now()}${Math.floor(Math.random() * 1000)}`
}

/** Format tanggal ID (id-ID). */
export function formatTanggal(iso: string): string {
  if (!iso) return "-"
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })
}

/** WhatsApp click-to-chat link generator (normalisasi 08xx -> 62xx). */
export function generateWALink(phone: string, message: string): string {
  const cleanPhone = (phone || "").replace(/\D/g, "")
  const formattedPhone = cleanPhone.startsWith("0") ? "62" + cleanPhone.slice(1) : cleanPhone
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${formattedPhone}?text=${encodedMessage}`
}

/** Template pesan pengumuman. */
export function templatePengumuman(judul: string, isi: string): string {
  return `Assalamu'alaikum Wr. Wb.\n\n*${judul}*\n\n${isi}\n\nJazakumullah khairan.\nWassalamu'alaikum Wr. Wb.`
}

/** Template PPDB diterima. */
export function templateDiterima(namaCalon: string): string {
  return `Assalamu'alaikum Wr. Wb.\n\nAlhamdulillah, kami sampaikan bahwa ananda *${namaCalon}* dinyatakan DITERIMA sebagai siswa baru.\n\nSilakan hubungi sekolah untuk informasi selanjutnya.\n\nJazakumullah khairan.\nWassalamu'alaikum Wr. Wb.`
}

/** Template PPDB ditolak. */
export function templateDitolak(namaCalon: string): string {
  return `Assalamu'alaikum Wr. Wb.\n\nMohon maaf, ananda *${namaCalon}* belum dapat kami terima pada periode pendaftaran ini.\n\nTerima kasih atas kepercayaan Anda.\nWassalamu'alaikum Wr. Wb.`
}

/** Konversi File (dari FormData) ke Buffer di server. */
export async function fileToBuffer(file: File): Promise<Buffer> {
  const bytes = await file.arrayBuffer()
  return Buffer.from(bytes)
}

export { hitungRataRata }
