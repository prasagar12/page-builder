"use client"
import { useEditorStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { BlocksToolbar } from "@/components/editor/blocks-toolbar"
import { EditorCanvas } from "@/components/editor/editor-canvas"
import { PropertiesPanel } from "@/components/editor/properties-panel"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download, Eye } from "lucide-react"
import type { Block } from "@/lib/types"

export default function EditorPage() {
  const router = useRouter()
  const document = useEditorStore((state) => state.document)
  const addBlock = useEditorStore((state) => state.addBlock)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && !document) {
      router.push("/")
    }
  }, [document, mounted, router])

  if (!mounted || !document) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading editor...</p>
      </div>
    )
  }

  const currentPage = document.pages[0]
  const currentSection = currentPage.sections[0]
  const currentColumn = currentSection.columns[0]

  const handleAddBlock = (block: Block) => {
    addBlock(currentPage.id, currentSection.id, currentColumn.id, block)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.push("/")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-lg font-semibold">{document.title}</h1>
              <p className="text-xs text-muted-foreground">Last updated: {document.updatedAt.toLocaleString()}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => router.push("/preview")}>
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button variant="default" size="sm" onClick={() => router.push("/preview")}>
              <Download className="h-4 w-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <BlocksToolbar onAddBlock={handleAddBlock} />
        <EditorCanvas pageId={currentPage.id} sectionId={currentSection.id} columnId={currentColumn.id} />
        <PropertiesPanel />
      </div>
    </div>
  )
}
