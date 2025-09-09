'use client'

import Link from 'next/link'
import { ChevronLeft, ChevronRight, Home } from 'lucide-react'
import { FileTreeNode } from '@/lib/markdown'

interface ArticleNavigationProps {
  currentSlug: string
  fileTree: FileTreeNode
}

interface ArticleInfo {
  slug: string
  title: string
  path: string
}

export default function ArticleNavigation({ currentSlug, fileTree }: ArticleNavigationProps) {
  // 收集所有文章并按顺序排列
  const getAllArticles = (node: FileTreeNode): ArticleInfo[] => {
    const articles: ArticleInfo[] = []
    
    if (node.type === 'file' && node.metadata) {
      articles.push({
        slug: node.metadata.slug,
        title: node.metadata.title || node.name,
        path: node.path
      })
    }
    
    if (node.children) {
      // 递归收集所有子节点的文章
      node.children.forEach(child => {
        articles.push(...getAllArticles(child))
      })
    }
    
    return articles
  }

  // 获取所有文章
  const allArticles = getAllArticles(fileTree)
  
  // 找到当前文章的索引
  const currentIndex = allArticles.findIndex(article => article.slug === currentSlug)
  
  // 获取上一页和下一页
  const prevArticle = currentIndex > 0 ? allArticles[currentIndex - 1] : null
  const nextArticle = currentIndex < allArticles.length - 1 ? allArticles[currentIndex + 1] : null

  // 如果没有找到当前文章，不显示导航
  if (currentIndex === -1) {
    return null
  }

  return (
    <nav className="mt-16 pt-4 border-t border-blue-100">
      <div className="max-w-4xl mx-auto">
        {/* 上一页、回到首页、下一页 - 水平排列 */}
        <div className="flex justify-between items-center mb-3">
          {/* 上一页 */}
          <div className="w-72">
            {prevArticle ? (
              <Link
                href={`/content/${prevArticle.slug}`}
                className="group flex items-center space-x-3 p-3 rounded-lg border border-blue-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200"
              >
                <div className="flex-shrink-0 p-2 bg-blue-100 group-hover:bg-blue-200 rounded-full transition-colors">
                  <ChevronLeft className="h-4 w-4 text-blue-500 group-hover:text-blue-600 group-hover:-translate-x-0.5 transition-all" />
                </div>
                <div className="text-left min-w-0 flex-1">
                  <div className="text-xs font-normal text-blue-400 uppercase tracking-wide mb-1">Previous Article</div>
                  <div className="font-medium text-blue-600 group-hover:text-blue-700 truncate text-sm leading-tight">{prevArticle.title}</div>
                </div>
              </Link>
            ) : (
              <div className="p-3 text-center text-blue-400 text-sm">No previous article</div>
            )}
          </div>

          {/* 回到首页 - 居中 */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="group flex items-center space-x-2 px-4 py-2 rounded-lg border border-blue-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200"
            >
              <div className="flex-shrink-0 p-1.5 bg-blue-100 group-hover:bg-blue-200 rounded-full transition-colors">
                <Home className="h-4 w-4 text-blue-500 group-hover:text-blue-600 group-hover:scale-110 transition-all" />
              </div>
              <span className="font-medium text-blue-600 group-hover:text-blue-700 text-sm">Back to Home</span>
            </Link>
          </div>

          {/* 下一页 */}
          <div className="w-72">
            {nextArticle ? (
              <Link
                href={`/content/${nextArticle.slug}`}
                className="group flex items-center space-x-3 p-3 rounded-lg border border-blue-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200"
              >
                <div className="text-right min-w-0 flex-1">
                  <div className="text-xs font-normal text-blue-400 uppercase tracking-wide mb-1">Next Article</div>
                  <div className="font-medium text-blue-600 group-hover:text-blue-700 truncate text-sm leading-tight">{nextArticle.title}</div>
                </div>
                <div className="flex-shrink-0 p-2 bg-blue-100 group-hover:bg-blue-200 rounded-full transition-colors">
                  <ChevronRight className="h-4 w-4 text-blue-500 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                </div>
              </Link>
            ) : (
              <div className="p-3 text-center text-blue-400 text-sm">No next article</div>
            )}
          </div>
        </div>
      </div>

      {/* 进度指示器 */}
      <div className="mt-3 max-w-2xl mx-auto">
        <div className="flex items-center justify-between text-xs font-normal text-blue-500 mb-2">
          <span className="flex items-center space-x-1.5">
            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
            <span>Article {currentIndex + 1} of {allArticles.length}</span>
          </span>
          <span className="px-1.5 py-0.5 bg-blue-100 rounded-full text-xs font-medium text-blue-600">
            {Math.round(((currentIndex + 1) / allArticles.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-blue-100 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-blue-400 to-blue-500 h-1.5 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((currentIndex + 1) / allArticles.length) * 100}%` }}
          ></div>
        </div>
      </div>
    </nav>
  )
}
