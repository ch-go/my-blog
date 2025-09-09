'use client'

import Link from 'next/link'
import { FileTreeNode } from '@/lib/markdown'

interface HomeClientProps {
  fileTree: FileTreeNode
}

export default function HomeClient({ fileTree }: HomeClientProps) {
  // 首页不需要展开/收起功能，所有内容都显示


  const renderFileTree = (node: any, level: number = 0) => {
    if (!node.children || node.children.length === 0) {
      return null
    }

    return (
      <div className="space-y-2">
        {node.children.map((child: any) => {
          const hasChildren = child.children && child.children.length > 0
          
          return (
            <div key={child.path} style={{ marginLeft: `${level * 20}px` }}>
              {child.type === 'directory' ? (
                <div>
                  <div className="flex items-center space-x-2 py-1 text-gray-700 hover:bg-gray-50 transition-colors">
                    <span className="text-base font-medium">{child.name}</span>
                  </div>
                  {hasChildren && renderFileTree(child, level + 1)}
                </div>
              ) : (
                <div className="py-1 hover:bg-gray-100 transition-colors rounded px-2">
                  <Link 
                    href={`/content/${child.metadata?.slug}`}
                    className="text-base text-blue-600 hover:text-blue-800 transition-colors block"
                  >
                    {child.metadata?.title || child.name}
                  </Link>
                </div>
              )}
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">All Content</h1>
        <p className="text-gray-600">
          Browse all your posts, notes, and documents organized by directory structure.
        </p>
      </div>
      
      <div className="bg-gray-50 rounded-lg border border-gray-200 p-6">
        {renderFileTree(fileTree)}
      </div>
    </div>
  )
}
