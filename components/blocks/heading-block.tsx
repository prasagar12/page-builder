"use client"
import type { Block } from "@/lib/types"
import type React from "react"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import type { JSX } from "react"

interface HeadingBlockProps {
  block: Block
  isSelected: boolean
  onUpdate: (updates: Partial<Block>) => void
  onClick: () => void
}

export function HeadingBlock({ block, isSelected, onUpdate, onClick }: HeadingBlockProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [text, setText] = useState(block.content.text || "")
  const level = block.content.level || 2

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

  const defaultSizes: Record<number, string> = {
    1: "36px",
    2: "30px",
    3: "24px",
    4: "20px",
    5: "18px",
    6: "16px",
  }

  const style: React.CSSProperties = {
    fontSize: block.style?.fontSize || defaultSizes[level],
    fontWeight: block.style?.fontWeight || "bold",
    color: block.style?.color,
    backgroundColor: block.style?.backgroundColor,
    textAlign: block.style?.textAlign || "left",
    padding: block.style?.padding || "12px 8px",
    margin: block.style?.margin,
    borderRadius: block.style?.borderRadius,
  }

  const Tag = `h${level}` as keyof JSX.IntrinsicElements

  return (
    <Tag
      onClick={onClick}
      onDoubleClick={handleDoubleClick}
      className={cn("relative cursor-pointer transition-all", isSelected && "ring-2 ring-primary ring-offset-2")}
      style={style}
    >
      {isEditing ? (
        <div
          contentEditable
          suppressContentEditableWarning
          onBlur={handleBlur}
          onInput={(e) => setText(e.currentTarget.textContent || "")}
          className="outline-none min-h-[30px]"
          autoFocus
        >
          {text}
        </div>
      ) : (
        <div className="min-h-[30px]">{text || "Double-click to edit heading"}</div>
      )}
    </Tag>
  )
}
