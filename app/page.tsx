"use client"
import { templates } from "@/lib/templates"
import { useEditorStore } from "@/lib/store"
import { nanoid } from "nanoid"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"


export default function Home() {
  const router = useRouter()
  const setDocument = useEditorStore((state) => state.setDocument)

  const handleTemplateSelect = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId)
    if (!template) return

    const newDocument = {
      id: nanoid(),
      ...template.document,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setDocument(newDocument)
    router.push("/editor")
  }
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* <FileText className="h-6 w-6 text-primary" /> */}
            <h1 className="text-xl font-semibold">Page Builder</h1>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-balance">Create Beautiful Pages and Resume</h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Choose a template to get started or build from scratch with our intuitive block-based editor
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {templates.map((template) => (
              <Card
                key={template.id}
                className="overflow-hidden cursor-pointer hover:border-primary transition-all hover:shadow-lg"
                onClick={() => handleTemplateSelect(template.id)}
              >
                <div className="aspect-video bg-secondary relative">
                  <img
                    src={template.thumbnail || "/placeholder.svg?height=400&width=600"}
                    alt={template.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{template.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {template.id === "blank"
                      ? "Start with a blank canvas"
                      : template.id === "resume"
                        ? "Professional resume with timeline and skills"
                        : template.id === "portfolio"
                          ? "Showcase your work and projects"
                          : "Business proposal with sections"}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
