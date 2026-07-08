"use client"

import { useState } from "react"
import { NILAI_KELAS } from "@/constants/kelas"

export function useKelas(initial = "") {
  const [kelas, setKelas] = useState(initial)
  return { kelas, setKelas, daftarKelas: NILAI_KELAS }
}
