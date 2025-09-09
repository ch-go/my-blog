import { Calendar, Clock, Tag, ArrowRight } from 'lucide-react'
import { MarkdownFile } from '@/lib/markdown'

interface FeaturedPostsProps {
  posts: MarkdownFile[]
}

const FeaturedPosts = ({ posts }: FeaturedPostsProps) => {
  const featuredPosts = posts.slice(0, 3)

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Featured Posts</h2>
        <a 
          href="/posts" 
          className="flex items-center space-x-1 text-react-blue hover:text-blue-600 transition-colors"
        >
          <span>View all</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
      
      <div className="space-y-6">
        {featuredPosts.map((post) => (
          <article key={post.slug} className="group">
            <div className="flex space-x-4">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                  <Tag className="h-8 w-8 text-gray-400" />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-react-blue bg-opacity-10 text-react-blue">
                    {post.category}
                  </span>
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <Clock className="h-4 w-4" />
                    <span>{Math.ceil(post.content.length / 1000)} min read</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-react-blue transition-colors mb-2">
                  <a href={`/content/${post.slug}`}>
                    {post.title}
                  </a>
                </h3>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {post.excerpt || post.content.substring(0, 150) + '...'}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default FeaturedPosts
