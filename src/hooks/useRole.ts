"use client"

import { useSession } from "next-auth/react"
import type { Role } from "@/constants/kelas"

export function useRole() {
  const { data: session } = useSession()
  const role: Role = session?.user?.role ?? "siswa"
  const isAdmin = role === "super_admin" || role === "admin"
  const isGuru = role === "guru"
  const isStaff = role === "staff_tu"
  const canEdit = isAdmin || isGuru || isStaff
  return { role, isAdmin, isGuru, isStaff, canEdit }
}
