# Sistem Administrasi Madrasah Ibtidaiyah (MI)

Aplikasi administrasi sekolah **100% gratis**: Next.js 14 (App Router) + TypeScript + Tailwind + ShadCN + Framer Motion + Recharts + NextAuth (Google) + Google Sheets (database) + Google Drive (storage). Deploy gratis di Vercel.

## Fitur
- Dashboard statistik + grafik
- Data Siswa (CRUD, profil, foto ke Google Drive)
- Data Guru
- 7 Kelas: 1, 2, 3, 4, 5, 6A, 6B (Kelas 6 punya perbandingan paralel 6A vs 6B)
- Absensi per kelas
- Nilai (rumus rata-rata = Tugas 30% + UTS 30% + UAS 40%)
- Ranking per kelas & ranking paralel Kelas 6
- Pengumuman + kirim WhatsApp (wa.me)
- Notifikasi
- PPDB (form publik di /ppdb + panel verifikasi admin)
- Pengaturan / branding sekolah
- 5 role: super_admin, admin, guru, staff, wali

## Cara Menjalankan

1. **Install dependency**
   ```bash
   npm install
   ```
2. **Isi file `.env.local`** (salin dari `.env.local.example`). Wajib termasuk `GOOGLE_CLIENT_ID` dan `GOOGLE_CLIENT_SECRET` dari Google Cloud Console (OAuth), serta `GOOGLE_SHEET_ID`, `GOOGLE_CLIENT_EMAIL`, `GOOGLE_PRIVATE_KEY` (Service Account), `GOOGLE_DRIVE_FOLDER_ID`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`.
3. **Buat Google Spreadsheet** dengan 14 sheet (tab) berikut. Baris pertama tiap sheet = header sesuai tabel di bawah.
4. **Bagikan Spreadsheet & Folder Drive** ke email Service Account (`GOOGLE_CLIENT_EMAIL`) sebagai Editor.
5. **Tambahkan diri Anda sebagai super_admin** di sheet `users`: isi 1 baris berisi id, nama, email Google Anda, role `super_admin`.
6. **Jalankan**
   ```bash
   npm run dev
   ```
   Buka http://localhost:3000

## 14 Sheet & Header

| Sheet | Header (baris 1) |
|---|---|
| users | id, name, email, role, avatar, created_at |
| siswa | id, nis, nama, kelas, alamat, no_hp, no_hp_wali, email, foto_url, created_at |
| guru | id, nip, nama, mapel, no_hp, email, created_at |
| kelas | id, nama, tingkat, rombel, wali_kelas |
| absensi | id, siswa_id, kelas, tanggal, status, keterangan, created_at |
| nilai | id, siswa_id, kelas, mapel, semester, tugas, uts, uas, rata_rata, created_at |
| pengumuman | id, judul, isi, target, created_by, created_at |
| activity_logs | id, user, aksi, detail, created_at |
| kalender_akademik | id, judul, tanggal_mulai, tanggal_selesai, warna |
| notifications | id, user_id, judul, pesan, is_read, created_at |
| ppdb | id, nama_calon, ttl, alamat, nama_wali, no_hp_wali, asal_tk, status, created_at |
| settings | key, value |
| rekap_kelas | id, kelas, total_siswa, rata_nilai, persen_hadir |
| ranking_kelas6 | id, siswa_id, nama, kelas, rata_rata, rank_paralel |

> Catatan: kolom `kelas` pada sheet siswa memakai nilai: `1`,`2`,`3`,`4`,`5`,`6A`,`6B`.

## Deploy ke Vercel (gratis)
1. Push project ke GitHub.
2. Import repo di vercel.com.
3. Tambahkan semua variabel dari `.env.local` di Project Settings > Environment Variables.
4. Set `NEXTAUTH_URL` ke domain produksi (mis. `https://namaapp.vercel.app`).
5. Di Google Cloud Console, tambahkan Authorized redirect URI: `https://<domain-anda>/api/auth/callback/google`.
6. Deploy.
