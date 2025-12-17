"use client"

import { CSS } from "@dnd-kit/utilities"
import { GripVertical, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Block } from "@/lib/types"
import { BlockRenderer } from "@/components/blocks/block-renderer"
import { cn } from "@/lib/utils"
import { useSortable } from "@dnd-kit/sortable"

interface DraggableBlockProps {
  block: Block
  isSelected: boolean
  onSelect: () => void
  onUpdate: (updates: Partial<Block>) => void
  onDelete: () => void
}

export function DraggableBlock({ block, isSelected, onSelect, onUpdate, onDelete }: DraggableBlockProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: block.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} className="group relative" dir="ltr">
      <div className={cn("relative", isSelected && "ring-2 ring-primary rounded-lg")}>
        {isSelected && (
          <div className="absolute -left-12 top-0 flex flex-col gap-1 z-10">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 cursor-grab active:cursor-grabbing"
              {...attributes}
              {...listeners}
            >
              <GripVertical className="h-4 w-4" />
            </Button>

            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={onDelete}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        )}

       
        <div
          onPointerDown={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
        >
          <BlockRenderer
            block={block}
            isSelected={isSelected}
            onUpdate={onUpdate}
            onClick={onSelect}
          />
        </div>
      </div>
    </div>
  )
}

