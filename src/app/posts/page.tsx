import { Search, Filter, Plus } from 'lucide-react'

const PostsPage = () => {
  const posts = [
    {
      id: 1,
      title: 'Getting Started with React Hooks',
      excerpt: 'Learn the fundamentals of React Hooks and how to use them effectively in your applications.',
      category: 'React',
      readTime: '5 min read',
      date: '2024-01-15',
      tags: ['hooks', 'react', 'javascript'],
    },
    {
      id: 2,
      title: 'TypeScript Best Practices for Large Projects',
      excerpt: 'Essential TypeScript patterns and practices that will help you build maintainable applications.',
      category: 'TypeScript',
      readTime: '8 min read',
      date: '2024-01-14',
      tags: ['typescript', 'best-practices', 'development'],
    },
    {
      id: 3,
      title: 'CSS Grid vs Flexbox: When to Use What',
      excerpt: 'A comprehensive comparison of CSS Grid and Flexbox to help you choose the right layout method.',
      category: 'CSS',
      readTime: '6 min read',
      date: '2024-01-13',
      tags: ['css', 'grid', 'flexbox', 'layout'],
    },
    {
      id: 4,
      title: 'Building Scalable React Applications',
      excerpt: 'Architecture patterns and best practices for building large-scale React applications.',
      category: 'React',
      readTime: '12 min read',
      date: '2024-01-12',
      tags: ['react', 'architecture', 'scalability'],
    },
    {
      id: 5,
      title: 'Modern JavaScript ES6+ Features',
      excerpt: 'A deep dive into modern JavaScript features and how to use them effectively.',
      category: 'JavaScript',
      readTime: '10 min read',
      date: '2024-01-11',
      tags: ['javascript', 'es6', 'modern-js'],
    },
  ]

  const categories = ['All', 'React', 'TypeScript', 'CSS', 'JavaScript', 'Tutorials']

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">All Posts</h1>
        
        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search posts..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-react-blue focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-react-blue focus:border-transparent">
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          
          <button className="flex items-center space-x-2 px-4 py-2 bg-react-blue text-white rounded-lg hover:bg-blue-600 transition-colors">
            <Plus className="h-4 w-4" />
            <span>New Post</span>
          </button>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <article key={post.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-react-blue bg-opacity-10 text-react-blue">
                  {post.category}
                </span>
                <span className="text-sm text-gray-500">{post.readTime}</span>
              </div>
              
              <h2 className="text-xl font-semibold text-gray-900 mb-3 hover:text-react-blue transition-colors">
                <a href={`/posts/${post.id}`}>
                  {post.title}
                </a>
              </h2>
              
              <p className="text-gray-600 mb-4 line-clamp-3">
                {post.excerpt}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800">
                    #{tag}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>{post.date}</span>
                <a 
                  href={`/posts/${post.id}`}
                  className="text-react-blue hover:text-blue-600 transition-colors"
                >
                  Read more →
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-12 flex justify-center">
        <nav className="flex items-center space-x-2">
          <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
            Previous
          </button>
          <button className="px-3 py-2 text-sm font-medium text-white bg-react-blue border border-transparent rounded-md">
            1
          </button>
          <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
            2
          </button>
          <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
            3
          </button>
          <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
            Next
          </button>
        </nav>
      </div>
    </div>
  )
}

export default PostsPage
