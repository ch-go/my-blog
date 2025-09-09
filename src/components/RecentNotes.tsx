import { FileText, Calendar, Folder, MoreVertical } from 'lucide-react'
import { MarkdownFile } from '@/lib/markdown'

interface RecentNotesProps {
  notes: MarkdownFile[]
}

const RecentNotes = ({ notes }: RecentNotesProps) => {
  const recentNotes = notes.slice(0, 5)

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Recent Notes</h2>
        <a 
          href="/notes" 
          className="text-sm text-react-blue hover:text-blue-600 transition-colors"
        >
          View all
        </a>
      </div>
      
      <div className="space-y-3">
        {recentNotes.map((note) => (
          <div 
            key={note.slug} 
            className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors group"
          >
            <div className="flex items-center space-x-3 flex-1 min-w-0">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-react-blue bg-opacity-10 rounded-lg flex items-center justify-center">
                  <FileText className="h-4 w-4 text-react-blue" />
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-gray-900 truncate group-hover:text-react-blue transition-colors">
                  <a href={`/content/${note.slug}`}>
                    {note.title}
                  </a>
                </h3>
                
                <div className="flex items-center space-x-3 mt-1">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                    {note.category}
                  </span>
                  <div className="flex items-center space-x-1 text-xs text-gray-500">
                    <Calendar className="h-3 w-3" />
                    <span>{formatDate(note.date)}</span>
                  </div>
                  <span className="text-xs text-gray-500">{Math.ceil(note.content.length / 1000)} KB</span>
                </div>
              </div>
            </div>
            
            <button className="flex-shrink-0 p-1 text-gray-400 hover:text-gray-600 transition-colors">
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div className="flex items-center space-x-2">
            <Folder className="h-4 w-4" />
            <span>Total notes: {recentNotes.length}</span>
          </div>
          <button className="text-react-blue hover:text-blue-600 transition-colors">
            + Add new note
          </button>
        </div>
      </div>
    </div>
  )
}

export default RecentNotes
