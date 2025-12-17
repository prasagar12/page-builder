"use client"
import { useEditorStore } from "@/lib/store"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download } from "lucide-react"
import { PreviewBlock } from "@/components/preview/preview-block"
import { useEffect, useState } from "react"
import { exportToPDF } from "@/lib/export"
import { toast } from "sonner"

export default function PreviewPage() {
  const router = useRouter()
  const document = useEditorStore((state) => state.document)
  const [mounted, setMounted] = useState(false)
  const [isExporting, setIsExporting] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && !document) {
      router.push("/")
    }
  }, [document, mounted, router])

  const handleExportPDF = async () => {
    if (!document) return

    setIsExporting(true)
    try {
      await exportToPDF("preview-content", document.title)
      toast.success("PDF exported successfully!")
    } catch (error) {
      toast.error("Failed to export PDF")
      console.error(error)
    } finally {
      setIsExporting(false)
    }
  }

  if (!mounted || !document) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Loading preview...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => router.push("/editor")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-semibold">Preview - {document.title}</h1>
          </div>
          <Button variant="default" size="sm" onClick={handleExportPDF} disabled={isExporting}>
            <Download className="h-4 w-4 mr-2" />
            {isExporting ? "Exporting..." : "Export PDF"}
          </Button>
        </div>
      </header>

      <main className="py-8">
        <div id="preview-content" className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg p-12">
          {document.pages.map((page) =>
            page.sections.map((section) =>
              section.columns.map((column) => (
                <div key={column.id} className="space-y-4">
                  {column.blocks.map((block) => (
                    <PreviewBlock key={block.id} block={block} />
                  ))}
                </div>
              )),
            ),
          )}
        </div>
      </main>
    </div>
  )
}
