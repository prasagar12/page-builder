"use client"
import type { Block } from "@/lib/types"
import type React from "react"

import { cn } from "@/lib/utils"

interface DividerBlockProps {
  block: Block
  isSelected: boolean
  onClick: () => void
}

export function DividerBlock({ block, isSelected, onClick }: DividerBlockProps) {
  const style: React.CSSProperties = {
    backgroundColor: block.style?.backgroundColor || "#e5e7eb",
    height: block.style?.height || "1px",
    width: block.style?.width || "100%",
    margin: block.style?.margin || "16px 0",
  }

  return (
    <div
      onClick={onClick}
      className={cn(
        "relative cursor-pointer transition-all",
        isSelected && "ring-2 ring-primary ring-offset-2 rounded",
      )}
    >
      <div style={style} />
    </div>
  )
}
