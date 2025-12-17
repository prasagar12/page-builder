"use client"
import type { Block } from "@/lib/types"
import type React from "react"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"

interface TextBlockProps {
  block: Block
  isSelected: boolean
  onUpdate: (updates: Partial<Block>) => void
  onClick: () => void
}

export function TextBlock({ block, isSelected, onUpdate, onClick }: TextBlockProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [text, setText] = useState(block.content.text || "")
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setText(block.content.text || "")
  }, [block.content.text])

  const handleDoubleClick = () => {
    setIsEditing(true)
  }

  const handleBlur = () => {
    setIsEditing(false)
    onUpdate({ content: { ...block.content, text } })
  }

  const style: React.CSSProperties = {
    fontSize: block.style?.fontSize || "16px",
    fontWeight: block.style?.fontWeight || "normal",
    color: block.style?.color,
    backgroundColor: block.style?.backgroundColor,
    textAlign: block.style?.textAlign || "left",
    padding: block.style?.padding || "8px",
    margin: block.style?.margin,
    borderRadius: block.style?.borderRadius,
  }

  return (
    <div
      onClick={onClick}
      onDoubleClick={handleDoubleClick}
      className={cn("relative cursor-pointer transition-all", isSelected && "ring-2 ring-primary ring-offset-2")}
      style={style}
    >
      {isEditing ? (
        <div
          ref={textRef}
          contentEditable
          suppressContentEditableWarning
          onBlur={handleBlur}
          onInput={(e) => setText(e.currentTarget.textContent || "")}
          className="outline-none min-h-[24px]"
          autoFocus
        >
          {text}
        </div>
      ) : (
        <div className="min-h-[24px]">{text || "Double-click to edit text"}</div>
      )}
    </div>
  )
}
