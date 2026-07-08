export const DAFTAR_KELAS = [
  { id: "K1", nama: "Kelas 1", tingkat: 1, rombel: null },
  { id: "K2", nama: "Kelas 2", tingkat: 2, rombel: null },
  { id: "K3", nama: "Kelas 3", tingkat: 3, rombel: null },
  { id: "K4", nama: "Kelas 4", tingkat: 4, rombel: null },
  { id: "K5", nama: "Kelas 5", tingkat: 5, rombel: null },
  { id: "K6A", nama: "Kelas 6A", tingkat: 6, rombel: "A" },
  { id: "K6B", nama: "Kelas 6B", tingkat: 6, rombel: "B" },
] as const

// Nilai kolom `kelas` yang tersimpan di sheet (bukan nama panjang)
export const NILAI_KELAS = ["1", "2", "3", "4", "5", "6A", "6B"] as const

export const MAPEL_UMUM = [
  "Matematika",
  "Bahasa Indonesia",
  "IPA",
  "IPS",
  "PJOK",
  "SBdP",
  "Bahasa Inggris",
  "Bahasa Daerah",
] as const

export const MAPEL_AGAMA = [
  "Al-Quran Hadits",
  "Akidah Akhlak",
  "Fiqih",
  "SKI",
  "Bahasa Arab",
] as const

export const SEMUA_MAPEL = [...MAPEL_UMUM, ...MAPEL_AGAMA] as const

export const STATUS_ABSENSI = ["hadir", "sakit", "izin", "alpa"] as const
export const STATUS_PPDB = ["pending", "diterima", "ditolak"] as const
export const TARGET_PENGUMUMAN = [
  "semua",
  "kelas_1",
  "kelas_2",
  "kelas_3",
  "kelas_4",
  "kelas_5",
  "kelas_6a",
  "kelas_6b",
  "guru",
] as const

export const ROLES = [
  "super_admin",
  "admin",
  "guru",
  "staff_tu",
  "siswa",
] as const

export type NamaKelas =
  | "Kelas 1"
  | "Kelas 2"
  | "Kelas 3"
  | "Kelas 4"
  | "Kelas 5"
  | "Kelas 6A"
  | "Kelas 6B"
export type IdKelas = "K1" | "K2" | "K3" | "K4" | "K5" | "K6A" | "K6B"
export type NilaiKelas = (typeof NILAI_KELAS)[number]
export type Mapel = (typeof SEMUA_MAPEL)[number]
export type StatusAbsensi = (typeof STATUS_ABSENSI)[number]
export type StatusPPDB = (typeof STATUS_PPDB)[number]
export type TargetPengumuman = (typeof TARGET_PENGUMUMAN)[number]
export type Role = (typeof ROLES)[number]

// Bobot penilaian
export const BOBOT = { tugas: 0.3, uts: 0.3, uas: 0.4 } as const

export function hitungRataRata(tugas: number, uts: number, uas: number): number {
  const nilai = tugas * BOBOT.tugas + uts * BOBOT.uts + uas * BOBOT.uas
  return Math.round(nilai * 100) / 100
}

// Helper: cek apakah kelas termasuk rombel kelas 6
export function isKelas6(kelas: string): boolean {
  return kelas === "6A" || kelas === "6B"
}
