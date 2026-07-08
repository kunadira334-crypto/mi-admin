import { readSheet } from "@/lib/sheets"
import { NILAI_KELAS } from "@/constants/kelas"
import { StatCard } from "@/components/dashboard/StatCard"
import { AttendanceChart } from "@/components/dashboard/AttendanceChart"
import { GradeChart } from "@/components/dashboard/GradeChart"
import { StudentPieChart } from "@/components/dashboard/StudentPieChart"
import { InsightCard } from "@/components/dashboard/InsightCard"
import { ActivityLog } from "@/components/dashboard/ActivityLog"
import { MiniCalendar } from "@/components/dashboard/MiniCalendar"

export const dynamic = "force-dynamic"

async function safeRead(sheet: string) {
  try {
    return await readSheet(sheet)
  } catch {
    return [] as Record<string, string>[]
  }
}

export default async function DashboardPage() {
  const [siswa, guru, nilai, absensi, activity, kalender] = await Promise.all([
    safeRead("siswa"),
    safeRead("guru"),
    safeRead("nilai"),
    safeRead("absensi"),
    safeRead("activity_logs"),
    safeRead("kalender_akademik"),
  ])

  // Distribusi siswa per kelas
  const pieData = NILAI_KELAS.map((k) => ({
    name: `Kelas ${k}`,
    value: siswa.filter((s) => s["kelas"] === k).length,
  })).filter((d) => d.value > 0)

  // Rata-rata nilai per kelas
  const gradeData = NILAI_KELAS.map((k) => {
    const rows = nilai.filter((n) => n["kelas"] === k)
    const rata = rows.length
      ? Math.round((rows.reduce((s, n) => s + (Number(n["rata_rata"]) || 0), 0) / rows.length) * 10) / 10
      : 0
    return { kelas: k, rata }
  })

  // Rekap kehadiran per status
  const statuses = ["hadir", "sakit", "izin", "alpa"]
  const attData = statuses.map((st) => ({
    name: st.charAt(0).toUpperCase() + st.slice(1),
    jumlah: absensi.filter((a) => a["status"] === st).length,
  }))

  const totalHadir = absensi.filter((a) => a["status"] === "hadir").length
  const persenHadir = absensi.length ? Math.round((totalHadir / absensi.length) * 100) : 0

  const insights: string[] = []
  if (siswa.length) insights.push(`Total ${siswa.length} siswa terdaftar di 7 kelas.`)
  if (persenHadir) insights.push(`Tingkat kehadiran keseluruhan ${persenHadir}%.`)
  const kelas6 = siswa.filter((s) => s["kelas"] === "6A" || s["kelas"] === "6B").length
  if (kelas6) insights.push(`${kelas6} siswa kelas 6 (6A + 6B) siap mengikuti ranking paralel.`)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Ringkasan administrasi madrasah</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Siswa" value={siswa.length} icon="users" />
        <StatCard label="Total Guru" value={guru.length} icon="graduationCap" accent="bg-sky-100 text-sky-700" />
        <StatCard label="Jumlah Kelas" value={7} icon="school" accent="bg-indigo-100 text-indigo-700" />
        <StatCard label="Kehadiran" value={`${persenHadir}%`} icon="clipboardCheck" accent="bg-amber-100 text-amber-700" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <GradeChart data={gradeData} />
        <AttendanceChart data={attData} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <StudentPieChart data={pieData} />
        <InsightCard title="Insight MI" items={insights} />
        <MiniCalendar events={kalender.map((e) => ({ judul: e["judul"] ?? "", tanggal_mulai: e["tanggal_mulai"] ?? "", warna: e["warna"] }))} />
      </div>

      <ActivityLog
        items={activity
          .slice(-6)
          .reverse()
          .map((a) => ({ aksi: a["aksi"] ?? "", detail: a["detail"] ?? "", created_at: a["created_at"] ?? "" }))}
      />
    </div>
  )
}
