"use client"
import { useEditorStore } from "@/lib/store"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"

export function PropertiesPanel() {
  const document = useEditorStore((state) => state.document)
  const selectedBlockId = useEditorStore((state) => state.selectedBlockId)
  const updateBlock = useEditorStore((state) => state.updateBlock)

  if (!document || !selectedBlockId) {
    return (
      <div className="w-80 border-l border-border bg-card p-6">
        <div className="flex flex-col items-center justify-center h-full text-center">
          <p className="text-sm text-muted-foreground">Select a block to edit its properties</p>
        </div>
      </div>
    )
  }

  let block = null
  let pageId = ""
  let sectionId = ""
  let columnId = ""

  // Find the selected block
  for (const page of document.pages) {
    for (const section of page.sections) {
      for (const column of section.columns) {
        const foundBlock = column.blocks.find((b) => b.id === selectedBlockId)
        if (foundBlock) {
          block = foundBlock
          pageId = page.id
          sectionId = section.id
          columnId = column.id
          break
        }
      }
      if (block) break
    }
    if (block) break
  }

  if (!block) return null

  const updateStyle = (key: string, value: string) => {
    updateBlock(pageId, sectionId, columnId, block.id, {
      style: { ...block.style, [key]: value },
    })
  }

  return (
    <div className="w-80 border-l border-border bg-card">
      <ScrollArea className="h-screen">
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">Properties</h3>

          <Tabs defaultValue="style" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="style">Style</TabsTrigger>
              <TabsTrigger value="spacing">Spacing</TabsTrigger>
            </TabsList>

            <TabsContent value="style" className="space-y-4 mt-4">
              {/* Font Size */}
              {(block.type === "text" || block.type === "heading" || block.type === "button") && (
                <div className="space-y-2">
                  <Label>Font Size</Label>
                  <Select
                    value={block.style?.fontSize || "16px"}
                    onValueChange={(value) => updateStyle("fontSize", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12px">12px</SelectItem>
                      <SelectItem value="14px">14px</SelectItem>
                      <SelectItem value="16px">16px</SelectItem>
                      <SelectItem value="18px">18px</SelectItem>
                      <SelectItem value="20px">20px</SelectItem>
                      <SelectItem value="24px">24px</SelectItem>
                      <SelectItem value="30px">30px</SelectItem>
                      <SelectItem value="36px">36px</SelectItem>
                      <SelectItem value="48px">48px</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Font Weight */}
              {(block.type === "text" || block.type === "heading" || block.type === "button") && (
                <div className="space-y-2">
                  <Label>Font Weight</Label>
                  <Select
                    value={block.style?.fontWeight || "normal"}
                    onValueChange={(value) => updateStyle("fontWeight", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="500">Medium</SelectItem>
                      <SelectItem value="600">Semibold</SelectItem>
                      <SelectItem value="bold">Bold</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Text Align */}
              {(block.type === "text" || block.type === "heading") && (
                <div className="space-y-2">
                  <Label>Text Align</Label>
                  <Select
                    value={block.style?.textAlign || "left"}
                    onValueChange={(value) => updateStyle("textAlign", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="left">Left</SelectItem>
                      <SelectItem value="center">Center</SelectItem>
                      <SelectItem value="right">Right</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Text Color */}
              {(block.type === "text" || block.type === "heading" || block.type === "button") && (
                <div className="space-y-2">
                  <Label>Text Color</Label>
                  <div className="flex gap-2">
                    <Input
                      type="color"
                      value={block.style?.color || "#000000"}
                      onChange={(e) => updateStyle("color", e.target.value)}
                      className="w-16 h-10 p-1"
                    />
                    <Input
                      type="text"
                      value={block.style?.color || "#000000"}
                      onChange={(e) => updateStyle("color", e.target.value)}
                      className="flex-1"
                    />
                  </div>
                </div>
              )}

              {/* Background Color */}
              <div className="space-y-2">
                <Label>Background Color</Label>
                <div className="flex gap-2">
                  <Input
                    type="color"
                    value={block.style?.backgroundColor || "#ffffff"}
                    onChange={(e) => updateStyle("backgroundColor", e.target.value)}
                    className="w-16 h-10 p-1"
                  />
                  <Input
                    type="text"
                    value={block.style?.backgroundColor || "transparent"}
                    onChange={(e) => updateStyle("backgroundColor", e.target.value)}
                    className="flex-1"
                    placeholder="transparent"
                  />
                </div>
              </div>

              {/* Border Radius */}
              <div className="space-y-2">
                <Label>Border Radius</Label>
                <Input
                  type="text"
                  value={block.style?.borderRadius || "0px"}
                  onChange={(e) => updateStyle("borderRadius", e.target.value)}
                  placeholder="0px"
                />
              </div>

              {/* Width (for images and spacers) */}
              {(block.type === "image" || block.type === "button") && (
                <div className="space-y-2">
                  <Label>Width</Label>
                  <Input
                    type="text"
                    value={block.style?.width || "100%"}
                    onChange={(e) => updateStyle("width", e.target.value)}
                    placeholder="100%"
                  />
                </div>
              )}

              {/* Height (for spacers and images) */}
              {(block.type === "spacer" || block.type === "image") && (
                <div className="space-y-2">
                  <Label>Height</Label>
                  <Input
                    type="text"
                    value={block.style?.height || (block.type === "spacer" ? "40px" : "auto")}
                    onChange={(e) => updateStyle("height", e.target.value)}
                    placeholder={block.type === "spacer" ? "40px" : "auto"}
                  />
                </div>
              )}
            </TabsContent>

            <TabsContent value="spacing" className="space-y-4 mt-4">
              {/* Padding */}
              <div className="space-y-2">
                <Label>Padding</Label>
                <Input
                  type="text"
                  value={block.style?.padding || "8px"}
                  onChange={(e) => updateStyle("padding", e.target.value)}
                  placeholder="8px or 8px 16px"
                />
              </div>

              {/* Margin */}
              <div className="space-y-2">
                <Label>Margin</Label>
                <Input
                  type="text"
                  value={block.style?.margin || "0px"}
                  onChange={(e) => updateStyle("margin", e.target.value)}
                  placeholder="0px or 16px 0px"
                />
              </div>
            </TabsContent>
          </Tabs>

          {/* Block Type Info */}
          <div className="mt-6 pt-6 border-t border-border">
            <div className="text-xs text-muted-foreground space-y-1">
              <p>
                <span className="font-medium">Type:</span> {block.type}
              </p>
              <p>
                <span className="font-medium">ID:</span> {block.id.slice(0, 8)}...
              </p>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}
