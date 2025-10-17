import { useState } from 'react'
import { chapters, councils } from '../data/mockData'
import { Council, Chapter as ChapterType } from '../types'
import { Users, TrendingUp, Heart, Calendar, ExternalLink, Instagram, Globe } from 'lucide-react'

const Chapter = () => {
  const [selectedCouncil, setSelectedCouncil] = useState<Council>('Panhellenic')
  const [selectedChapter, setSelectedChapter] = useState<ChapterType | null>(null)

  const filteredChapters = chapters.filter(ch => ch.council === selectedCouncil)

  return (
    <div className="space-y-8 animate-slide-in">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-3">
          <div className="p-3 bg-purple-100 rounded-full">
            <Users className="w-8 h-8 text-purple-600" />
          </div>
          <h1 className="text-5xl font-bold text-gray-800">Chapters</h1>
        </div>
        <p className="text-gray-600 text-lg">
          Explore Greek organizations at the University of Delaware
        </p>
      </div>

      {/* Council Selection */}
      <div className="greek-card">
        <h2 className="text-2xl font-semibold mb-4 text-purple-800">Select Organization Council</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {councils.map((council) => (
            <button
              key={council}
              onClick={() => {
                setSelectedCouncil(council)
                setSelectedChapter(null)
              }}
              className={`
                p-4 rounded-lg font-semibold transition-all duration-200 border-2
                ${selectedCouncil === council
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-purple-600 shadow-lg scale-105'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-purple-400 hover:shadow-md'
                }
              `}
            >
              {council}
            </button>
          ))}
        </div>
      </div>

      {/* Chapters Grid */}
      <div className="greek-card">
        <h2 className="text-2xl font-semibold mb-6 text-purple-800">
          {selectedCouncil} Chapters
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredChapters.length > 0 ? (
            filteredChapters.map((chapter) => (
              <button
                key={chapter.id}
                onClick={() => setSelectedChapter(chapter)}
                className={`
                  p-6 rounded-xl border-2 transition-all duration-200 text-left
                  ${selectedChapter?.id === chapter.id
                    ? 'border-purple-600 bg-purple-50 shadow-lg scale-105'
                    : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md'
                  }
                `}
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-800">{chapter.name}</h3>
                  <div className={`
                    flex items-center px-2 py-1 rounded-full text-xs font-semibold
                    ${chapter.rankChange > 0 ? 'bg-green-100 text-green-700' : 
                      chapter.rankChange < 0 ? 'bg-red-100 text-red-700' : 
                      'bg-gray-100 text-gray-700'}
                  `}>
                    <TrendingUp className={`w-3 h-3 mr-1 ${chapter.rankChange < 0 ? 'rotate-180' : ''}`} />
                    #{chapter.rank}
                  </div>
                </div>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    <span>{chapter.chapterSize} members</span>
                  </div>
                  <div className="flex items-center">
                    <Heart className="w-4 h-4 mr-2" />
                    <span>${chapter.philanthropyEarnings.toLocaleString()} raised</span>
                  </div>
                </div>
              </button>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500">
              <p className="text-lg">No chapters found for {selectedCouncil}</p>
            </div>
          )}
        </div>
      </div>

      {/* Chapter Details */}
      {selectedChapter && (
        <div className="greek-card animate-slide-in space-y-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">{selectedChapter.name}</h2>
              <p className="text-gray-600">Founded {selectedChapter.founded}</p>
            </div>
            <div className={`
              px-4 py-2 rounded-lg text-2xl font-bold
              ${selectedChapter.rankChange > 0 ? 'bg-green-100 text-green-700' : 
                selectedChapter.rankChange < 0 ? 'bg-red-100 text-red-700' : 
                'bg-gray-100 text-gray-700'}
            `}>
              Rank #{selectedChapter.rank}
            </div>
          </div>

          {/* History */}
          <div>
            <h3 className="text-xl font-semibold text-purple-800 mb-3">History</h3>
            <p className="text-gray-700 leading-relaxed">{selectedChapter.history}</p>
          </div>

          {/* Stats Grid */}
          <div>
            <h3 className="text-xl font-semibold text-purple-800 mb-4">Key Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <Users className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-800">{selectedChapter.chapterSize}</div>
                <div className="text-sm text-gray-600">Chapter Size</div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <Users className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-800">{selectedChapter.pcSize}</div>
                <div className="text-sm text-gray-600">PC Size</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <Users className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-800">{selectedChapter.alumniNetworkSize.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Alumni Network</div>
              </div>
              <div className="bg-pink-50 p-4 rounded-lg text-center">
                <Heart className="w-6 h-6 text-pink-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-800">${selectedChapter.philanthropyEarnings.toLocaleString()}</div>
                <div className="text-sm text-gray-600">Philanthropy</div>
              </div>
            </div>
          </div>

          {/* Philanthropy */}
          <div>
            <h3 className="text-xl font-semibold text-purple-800 mb-3">Philanthropy</h3>
            <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-lg border-2 border-pink-200">
              <div className="flex items-center space-x-3">
                <Heart className="w-8 h-8 text-pink-600" />
                <div>
                  <p className="text-lg font-semibold text-gray-800">{selectedChapter.philanthropy}</p>
                  <p className="text-gray-600">${selectedChapter.philanthropyEarnings.toLocaleString()} raised this year</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h3 className="text-xl font-semibold text-purple-800 mb-4">Recent Activity</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <Calendar className="w-5 h-5 text-blue-600 mb-2" />
                <div className="text-2xl font-bold text-gray-800">{selectedChapter.functionsLastWeek}</div>
                <div className="text-sm text-gray-600">Functions Last Week</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <Calendar className="w-5 h-5 text-yellow-600 mb-2" />
                <div className="text-2xl font-bold text-gray-800">{selectedChapter.dayFunctions}</div>
                <div className="text-sm text-gray-600">Day Functions</div>
              </div>
              <div className="bg-indigo-50 p-4 rounded-lg">
                <Calendar className="w-5 h-5 text-indigo-600 mb-2" />
                <div className="text-2xl font-bold text-gray-800">{selectedChapter.nightFunctions}</div>
                <div className="text-sm text-gray-600">Night Functions</div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          {(selectedChapter.instagram || selectedChapter.website) && (
            <div>
              <h3 className="text-xl font-semibold text-purple-800 mb-4">Connect</h3>
              <div className="flex flex-wrap gap-3">
                {selectedChapter.instagram && (
                  <a
                    href={`https://instagram.com/${selectedChapter.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all"
                  >
                    <Instagram className="w-5 h-5" />
                    <span>{selectedChapter.instagram}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {selectedChapter.website && (
                  <a
                    href={selectedChapter.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:shadow-lg transition-all"
                  >
                    <Globe className="w-5 h-5" />
                    <span>Website</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Chapter

