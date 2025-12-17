"use client"
import type { Block } from "@/lib/types"
import { TextBlock } from "./text-block"
import { HeadingBlock } from "./heading-block"
import { ImageBlock } from "./image-block"
import { ButtonBlock } from "./button-block"
import { DividerBlock } from "./divider-block"
import { SkillsBlock } from "./skills-block"
import { TimelineBlock } from "./timeline-block"
import { SpacerBlock } from "./spacer-block"

interface BlockRendererProps {
  block: Block
  isSelected: boolean
  onUpdate: (updates: Partial<Block>) => void
  onClick: () => void
}

export function BlockRenderer({ block, isSelected, onUpdate, onClick }: BlockRendererProps) {
  switch (block.type) {
    case "text":
      return <TextBlock block={block} isSelected={isSelected} onUpdate={onUpdate} onClick={onClick} />
    case "heading":
      return <HeadingBlock block={block} isSelected={isSelected} onUpdate={onUpdate} onClick={onClick} />
    case "image":
      return <ImageBlock block={block} isSelected={isSelected} onUpdate={onUpdate} onClick={onClick} />
    case "button":
      return <ButtonBlock block={block} isSelected={isSelected} onUpdate={onUpdate} onClick={onClick} />
    case "divider":
      return <DividerBlock block={block} isSelected={isSelected} onClick={onClick} />
    case "skills":
      return <SkillsBlock block={block} isSelected={isSelected} onUpdate={onUpdate} onClick={onClick} />
    case "timeline":
      return <TimelineBlock block={block} isSelected={isSelected} onUpdate={onUpdate} onClick={onClick} />
    case "spacer":
      return <SpacerBlock block={block} isSelected={isSelected} onClick={onClick} />
    default:
      return null
  }
}
