import { Search, Filter, Plus, FileText, Calendar, Folder } from 'lucide-react'

const NotesPage = () => {
  const notes = [
    {
      id: 1,
      title: 'JavaScript Async Patterns',
      category: 'JavaScript',
      lastModified: '2024-01-15',
      size: '2.3 KB',
      tags: ['async', 'promises', 'javascript'],
    },
    {
      id: 2,
      title: 'React Performance Optimization',
      category: 'React',
      lastModified: '2024-01-14',
      size: '1.8 KB',
      tags: ['performance', 'react', 'optimization'],
    },
    {
      id: 3,
      title: 'CSS Custom Properties Guide',
      category: 'CSS',
      lastModified: '2024-01-13',
      size: '3.1 KB',
      tags: ['css', 'variables', 'custom-properties'],
    },
    {
      id: 4,
      title: 'Node.js Best Practices',
      category: 'Node.js',
      lastModified: '2024-01-12',
      size: '2.7 KB',
      tags: ['nodejs', 'best-practices', 'backend'],
    },
    {
      id: 5,
      title: 'Database Design Principles',
      category: 'Database',
      lastModified: '2024-01-11',
      size: '4.2 KB',
      tags: ['database', 'design', 'sql'],
    },
    {
      id: 6,
      title: 'Git Workflow Strategies',
      category: 'Git',
      lastModified: '2024-01-10',
      size: '2.1 KB',
      tags: ['git', 'workflow', 'version-control'],
    },
  ]

  const categories = ['All', 'JavaScript', 'React', 'CSS', 'Node.js', 'Database', 'Git']

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">All Notes</h1>
        
        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search notes..."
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
            <span>New Note</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-react-blue bg-opacity-10 rounded-lg">
              <FileText className="h-6 w-6 text-react-blue" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Notes</p>
              <p className="text-2xl font-bold text-gray-900">{notes.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Calendar className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">This Week</p>
              <p className="text-2xl font-bold text-gray-900">3</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Folder className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Categories</p>
              <p className="text-2xl font-bold text-gray-900">{categories.length - 1}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Notes List */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">All Notes</h2>
        </div>
        
        <div className="divide-y divide-gray-200">
          {notes.map((note) => (
            <div key={note.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1 min-w-0">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-react-blue bg-opacity-10 rounded-lg flex items-center justify-center">
                      <FileText className="h-5 w-5 text-react-blue" />
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-medium text-gray-900 hover:text-react-blue transition-colors">
                      <a href={`/notes/${note.id}`}>
                        {note.title}
                      </a>
                    </h3>
                    
                    <div className="flex items-center space-x-4 mt-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {note.category}
                      </span>
                      <div className="flex items-center space-x-1 text-sm text-gray-500">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(note.lastModified)}</span>
                      </div>
                      <span className="text-sm text-gray-500">{note.size}</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mt-3">
                      {note.tags.map((tag) => (
                        <span key={tag} className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default NotesPage
