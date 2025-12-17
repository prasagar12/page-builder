"use client"
import { useEditorStore } from "@/lib/store"
import { DndContext, type DragEndEvent, closestCenter, PointerSensor, useSensor, useSensors } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable"
import { DraggableBlock } from "./draggable-block"

interface EditorCanvasProps {
  pageId: string
  sectionId: string
  columnId: string
}

export function EditorCanvas({ pageId, sectionId, columnId }: EditorCanvasProps) {
  const document = useEditorStore((state) => state.document)
  const selectedBlockId = useEditorStore((state) => state.selectedBlockId)
  const selectBlock = useEditorStore((state) => state.selectBlock)
  const updateBlock = useEditorStore((state) => state.updateBlock)
  const deleteBlock = useEditorStore((state) => state.deleteBlock)
  const setDocument = useEditorStore((state) => state.setDocument)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  )

  if (!document) return null

  const page = document.pages.find((p) => p.id === pageId)
  if (!page) return null

  const section = page.sections.find((s) => s.id === sectionId)
  if (!section) return null

  const column = section.columns.find((c) => c.id === columnId)
  if (!column) return null

  const blocks = column.blocks

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (!over || active.id === over.id) return

    const oldIndex = blocks.findIndex((b) => b.id === active.id)
    const newIndex = blocks.findIndex((b) => b.id === over.id)

    const newBlocks = arrayMove(blocks, oldIndex, newIndex)

    const newDocument = { ...document }
    const targetPage = newDocument.pages.find((p) => p.id === pageId)
    if (!targetPage) return

    const targetSection = targetPage.sections.find((s) => s.id === sectionId)
    if (!targetSection) return

    const targetColumn = targetSection.columns.find((c) => c.id === columnId)
    if (!targetColumn) return

    targetColumn.blocks = newBlocks

    setDocument({ ...newDocument, updatedAt: new Date() })
  }

  return (
    <div className="flex-1 overflow-auto p-8">
      <div className="max-w-4xl mx-auto bg-white   text-black min-h-200  shadow-xl rounded-lg p-12">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-4">
              {blocks.map((block) => (
                <DraggableBlock
                  key={block.id}
                  block={block}
                  isSelected={selectedBlockId === block.id}
                  onSelect={() => selectBlock(block.id)}
                  onUpdate={(updates) => updateBlock(pageId, sectionId, columnId, block.id, updates)}
                  onDelete={() => deleteBlock(pageId, sectionId, columnId, block.id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>

        {blocks.length === 0 && (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            <p>Add blocks from the left sidebar to get started</p>
          </div>
        )}
      </div>
    </div>
  )
}
