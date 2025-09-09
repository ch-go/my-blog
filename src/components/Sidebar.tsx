'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { 
  ChevronRight,
  ChevronDown,
  Home
} from 'lucide-react'
import { FileTreeNode } from '@/lib/markdown'
import { useSidebar } from '@/contexts/SidebarContext'

interface SidebarProps {
  fileTree: FileTreeNode
}

const Sidebar = ({ fileTree }: SidebarProps) => {
  const { expandedNodes, toggleNode } = useSidebar()
  const pathname = usePathname()

  // 自动展开到当前页面的路径
  useEffect(() => {
    if (pathname.startsWith('/content/')) {
      const currentSlug = pathname.replace('/content/', '')
      
      // 查找当前文件并展开其父目录
      const findAndExpandPath = (node: FileTreeNode, targetSlug: string, parentPath: string[] = []): boolean => {
        if (node.type === 'file' && node.metadata?.slug === targetSlug) {
          // 找到目标文件，展开所有父目录
          parentPath.forEach(path => {
            if (!expandedNodes.has(path)) {
              toggleNode(path)
            }
          })
          return true
        }
        
        if (node.children) {
          for (const child of node.children) {
            const currentPath = [...parentPath, node.path]
            if (findAndExpandPath(child, targetSlug, currentPath)) {
              return true
            }
          }
        }
        return false
      }
      
      findAndExpandPath(fileTree, currentSlug)
    }
  }, [pathname, fileTree, expandedNodes, toggleNode])


  const renderFileNode = (node: FileTreeNode, level: number = 0) => {
    const isExpanded = expandedNodes.has(node.path)
    const hasChildren = node.children && node.children.length > 0
    const isFile = node.type === 'file'
    const isDirectory = node.type === 'directory'
    
    // 检查是否是当前页面
    const isCurrentPage = isFile && pathname === `/content/${node.metadata?.slug}`

    return (
      <div key={node.path}>
        <div
          className={`flex items-center space-x-2 py-1 px-2 rounded transition-colors ${
            level === 0 ? 'font-medium' : ''
          }           ${
            isCurrentPage
              ? 'bg-gray-100 text-gray-800'
              : isFile 
                ? 'text-gray-700 hover:text-react-blue hover:bg-gray-100' 
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
          }`}
          style={{ paddingLeft: `${level * 12 + 8}px` }}
        >
          {isDirectory && hasChildren && (
            <button 
              className="p-1 hover:bg-gray-200 rounded"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                toggleNode(node.path)
              }}
            >
              {isExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </button>
          )}
          
          {isDirectory && !hasChildren && (
            <div className="w-6" />
          )}
          
          {isFile && (
            <div className="w-6" />
          )}
          
          <div className="flex items-center space-x-2 flex-1 min-w-0">
            {isFile ? (
              <Link
                href={`/content/${node.metadata?.slug}`}
                className={`truncate text-base transition-colors ${
                  isCurrentPage 
                    ? 'text-gray-800 font-medium' 
                    : 'hover:text-react-blue'
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                {node.metadata?.title || node.name}
              </Link>
            ) : (
              <span className="truncate text-base font-medium">
                {node.name}
              </span>
            )}
          </div>
        </div>
        
        {isDirectory && hasChildren && isExpanded && (
          <div>
            {node.children!.map((child) => renderFileNode(child, level + 1))}
          </div>
        )}
      </div>
    )
  }

  return (
    <aside className="h-full w-full">
      <div className="p-4">
        {/* Home Link */}
        <div className="mb-6">
          <Link
            href="/"
            className="flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors text-gray-700 hover:bg-gray-100"
          >
            <Home className="h-5 w-5" />
            <span className="font-medium">Home</span>
          </Link>
        </div>

        {/* File Tree */}
        <div>
          <h3 className="px-3 text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">
            Content
          </h3>
          <div className="space-y-1">
            {fileTree.children?.map((child) => renderFileNode(child, 0))}
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
