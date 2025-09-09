import { notFound } from 'next/navigation'
import { getMarkdownContent, getAllMarkdownFiles, getFileTree } from '@/lib/markdown'
import { Calendar, Tag, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import ArticleNavigation from '@/components/ArticleNavigation'

interface ContentPageProps {
  params: {
    slug: string[]
  }
}

export async function generateStaticParams() {
  const files = getAllMarkdownFiles()
  return files.map((file) => ({
    slug: file.slug.split('/'),
  }))
}

export default async function ContentPage({ params }: ContentPageProps) {
  const resolvedParams = await params
  const slug = resolvedParams.slug.join('/')
  const content = await getMarkdownContent(slug)
  const fileTree = getFileTree()

  if (!content) {
    notFound()
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <div className="mb-8">
        <Link 
          href="/"
          className="inline-flex items-center space-x-2 text-gray-600 hover:text-react-blue transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Article Header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          {content.title}
        </h1>
        
        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-6">
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(content.date)}</span>
          </div>
          
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-react-blue bg-opacity-10 text-react-blue">
            {content.category}
          </span>
        </div>

        {content.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {content.tags.map((tag) => (
              <span 
                key={tag}
                className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800"
              >
                <Tag className="h-3 w-3 mr-1" />
                {tag}
              </span>
            ))}
          </div>
        )}

        {content.excerpt && (
          <div className="text-lg text-gray-600 leading-relaxed border-l-4 border-react-blue pl-4 mb-8">
            {content.excerpt}
          </div>
        )}
      </header>

      {/* Article Content */}
      <article className="prose prose-lg max-w-none">
        <div 
          dangerouslySetInnerHTML={{ __html: content.content }}
          className="prose-headings:text-gray-900 prose-a:text-react-blue prose-a:no-underline hover:prose-a:underline prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-gray-50 prose-pre:border prose-pre:border-gray-200"
        />
      </article>

      {/* Article Navigation */}
      <ArticleNavigation currentSlug={slug} fileTree={fileTree} />

      {/* Article Footer */}
      <footer className="mt-8 pt-6 border-t border-gray-200">
        <div className="text-sm text-gray-500 text-center">
          Last updated: {formatDate(content.date)}
        </div>
      </footer>
    </div>
  )
}
