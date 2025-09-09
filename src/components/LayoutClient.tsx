'use client'

import { useState, useRef, useEffect } from 'react'
import Sidebar from './Sidebar'
import { FileTreeNode } from '@/lib/markdown'

interface LayoutClientProps {
  fileTree: FileTreeNode
  children: React.ReactNode
}

export default function LayoutClient({ fileTree, children }: LayoutClientProps) {
  const [sidebarWidth, setSidebarWidth] = useState(256) // 16rem = 256px
  const [isResizing, setIsResizing] = useState(false)
  const sidebarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return
      
      const newWidth = e.clientX
      if (newWidth >= 200 && newWidth <= 500) {
        setSidebarWidth(newWidth)
      }
    }

    const handleMouseUp = () => {
      setIsResizing(false)
    }

    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isResizing])

  return (
    <div className="flex">
      <div 
        ref={sidebarRef}
        className="fixed left-0 top-16 h-[calc(100vh-4rem)] bg-gray-50 border-r border-gray-200 overflow-y-auto"
        style={{ width: `${sidebarWidth}px` }}
      >
        <Sidebar fileTree={fileTree} />
      </div>
      
      {/* Resize handle */}
      <div
        className="fixed top-16 h-[calc(100vh-4rem)] w-1 bg-transparent hover:bg-gray-300 cursor-col-resize transition-colors z-10"
        style={{ left: `${sidebarWidth - 2}px` }}
        onMouseDown={() => setIsResizing(true)}
      />
      
      <main className="flex-1 p-8" style={{ marginLeft: `${sidebarWidth}px` }}>
        {children}
      </main>
    </div>
  )
}
