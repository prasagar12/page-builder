"use client"
import type { Block } from "@/lib/types"
import type React from "react"

import { cn } from "@/lib/utils"
import { Upload } from "lucide-react"
import { useState } from "react"

interface ImageBlockProps {
  block: Block
  isSelected: boolean
  onUpdate: (updates: Partial<Block>) => void
  onClick: () => void
}

export function ImageBlock({ block, isSelected, onUpdate, onClick }: ImageBlockProps) {
  const [imageUrl, setImageUrl] = useState(block.content.url || "")

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const url = reader.result as string
        setImageUrl(url)
        onUpdate({ content: { ...block.content, url } })
      }
      reader.readAsDataURL(file)
    }
  }

  const style: React.CSSProperties = {
    width: block.style?.width || "100%",
    height: block.style?.height || "auto",
    padding: block.style?.padding || "8px",
    margin: block.style?.margin,
    borderRadius: block.style?.borderRadius || "8px",
  }

  return (
    <div
      onClick={onClick}
      className={cn("relative cursor-pointer transition-all", isSelected && "ring-2 ring-primary ring-offset-2")}
      style={style}
    >
      {imageUrl ? (
        <img src={imageUrl || "/placeholder.svg"} alt="Block image" className="w-full h-auto object-cover rounded" />
      ) : (
        <label className="flex flex-col items-center justify-center min-h-[200px] bg-secondary rounded-lg cursor-pointer hover:bg-secondary/80 transition-colors">
          <Upload className="h-12 w-12 text-muted-foreground mb-2" />
          <span className="text-sm text-muted-foreground">Click to upload image</span>
          <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        </label>
      )}
    </div>
  )
}
