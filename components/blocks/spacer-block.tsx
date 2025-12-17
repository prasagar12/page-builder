"use client"
import type { Block } from "@/lib/types"
import { cn } from "@/lib/utils"

interface SpacerBlockProps {
  block: Block
  isSelected: boolean
  onClick: () => void
}

export function SpacerBlock({ block, isSelected, onClick }: SpacerBlockProps) {
  const height = block.style?.height || "40px"

  return (
    <div
      onClick={onClick}
      className={cn(
        "relative cursor-pointer transition-all bg-secondary/20",
        isSelected && "ring-2 ring-primary ring-offset-2 rounded bg-secondary/40",
      )}
      style={{ height }}
    >
      {isSelected && (
        <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
          Spacer ({height})
        </div>
      )}
    </div>
  )
}
