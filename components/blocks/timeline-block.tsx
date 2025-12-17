"use client"
import type { Block } from "@/lib/types"
import type React from "react"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface TimelineItem {
  title: string
  company: string
  date: string
  description: string
}

interface TimelineBlockProps {
  block: Block
  isSelected: boolean
  onUpdate: (updates: Partial<Block>) => void
  onClick: () => void
}

export function TimelineBlock({ block, isSelected, onUpdate, onClick }: TimelineBlockProps) {
  const [items, setItems] = useState<TimelineItem[]>(block.content.items || [])
  const [editingIndex, setEditingIndex] = useState<number | null>(null)

  useEffect(() => {
    setItems(block.content.items || [])
  }, [block.content.items])

  const handleAddItem = () => {
    const newItem: TimelineItem = {
      title: "Position Title",
      company: "Company Name",
      date: "2020 - Present",
      description: "Description of role",
    }
    const updatedItems = [...items, newItem]
    setItems(updatedItems)
    onUpdate({ content: { ...block.content, items: updatedItems } })
    setEditingIndex(updatedItems.length - 1)
  }

  const handleUpdateItem = (index: number, field: keyof TimelineItem, value: string) => {
    const updatedItems = [...items]
    updatedItems[index] = { ...updatedItems[index], [field]: value }
    setItems(updatedItems)
    onUpdate({ content: { ...block.content, items: updatedItems } })
  }

  const handleRemoveItem = (index: number) => {
    const updatedItems = items.filter((_, i) => i !== index)
    setItems(updatedItems)
    onUpdate({ content: { ...block.content, items: updatedItems } })
  }

  const style: React.CSSProperties = {
    padding: block.style?.padding || "12px",
    margin: block.style?.margin,
  }

  return (
    <div
      onClick={onClick}
      className={cn(
        "relative cursor-pointer transition-all",
        isSelected && "ring-2 ring-primary ring-offset-2 rounded",
      )}
      style={style}
    >
      <div className="space-y-6">
        {items.map((item, index) => (
          <div key={index} className="relative pl-6 border-l-2 border-border">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-2 border-background" />
            <div className="space-y-1">
              {editingIndex === index ? (
                <>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => handleUpdateItem(index, "title", e.target.value)}
                    className="w-full font-semibold text-lg bg-transparent border-b border-border outline-none"
                    placeholder="Position Title"
                  />
                  <input
                    type="text"
                    value={item.company}
                    onChange={(e) => handleUpdateItem(index, "company", e.target.value)}
                    className="w-full bg-transparent border-b border-border outline-none"
                    placeholder="Company Name"
                  />
                  <input
                    type="text"
                    value={item.date}
                    onChange={(e) => handleUpdateItem(index, "date", e.target.value)}
                    className="w-full text-sm text-muted-foreground bg-transparent border-b border-border outline-none"
                    placeholder="Date Range"
                  />
                  <textarea
                    value={item.description}
                    onChange={(e) => handleUpdateItem(index, "description", e.target.value)}
                    className="w-full text-sm bg-transparent border border-border outline-none p-2 rounded"
                    placeholder="Description"
                    rows={2}
                  />
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation()
                      setEditingIndex(null)
                    }}
                  >
                    Done
                  </Button>
                </>
              ) : (
                <>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      <p className="text-muted-foreground">{item.company}</p>
                      <p className="text-sm text-muted-foreground">{item.date}</p>
                      <p className="text-sm mt-1">{item.description}</p>
                    </div>
                    {isSelected && (
                      <div className="flex gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation()
                            setEditingIndex(index)
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleRemoveItem(index)
                          }}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
        {isSelected && (
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation()
              handleAddItem()
            }}
            className="ml-6"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Timeline Item
          </Button>
        )}
      </div>
    </div>
  )
}
