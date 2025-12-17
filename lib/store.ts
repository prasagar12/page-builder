import { create } from "zustand"
import type { Document, Page, Section, Block } from "./types"

interface EditorState {
  document: Document | null
  selectedBlockId: string | null
  selectedSectionId: string | null
  isDragging: boolean

  setDocument: (document: Document) => void
  selectBlock: (blockId: string | null) => void
  selectSection: (sectionId: string | null) => void
  setIsDragging: (isDragging: boolean) => void

  updateBlock: (pageId: string, sectionId: string, columnId: string, blockId: string, updates: Partial<Block>) => void
  deleteBlock: (pageId: string, sectionId: string, columnId: string, blockId: string) => void
  addBlock: (pageId: string, sectionId: string, columnId: string, block: Block) => void

  updateSection: (pageId: string, sectionId: string, updates: Partial<Section>) => void
  addSection: (pageId: string, section: Section) => void
  deleteSection: (pageId: string, sectionId: string) => void

  addPage: (page: Page) => void
  deletePage: (pageId: string) => void
  updatePage: (pageId: string, updates: Partial<Page>) => void
}

export const useEditorStore = create<EditorState>((set) => ({
  document: null,
  selectedBlockId: null,
  selectedSectionId: null,
  isDragging: false,

  setDocument: (document) => set({ document }),
  selectBlock: (blockId) => set({ selectedBlockId: blockId }),
  selectSection: (sectionId) => set({ selectedSectionId: sectionId }),
  setIsDragging: (isDragging) => set({ isDragging }),

  updateBlock: (pageId, sectionId, columnId, blockId, updates) =>
    set((state) => {
      if (!state.document) return state

      const document = { ...state.document }
      const page = document.pages.find((p) => p.id === pageId)
      if (!page) return state

      const section = page.sections.find((s) => s.id === sectionId)
      if (!section) return state

      const column = section.columns.find((c) => c.id === columnId)
      if (!column) return state

      const blockIndex = column.blocks.findIndex((b) => b.id === blockId)
      if (blockIndex === -1) return state

      column.blocks[blockIndex] = { ...column.blocks[blockIndex], ...updates }

      return { document: { ...document, updatedAt: new Date() } }
    }),

  deleteBlock: (pageId, sectionId, columnId, blockId) =>
    set((state) => {
      if (!state.document) return state

      const document = { ...state.document }
      const page = document.pages.find((p) => p.id === pageId)
      if (!page) return state

      const section = page.sections.find((s) => s.id === sectionId)
      if (!section) return state

      const column = section.columns.find((c) => c.id === columnId)
      if (!column) return state

      column.blocks = column.blocks.filter((b) => b.id !== blockId)

      return { document: { ...document, updatedAt: new Date() }, selectedBlockId: null }
    }),

  addBlock: (pageId, sectionId, columnId, block) =>
    set((state) => {
      if (!state.document) return state

      const document = { ...state.document }
      const page = document.pages.find((p) => p.id === pageId)
      if (!page) return state

      const section = page.sections.find((s) => s.id === sectionId)
      if (!section) return state

      const column = section.columns.find((c) => c.id === columnId)
      if (!column) return state

      column.blocks.push(block)

      return { document: { ...document, updatedAt: new Date() } }
    }),

  updateSection: (pageId, sectionId, updates) =>
    set((state) => {
      if (!state.document) return state

      const document = { ...state.document }
      const page = document.pages.find((p) => p.id === pageId)
      if (!page) return state

      const sectionIndex = page.sections.findIndex((s) => s.id === sectionId)
      if (sectionIndex === -1) return state

      page.sections[sectionIndex] = { ...page.sections[sectionIndex], ...updates }

      return { document: { ...document, updatedAt: new Date() } }
    }),

  addSection: (pageId, section) =>
    set((state) => {
      if (!state.document) return state

      const document = { ...state.document }
      const page = document.pages.find((p) => p.id === pageId)
      if (!page) return state

      page.sections.push(section)

      return { document: { ...document, updatedAt: new Date() } }
    }),

  deleteSection: (pageId, sectionId) =>
    set((state) => {
      if (!state.document) return state

      const document = { ...state.document }
      const page = document.pages.find((p) => p.id === pageId)
      if (!page) return state

      page.sections = page.sections.filter((s) => s.id !== sectionId)

      return { document: { ...document, updatedAt: new Date() }, selectedSectionId: null }
    }),

  addPage: (page) =>
    set((state) => {
      if (!state.document) return state

      const document = { ...state.document }
      document.pages.push(page)

      return { document: { ...document, updatedAt: new Date() } }
    }),

  deletePage: (pageId) =>
    set((state) => {
      if (!state.document) return state

      const document = { ...state.document }
      document.pages = document.pages.filter((p) => p.id !== pageId)

      return { document: { ...document, updatedAt: new Date() } }
    }),

  updatePage: (pageId, updates) =>
    set((state) => {
      if (!state.document) return state

      const document = { ...state.document }
      const pageIndex = document.pages.findIndex((p) => p.id === pageId)
      if (pageIndex === -1) return state

      document.pages[pageIndex] = { ...document.pages[pageIndex], ...updates }

      return { document: { ...document, updatedAt: new Date() } }
    }),
}))
