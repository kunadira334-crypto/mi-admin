import type {
  Role,
  Mapel,
  StatusAbsensi,
  StatusPPDB,
  TargetPengumuman,
} from "@/constants/kelas"

export interface User {
  id: string
  name: string
  email: string
  role: Role
  avatar: string
  created_at: string
}

export interface Siswa {
  id: string
  nis: string
  nama: string
  kelas: string // "1" | ... | "6A" | "6B"
  alamat: string
  no_hp: string
  no_hp_wali: string
  email: string
  foto_url: string
  created_at: string
}

export interface Guru {
  id: string
  nip: string
  nama: string
  mapel: string // comma-separated Mapel
  no_hp: string
  email: string
  created_at: string
}

export interface Kelas {
  id: string
  nama_kelas: string
  tingkat: string
  rombel: string
  wali_kelas_id: string
  tahun_ajaran: string
  jumlah_siswa: string
}

export interface Absensi {
  id: string
  siswa_id: string
  kelas: string
  tanggal: string
  status: StatusAbsensi
  keterangan: string
}

export interface Nilai {
  id: string
  siswa_id: string
  kelas: string
  mapel: Mapel
  semester: string
  tugas: string
  uts: string
  uas: string
  rata_rata: string
  created_at: string
}

export interface Pengumuman {
  id: string
  judul: string
  isi: string
  target: TargetPengumuman
  created_by: string
  created_at: string
}

export interface ActivityLog {
  id: string
  user_id: string
  aksi: string
  detail: string
  created_at: string
}

export interface KalenderAkademik {
  id: string
  judul: string
  tanggal_mulai: string
  tanggal_selesai: string
  warna: string
  keterangan: string
}

export interface Notification {
  id: string
  user_id: string
  judul: string
  pesan: string
  is_read: string // "true" | "false"
  created_at: string
}

export interface PPDB {
  id: string
  nama_calon: string
  ttl: string
  alamat: string
  nama_wali: string
  no_hp_wali: string
  asal_tk: string
  status: StatusPPDB
  created_at: string
}

export interface RekapKelas {
  id: string
  kelas: string
  total_siswa: string
  rata_nilai: string
  persen_hadir: string
  semester: string
  tahun_ajaran: string
  updated_at: string
}

export interface RankingKelas6 {
  id: string
  siswa_id: string
  nama: string
  kelas: string
  rata_rata_semua_mapel: string
  ranking_kelas: string
  ranking_paralel: string
  semester: string
  tahun_ajaran: string
}
