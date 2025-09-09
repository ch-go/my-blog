'use client'

import { useState, useEffect, useRef } from 'react'
import { Search as SearchIcon, X } from 'lucide-react'
import Link from 'next/link'
import { FileTreeNode } from '@/lib/markdown'

interface SearchProps {
  fileTree: FileTreeNode
}

interface SearchResult {
  title: string
  slug: string
  path: string
  excerpt: string
  type: 'file'
}

export default function Search({ fileTree }: SearchProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // 收集所有文件
  const getAllFiles = (node: FileTreeNode): SearchResult[] => {
    const files: SearchResult[] = []
    
    if (node.type === 'file' && node.metadata) {
      files.push({
        title: node.metadata.title || node.name,
        slug: node.metadata.slug,
        path: node.path,
        excerpt: node.metadata.excerpt || '',
        type: 'file'
      })
    }
    
    if (node.children) {
      node.children.forEach(child => {
        files.push(...getAllFiles(child))
      })
    }
    
    return files
  }

  // 搜索功能
  const searchFiles = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([])
      return
    }

    setIsLoading(true)
    
    try {
      const allFiles = getAllFiles(fileTree)
      const query = searchQuery.toLowerCase()
      
      // 搜索标题和内容
      const searchResults = await Promise.all(
        allFiles.map(async (file) => {
          let score = 0
          let excerpt = file.excerpt
          
          // 标题匹配
          if (file.title.toLowerCase().includes(query)) {
            score += 10
          }
          
          // 内容匹配
          try {
            const response = await fetch(`/api/search-content?slug=${encodeURIComponent(file.slug)}&query=${encodeURIComponent(query)}`)
            if (response.ok) {
              const data = await response.json()
              if (data.found) {
                score += 5
                excerpt = data.excerpt || file.excerpt
              }
            }
          } catch (error) {
            console.log('Content search failed for:', file.slug)
          }
          
          return { ...file, score, excerpt }
        })
      )
      
      // 过滤和排序结果
      const filteredResults = searchResults
        .filter(result => result.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 10) // 限制结果数量
      
      setResults(filteredResults)
    } catch (error) {
      console.error('Search error:', error)
      setResults([])
    } finally {
      setIsLoading(false)
    }
  }

  // 处理搜索输入
  const handleSearch = (value: string) => {
    setQuery(value)
    const timeoutId = setTimeout(() => {
      searchFiles(value)
    }, 300) // 防抖
    
    return () => clearTimeout(timeoutId)
  }

  // 关闭搜索
  const closeSearch = () => {
    setIsOpen(false)
    setQuery('')
    setResults([])
  }

  // 点击外部关闭
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        closeSearch()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      inputRef.current?.focus()
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  // 键盘快捷键
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key === 'k') {
        event.preventDefault()
        setIsOpen(true)
      }
      if (event.key === 'Escape') {
        closeSearch()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <>
      {/* 搜索按钮 */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center space-x-2 px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
      >
        <SearchIcon className="h-4 w-4" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-xs font-medium text-gray-500 bg-gray-100 border border-gray-200 rounded">
          Ctrl K
        </kbd>
      </button>

      {/* 搜索模态框 */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center pt-20">
          <div
            ref={searchRef}
            className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4"
          >
            {/* 搜索输入框 */}
            <div className="flex items-center border-b border-gray-200 p-4">
              <SearchIcon className="h-5 w-5 text-gray-400 mr-3" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search articles..."
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                className="flex-1 outline-none text-lg bg-transparent text-gray-900 placeholder-gray-500"
              />
              <button
                onClick={closeSearch}
                className="ml-3 p-1 hover:bg-gray-100 rounded"
              >
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            {/* 搜索结果 */}
            <div className="max-h-96 overflow-y-auto">
              {isLoading && (
                <div className="p-4 text-center text-gray-500">
                  Searching...
                </div>
              )}

              {!isLoading && query && results.length === 0 && (
                <div className="p-4 text-center text-gray-500">
                  No results found for "{query}"
                </div>
              )}

              {!isLoading && results.length > 0 && (
                <div className="p-2">
                  {results.map((result, index) => (
                    <Link
                      key={index}
                      href={`/content/${result.slug}`}
                      onClick={closeSearch}
                      className="block p-3 hover:bg-gray-50 rounded-lg transition-colors"
                    >
                      <div className="font-medium text-gray-900 mb-1">
                        {result.title}
                      </div>
                      <div className="text-sm text-gray-600 mb-1">
                        {result.path}
                      </div>
                      {result.excerpt && (
                        <div className="text-sm text-gray-500 line-clamp-2">
                          {result.excerpt}
                        </div>
                      )}
                    </Link>
                  ))}
                </div>
              )}

              {!query && (
                <div className="p-4 text-center text-gray-500">
                  Type to search articles...
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
