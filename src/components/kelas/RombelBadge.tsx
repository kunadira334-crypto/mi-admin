import { Badge } from "@/components/ui/badge"

export function RombelBadge({ rombel }: { rombel: string | null }) {
  if (!rombel) return null
  return <Badge variant="secondary">Rombel {rombel}</Badge>
}
