import { BookOpen, FileText, Upload, Search } from 'lucide-react'

const Hero = () => {
  return (
    <div className="text-center py-12">
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-react-blue bg-opacity-10 rounded-full">
            <BookOpen className="h-12 w-12 text-react-blue" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Welcome to My
          <span className="text-react-blue"> Blog & Notes</span>
        </h1>
        
        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
          A personal space for organizing thoughts, sharing knowledge, and documenting my learning journey. 
          Upload your files, create posts, and build your digital knowledge base.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <div className="text-center">
            <p className="text-lg text-gray-600 mb-4">
              To add new content, simply create .md files in the <code className="bg-gray-100 px-2 py-1 rounded">content/</code> directory
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-react-blue text-white rounded-lg hover:bg-blue-600 transition-colors font-medium">
                <FileText className="h-5 w-5" />
                <span>Browse Posts</span>
              </button>
              
              <button className="flex items-center justify-center space-x-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                <Search className="h-5 w-5" />
                <span>Browse Notes</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
