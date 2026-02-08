import { cn } from "@/lib/utils"
import { Leaf, Globe } from "lucide-react"

interface CategoryTagProps {
  category: string
}

export function CategoryTag({ category }: CategoryTagProps) {
  const isBio = category === "BYOLOJI"

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider",
        isBio
          ? "bg-bio/15 text-bio border border-bio/30"
          : "bg-social/15 text-social border border-social/30"
      )}
    >
      {isBio ? (
        <Leaf className="h-3.5 w-3.5" />
      ) : (
        <Globe className="h-3.5 w-3.5" />
      )}
      {category}
    </div>
  )
}
