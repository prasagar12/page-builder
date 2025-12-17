"use client"
import type { Block } from "@/lib/types"
import type React from "react"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { X, Plus } from "lucide-react"

interface SkillsBlockProps {
  block: Block
  isSelected: boolean
  onUpdate: (updates: Partial<Block>) => void
  onClick: () => void
}

export function SkillsBlock({ block, isSelected, onUpdate, onClick }: SkillsBlockProps) {
  const [skills, setSkills] = useState<string[]>(block.content.skills || [])
  const [newSkill, setNewSkill] = useState("")
  const [isAdding, setIsAdding] = useState(false)

  useEffect(() => {
    setSkills(block.content.skills || [])
  }, [block.content.skills])

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      const updatedSkills = [...skills, newSkill.trim()]
      setSkills(updatedSkills)
      onUpdate({ content: { ...block.content, skills: updatedSkills } })
      setNewSkill("")
      setIsAdding(false)
    }
  }

  const handleRemoveSkill = (index: number) => {
    const updatedSkills = skills.filter((_, i) => i !== index)
    setSkills(updatedSkills)
    onUpdate({ content: { ...block.content, skills: updatedSkills } })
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
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <Badge key={index} variant="secondary" className="gap-1">
            {skill}
            {isSelected && (
              <X
                className="h-3 w-3 cursor-pointer hover:text-destructive"
                onClick={(e) => {
                  e.stopPropagation()
                  handleRemoveSkill(index)
                }}
              />
            )}
          </Badge>
        ))}
        {isSelected && (
          <>
            {isAdding ? (
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onBlur={handleAddSkill}
                onKeyDown={(e) => e.key === "Enter" && handleAddSkill()}
                placeholder="Add skill..."
                className="px-2 py-1 text-sm rounded border border-border bg-background"
                autoFocus
              />
            ) : (
              <Badge
                variant="outline"
                className="cursor-pointer hover:bg-secondary"
                onClick={(e) => {
                  e.stopPropagation()
                  setIsAdding(true)
                }}
              >
                <Plus className="h-3 w-3 mr-1" />
                Add Skill
              </Badge>
            )}
          </>
        )}
      </div>
    </div>
  )
}
