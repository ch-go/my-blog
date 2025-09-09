import { Search, Filter, Upload, File, Folder, Calendar, Download, MoreVertical } from 'lucide-react'

const FilesPage = () => {
  const files = [
    {
      id: 1,
      name: 'react-hooks-guide.pdf',
      type: 'pdf',
      size: '2.3 MB',
      category: 'Documents',
      lastModified: '2024-01-15',
      tags: ['react', 'hooks', 'guide'],
    },
    {
      id: 2,
      name: 'typescript-cheatsheet.md',
      type: 'markdown',
      size: '1.8 MB',
      category: 'Notes',
      lastModified: '2024-01-14',
      tags: ['typescript', 'cheatsheet', 'reference'],
    },
    {
      id: 3,
      name: 'css-grid-examples.zip',
      type: 'archive',
      size: '5.2 MB',
      category: 'Examples',
      lastModified: '2024-01-13',
      tags: ['css', 'grid', 'examples'],
    },
    {
      id: 4,
      name: 'nodejs-best-practices.docx',
      type: 'document',
      size: '3.1 MB',
      category: 'Documents',
      lastModified: '2024-01-12',
      tags: ['nodejs', 'best-practices', 'documentation'],
    },
    {
      id: 5,
      name: 'database-schema.sql',
      type: 'sql',
      size: '0.8 MB',
      category: 'Database',
      lastModified: '2024-01-11',
      tags: ['database', 'schema', 'sql'],
    },
    {
      id: 6,
      name: 'project-presentation.pptx',
      type: 'presentation',
      size: '8.7 MB',
      category: 'Presentations',
      lastModified: '2024-01-10',
      tags: ['presentation', 'project', 'slides'],
    },
  ]

  const categories = ['All', 'Documents', 'Notes', 'Examples', 'Database', 'Presentations']
  const fileTypes = ['All', 'PDF', 'Markdown', 'Archive', 'Document', 'SQL', 'Presentation']

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <File className="h-5 w-5 text-red-500" />
      case 'markdown':
        return <File className="h-5 w-5 text-blue-500" />
      case 'archive':
        return <File className="h-5 w-5 text-yellow-500" />
      case 'document':
        return <File className="h-5 w-5 text-green-500" />
      case 'sql':
        return <File className="h-5 w-5 text-purple-500" />
      case 'presentation':
        return <File className="h-5 w-5 text-orange-500" />
      default:
        return <File className="h-5 w-5 text-gray-500" />
    }
  }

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
        <h1 className="text-3xl font-bold text-gray-900 mb-4">File Manager</h1>
        
        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search files..."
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
          
          <div className="flex items-center space-x-2">
            <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-react-blue focus:border-transparent">
              {fileTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          
          <button className="flex items-center space-x-2 px-4 py-2 bg-react-blue text-white rounded-lg hover:bg-blue-600 transition-colors">
            <Upload className="h-4 w-4" />
            <span>Upload Files</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-react-blue bg-opacity-10 rounded-lg">
              <File className="h-6 w-6 text-react-blue" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Files</p>
              <p className="text-2xl font-bold text-gray-900">{files.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Folder className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Categories</p>
              <p className="text-2xl font-bold text-gray-900">{categories.length - 1}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">This Week</p>
              <p className="text-2xl font-bold text-gray-900">4</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Download className="h-6 w-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Size</p>
              <p className="text-2xl font-bold text-gray-900">21.9 MB</p>
            </div>
          </div>
        </div>
      </div>

      {/* Files Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {files.map((file) => (
          <div key={file.id} className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                {getFileIcon(file.type)}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 truncate">
                    {file.name}
                  </h3>
                  <p className="text-sm text-gray-500">{file.size}</p>
                </div>
              </div>
              
              <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  {file.category}
                </span>
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(file.lastModified)}</span>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {file.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800">
                    #{tag}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <button className="flex items-center space-x-1 text-sm text-react-blue hover:text-blue-600 transition-colors">
                  <Download className="h-4 w-4" />
                  <span>Download</span>
                </button>
                <button className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Area */}
      <div className="mt-12">
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-react-blue transition-colors">
          <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Files</h3>
          <p className="text-gray-500 mb-4">
            Drag and drop files here, or click to select files
          </p>
          <button className="px-4 py-2 bg-react-blue text-white rounded-lg hover:bg-blue-600 transition-colors">
            Choose Files
          </button>
        </div>
      </div>
    </div>
  )
}

export default FilesPage
