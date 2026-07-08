"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { motion } from "framer-motion"
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  School,
  CalendarCheck,
  ClipboardList,
  Trophy,
  Megaphone,
  UserPlus,
  Bell,
  Settings,
  ChevronLeft,
} from "lucide-react"
import { cn } from "@/lib/utils"

const MENU = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/siswa", label: "Siswa", icon: Users },
  { href: "/dashboard/guru", label: "Guru", icon: GraduationCap },
  { href: "/dashboard/kelas", label: "Kelas", icon: School },
  { href: "/dashboard/absensi", label: "Absensi", icon: CalendarCheck },
  { href: "/dashboard/nilai", label: "Nilai", icon: ClipboardList },
  { href: "/dashboard/ranking", label: "Ranking", icon: Trophy },
  { href: "/dashboard/pengumuman", label: "Pengumuman", icon: Megaphone },
  { href: "/dashboard/ppdb", label: "PPDB", icon: UserPlus },
  { href: "/dashboard/notifikasi", label: "Notifikasi", icon: Bell },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
] as const

const sidebarTransition = { type: "spring", stiffness: 260, damping: 30 } as const

export function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)
  const sidebarAnimate = { width: collapsed ? 72 : 248 }

  return (
    <motion.aside
      animate={sidebarAnimate}
      transition={sidebarTransition}
      className="sticky top-0 flex h-screen flex-col border-r bg-card"
    >
      <div className="flex items-center justify-between p-4">
        {!collapsed && <span className="text-lg font-bold text-primary">MI System</span>}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="rounded-md p-1.5 hover:bg-accent"
          aria-label="Toggle sidebar"
        >
          <ChevronLeft className={cn("h-5 w-5 transition-transform", collapsed && "rotate-180")} />
        </button>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-2">
        {MENU.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/")
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active ? "bg-primary text-primary-foreground" : "hover:bg-accent",
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{label}</span>}
            </Link>
          )
        })}
      </nav>
    </motion.aside>
  )
}
