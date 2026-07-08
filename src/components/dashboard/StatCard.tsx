"use client"

import { motion } from "framer-motion"
import { Users, GraduationCap, School, ClipboardCheck, type LucideIcon } from "lucide-react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

// Peta ikon: server component cukup mengoper NAMA ikon (string), bukan komponennya.
const ICONS: Record<string, LucideIcon> = {
  users: Users,
  graduationCap: GraduationCap,
  school: School,
  clipboardCheck: ClipboardCheck,
}

export type StatIcon = keyof typeof ICONS

interface StatCardProps {
  label: string
  value: string | number
  icon: StatIcon
  hint?: string
  accent?: string
}

const cardMotion = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
}

export function StatCard({ label, value, icon, hint, accent = "bg-primary/10 text-primary" }: StatCardProps) {
  const Icon = ICONS[icon] ?? Users
  return (
    <motion.div initial={cardMotion.initial} animate={cardMotion.animate}>
      <Card className="flex items-center gap-4 p-5">
        <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl", accent)}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
          {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
        </div>
      </Card>
    </motion.div>
  )
}
