import { Lightbulb } from "lucide-react"
import { Card } from "@/components/ui/card"

interface InsightCardProps {
  title: string
  items: string[]
}

export function InsightCard({ title, items }: InsightCardProps) {
  return (
    <Card className="p-5">
      <div className="mb-3 flex items-center gap-2">
        <Lightbulb className="h-5 w-5 text-amber-500" />
        <h3 className="font-semibold">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.length === 0 && <li className="text-sm text-muted-foreground">Belum ada insight.</li>}
        {items.map((it, i) => (
          <li key={i} className="flex gap-2 text-sm">
            <span className="text-primary">&bull;</span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
