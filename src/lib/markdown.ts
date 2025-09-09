import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

const contentDirectory = path.join(process.cwd(), 'content')

export interface MarkdownFile {
  slug: string
  title: string
  date: string
  category: string
  tags: string[]
  excerpt?: string
  content: string
  filePath: string
}

export interface FileTreeNode {
  name: string
  path: string
  type: 'file' | 'directory'
  children?: FileTreeNode[]
  metadata?: MarkdownFile
}

export function getAllMarkdownFiles(): MarkdownFile[] {
  const files: MarkdownFile[] = []
  
  function readDirectory(dirPath: string, relativePath: string = '') {
    const fullPath = path.join(contentDirectory, dirPath)
    
    if (!fs.existsSync(fullPath)) {
      return
    }
    
    const items = fs.readdirSync(fullPath)
    
    for (const item of items) {
      const itemPath = path.join(fullPath, item)
      const relativeItemPath = path.join(relativePath, item)
      const stat = fs.statSync(itemPath)
      
      if (stat.isDirectory()) {
        readDirectory(path.join(dirPath, item), relativeItemPath)
      } else if (item.endsWith('.md')) {
        const fileContent = fs.readFileSync(itemPath, 'utf8')
        const { data, content } = matter(fileContent)
        
        files.push({
          slug: relativeItemPath.replace('.md', '').replace(/\\/g, '/'),
          title: data.title || item.replace('.md', ''),
          date: data.date || '',
          category: data.category || 'Uncategorized',
          tags: data.tags || [],
          excerpt: data.excerpt || '',
          content,
          filePath: relativeItemPath
        })
      }
    }
  }
  
  readDirectory('')
  return files
}

export function getFileTree(): FileTreeNode {
  function buildTree(dirPath: string, relativePath: string = ''): FileTreeNode {
    const fullPath = path.join(contentDirectory, dirPath)
    const name = path.basename(dirPath) || 'content'
    const node: FileTreeNode = {
      name,
      path: relativePath,
      type: 'directory',
      children: []
    }
    
    if (!fs.existsSync(fullPath)) {
      return node
    }
    
    const items = fs.readdirSync(fullPath)
    
    for (const item of items) {
      const itemPath = path.join(fullPath, item)
      const relativeItemPath = path.join(relativePath, item)
      const stat = fs.statSync(itemPath)
      
      if (stat.isDirectory()) {
        node.children!.push(buildTree(path.join(dirPath, item), relativeItemPath))
      } else if (item.endsWith('.md')) {
        const fileContent = fs.readFileSync(itemPath, 'utf8')
        const { data, content } = matter(fileContent)
        
        node.children!.push({
          name: item.replace('.md', ''),
          path: relativeItemPath,
          type: 'file',
          metadata: {
            slug: relativeItemPath.replace('.md', '').replace(/\\/g, '/'),
            title: data.title || item.replace('.md', ''),
            date: data.date || '',
            category: data.category || 'Uncategorized',
            tags: data.tags || [],
            excerpt: data.excerpt || '',
            content,
            filePath: relativeItemPath
          }
        })
      }
    }
    
    // Sort children: directories first, then files
    node.children!.sort((a, b) => {
      if (a.type !== b.type) {
        return a.type === 'directory' ? -1 : 1
      }
      return a.name.localeCompare(b.name)
    })
    
    return node
  }
  
  return buildTree('')
}

export async function getMarkdownContent(slug: string): Promise<MarkdownFile | null> {
  const files = getAllMarkdownFiles()
  const file = files.find(f => f.slug === slug)
  
  if (!file) {
    return null
  }
  
  // Process markdown content to HTML
  const processedContent = await remark()
    .use(html)
    .process(file.content)
  
  return {
    ...file,
    content: processedContent.toString()
  }
}

export function getMarkdownByCategory(category: string): MarkdownFile[] {
  const files = getAllMarkdownFiles()
  return files.filter(file => file.category === category)
}

export function getMarkdownByTag(tag: string): MarkdownFile[] {
  const files = getAllMarkdownFiles()
  return files.filter(file => file.tags.includes(tag))
}
