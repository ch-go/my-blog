'use client'

import { useState } from 'react'
import { Menu, X, BookOpen } from 'lucide-react'
import Search from './Search'
import { FileTreeNode } from '@/lib/markdown'

interface HeaderProps {
  fileTree: FileTreeNode
}

const Header = ({ fileTree }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-blue-25 border-b border-blue-100 sticky top-0 z-50">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-7 w-7 text-blue-300" />
              <span className="text-lg font-bold text-blue-400">My Blog</span>
            </div>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-lg mx-8 hidden md:flex justify-center">
            <Search fileTree={fileTree} />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-blue-300 hover:text-blue-400 hover:bg-blue-50"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {/* 预留空间，可以添加其他导航元素 */}
          </div>
        </div>

        {/* Mobile Search */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-blue-100">
            <div className="px-4">
              <Search fileTree={fileTree} />
            </div>
            <div className="mt-4">
              <p className="text-sm text-blue-300 px-4">
                Add .md files to the content/ directory to create new posts and notes.
              </p>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
