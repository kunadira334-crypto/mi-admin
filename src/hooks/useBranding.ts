"use client"

import { useEffect, useState } from "react"
import { fetchSheet } from "@/lib/api"

export interface Branding {
  school_name: string
  school_npsn: string
  school_address: string
  school_phone: string
  logo_url: string
  primary_color: string
  footer_text: string
  hero_text: string
  accreditation: string
  kepala_sekolah: string
}

const DEFAULT: Branding = {
  school_name: "Madrasah Ibtidaiyah",
  school_npsn: "",
  school_address: "",
  school_phone: "",
  logo_url: "",
  primary_color: "#16a34a",
  footer_text: "",
  hero_text: "Selamat datang di Sistem Informasi MI",
  accreditation: "",
  kepala_sekolah: "",
}

export function useBranding() {
  const [branding, setBranding] = useState<Branding>(DEFAULT)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSheet("settings")
      .then((rows) => {
        const map: Record<string, string> = {}
        for (const r of rows) if (r["key"]) map[r["key"]] = r["value"] ?? ""
        setBranding({ ...DEFAULT, ...(map as Partial<Branding>) })
      })
      .catch(() => setBranding(DEFAULT))
      .finally(() => setLoading(false))
  }, [])

  return { branding, loading }
}
