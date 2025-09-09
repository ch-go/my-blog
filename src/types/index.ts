export interface Post {
  id: number
  title: string
  excerpt: string
  content?: string
  category: string
  readTime: string
  date: string
  tags: string[]
  published?: boolean
}

export interface Note {
  id: number
  title: string
  content?: string
  category: string
  lastModified: string
  size: string
  tags: string[]
}

export interface FileItem {
  id: number
  name: string
  type: string
  size: string
  category: string
  lastModified: string
  tags: string[]
  url?: string
}

export interface Category {
  name: string
  count: number
  color?: string
}

export interface SearchResult {
  id: number
  title: string
  type: 'post' | 'note' | 'file'
  excerpt: string
  category: string
  date: string
}
