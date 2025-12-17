"use client"
import type { Block } from "@/lib/types"
import type React from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { JSX } from "react"

interface PreviewBlockProps {
  block: Block
}

export function PreviewBlock({ block }: PreviewBlockProps) {
  const style: React.CSSProperties = {
    fontSize: block.style?.fontSize,
    fontWeight: block.style?.fontWeight,
    color: block.style?.color,
    backgroundColor: block.style?.backgroundColor,
    textAlign: block.style?.textAlign as any,
    padding: block.style?.padding,
    margin: block.style?.margin,
    borderRadius: block.style?.borderRadius,
    width: block.style?.width,
    height: block.style?.height,
  }

  switch (block.type) {
    case "text":
      return <div style={style}>{block.content.text}</div>

    case "heading": {
      const Tag = `h${block.content.level || 2}` as keyof JSX.IntrinsicElements
      return <Tag style={style}>{block.content.text}</Tag>
    }

    case "image":
      return block.content.url ? (
        <div style={style}>
          <img
            src={block.content.url || "/placeholder.svg"}
            alt="Content"
            className="w-full h-auto object-cover rounded"
          />
        </div>
      ) : null

    case "button":
      return (
        <div style={{ padding: block.style?.padding, margin: block.style?.margin }}>
          <Button
            style={{
              fontSize: block.style?.fontSize,
              fontWeight: block.style?.fontWeight,
              color: block.style?.color,
              backgroundColor: block.style?.backgroundColor,
              borderRadius: block.style?.borderRadius,
            }}
          >
            {block.content.text}
          </Button>
        </div>
      )

    case "divider":
      return <div style={style} />

    case "skills":
      return (
        <div style={style}>
          <div className="flex flex-wrap gap-2">
            {block.content.skills?.map((skill: string, index: number) => (
              <Badge key={index} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      )

    case "timeline":
      return (
        <div style={style}>
          <div className="space-y-6">
            {block.content.items?.map((item: any, index: number) => (
              <div key={index} className="relative pl-6 border-l-2 border-border">
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-2 border-white" />
                <div className="space-y-1">
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-muted-foreground">{item.company}</p>
                  <p className="text-sm text-muted-foreground">{item.date}</p>
                  <p className="text-sm mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )

    case "spacer":
      return <div style={style} />

    default:
      return null
  }
}
