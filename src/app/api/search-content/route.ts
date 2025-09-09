import { NextRequest, NextResponse } from 'next/server'
import { getMarkdownContent } from '@/lib/markdown'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const slug = searchParams.get('slug')
    const query = searchParams.get('query')

    if (!slug || !query) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 })
    }

    // 获取文章内容
    const content = await getMarkdownContent(slug)
    
    if (!content) {
      return NextResponse.json({ found: false })
    }

    const searchQuery = query.toLowerCase()
    const contentText = content.content.toLowerCase()
    
    // 检查是否包含搜索词
    const found = contentText.includes(searchQuery)
    
    if (!found) {
      return NextResponse.json({ found: false })
    }

    // 生成摘要
    const index = contentText.indexOf(searchQuery)
    const start = Math.max(0, index - 100)
    const end = Math.min(contentText.length, index + searchQuery.length + 100)
    let excerpt = content.content.substring(start, end)
    
    // 清理摘要
    excerpt = excerpt.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim()
    
    // 高亮搜索词
    const regex = new RegExp(`(${query})`, 'gi')
    excerpt = excerpt.replace(regex, '**$1**')

    return NextResponse.json({
      found: true,
      excerpt: excerpt,
      title: content.metadata.title
    })

  } catch (error) {
    console.error('Search content error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
