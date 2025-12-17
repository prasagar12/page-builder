export type BlockType = "text" | "heading" | "image" | "button" | "divider" | "skills" | "timeline" | "spacer"

export interface BlockStyle {
  fontSize?: string
  fontWeight?: string
  color?: string
  backgroundColor?: string
  textAlign?: "left" | "center" | "right"
  padding?: string
  margin?: string
  borderRadius?: string
  width?: string
  height?: string
}

export interface Block {
  id: string
  type: BlockType
  content: any
  style?: BlockStyle
}

export interface Column {
  id: string
  blocks: Block[]
  width?: string
}

export interface Section {
  id: string
  columns: Column[]
  style?: BlockStyle
}

export interface Page {
  id: string
  name: string
  sections: Section[]
}

export interface Document {
  id: string
  title: string
  pages: Page[]
  createdAt: Date
  updatedAt: Date
}

export interface Template {
  id: string
  name: string
  thumbnail: string
  document: Omit<Document, "id" | "createdAt" | "updatedAt">
}
