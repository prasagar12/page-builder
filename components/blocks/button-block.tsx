"use client"
import type { Block } from "@/lib/types"
import type React from "react"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface ButtonBlockProps {
  block: Block
  isSelected: boolean
  onUpdate: (updates: Partial<Block>) => void
  onClick: () => void
}

export function ButtonBlock({ block, isSelected, onUpdate, onClick }: ButtonBlockProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [text, setText] = useState(block.content.text || "Button")

  useEffect(() => {
    setText(block.content.text || "Button")
  }, [block.content.text])

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsEditing(true)
  }

  const handleBlur = () => {
    setIsEditing(false)
    onUpdate({ content: { ...block.content, text } })
  }

  const style: React.CSSProperties = {
    fontSize: block.style?.fontSize || "16px",
    fontWeight: block.style?.fontWeight || "500",
    color: block.style?.color,
    backgroundColor: block.style?.backgroundColor,
    padding: block.style?.padding || "10px 24px",
    margin: block.style?.margin,
    borderRadius: block.style?.borderRadius || "6px",
  }

  return (
    <div
      onClick={onClick}
      onDoubleClick={handleDoubleClick}
      className={cn(
        "relative inline-block cursor-pointer transition-all",
        isSelected && "ring-2 ring-primary ring-offset-2",
      )}
    >
      {isEditing ? (
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={handleBlur}
          className="px-6 py-2 rounded-md border border-border bg-background"
          autoFocus
        />
      ) : (
        <Button style={style}>{text}</Button>
      )}
    </div>
  )
}
