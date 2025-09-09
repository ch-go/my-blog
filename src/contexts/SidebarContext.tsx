'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

interface SidebarContextType {
  expandedNodes: Set<string>
  toggleNode: (nodePath: string) => void
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined)

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['content']))

  const toggleNode = (nodePath: string) => {
    setExpandedNodes(prev => {
      const newExpanded = new Set(prev)
      if (newExpanded.has(nodePath)) {
        newExpanded.delete(nodePath)
      } else {
        newExpanded.add(nodePath)
      }
      return newExpanded
    })
  }

  return (
    <SidebarContext.Provider value={{ expandedNodes, toggleNode }}>
      {children}
    </SidebarContext.Provider>
  )
}

export function useSidebar() {
  const context = useContext(SidebarContext)
  if (context === undefined) {
    throw new Error('useSidebar must be used within a SidebarProvider')
  }
  return context
}
