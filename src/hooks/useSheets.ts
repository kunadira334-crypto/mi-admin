"use client"

import { useCallback, useEffect, useState } from "react"
import { fetchSheet } from "@/lib/api"

export function useSheet<T = Record<string, string>>(sheet: string) {
  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const reload = useCallback(async () => {
    setLoading(true)
    try {
      const rows = await fetchSheet(sheet)
      setData(rows as T[])
      setError(null)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }, [sheet])

  useEffect(() => {
    void reload()
  }, [reload])

  return { data, loading, error, reload }
}
