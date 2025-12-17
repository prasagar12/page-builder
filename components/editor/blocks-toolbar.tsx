"use client"
import { Button } from "@/components/ui/button"
import { Type, Heading1, ImageIcon, Minus, Award, Clock, Space } from "lucide-react"
import { nanoid } from "nanoid"
import type { Block, BlockType } from "@/lib/types"

interface BlocksToolbarProps {
  onAddBlock: (block: Block) => void
}

export function BlocksToolbar({ onAddBlock }: BlocksToolbarProps) {
  const createBlock = (type: BlockType): Block => {
    const baseBlock = {
      id: nanoid(),
      type,
      content: {},
      style: {},
    }

    switch (type) {
      case "text":
        return { ...baseBlock, content: { text: "Enter your text here..." } }
      case "heading":
        return { ...baseBlock, content: { text: "Heading", level: 2 } }
      case "image":
        return { ...baseBlock, content: { url: "" } }
      case "button":
        return { ...baseBlock, content: { text: "Button", link: "#" } }
      case "divider":
        return { ...baseBlock, content: {} }
      case "skills":
        return { ...baseBlock, content: { skills: ["React", "TypeScript", "Node.js"] } }
      case "timeline":
        return {
          ...baseBlock,
          content: {
            items: [
              {
                title: "Position Title",
                company: "Company Name",
                date: "2020 - Present",
                description: "Description of role",
              },
            ],
          },
        }
      case "spacer":
        return { ...baseBlock, content: {}, style: { height: "40px" } }
      default:
        return baseBlock
    }
  }

  const blocks = [
    { type: "text" as BlockType, icon: Type, label: "Text" },
    { type: "heading" as BlockType, icon: Heading1, label: "Heading" },
    { type: "image" as BlockType, icon: ImageIcon, label: "Image" },
    { type: "button" as BlockType, icon: ImageIcon, label: "Button" },
    { type: "divider" as BlockType, icon: Minus, label: "Divider" },
    { type: "skills" as BlockType, icon: Award, label: "Skills" },
    { type: "timeline" as BlockType, icon: Clock, label: "Timeline" },
    { type: "spacer" as BlockType, icon: Space, label: "Spacer" },
  ]

  return (
    <div className="w-64 border-r border-border bg-card p-4">
      <h3 className="text-sm font-semibold mb-4">Add Blocks</h3>
      <div className="space-y-2">
        {blocks.map(({ type, icon: Icon, label }) => (
          <Button
            key={type}
            variant="outline"
            className="w-full justify-start bg-transparent"
            onClick={() => onAddBlock(createBlock(type))}
          >
            <Icon className="h-4 w-4 mr-2" />
            {label}
          </Button>
        ))}
      </div>
    </div>
  )
}
