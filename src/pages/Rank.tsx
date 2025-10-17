import { useState } from 'react'
import { chapters, councils } from '../data/mockData'
import { Council } from '../types'
import { Trophy, TrendingUp, TrendingDown, Minus, Users, Heart, Calendar, Zap } from 'lucide-react'

const Rank = () => {
  const [selectedCouncil, setSelectedCouncil] = useState<Council>('Panhellenic')

  const filteredChapters = chapters
    .filter(ch => ch.council === selectedCouncil)
    .sort((a, b) => a.rank - b.rank)

  const getRankIcon = (rankChange: number) => {
    if (rankChange > 0) return <TrendingUp className="w-5 h-5 text-green-600" />
    if (rankChange < 0) return <TrendingDown className="w-5 h-5 text-red-600" />
    return <Minus className="w-5 h-5 text-gray-400" />
  }

  const getRankBadgeColor = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-br from-gold-400 to-gold-600 text-white'
    if (rank === 2) return 'bg-gradient-to-br from-gray-300 to-gray-400 text-gray-800'
    if (rank === 3) return 'bg-gradient-to-br from-orange-400 to-orange-600 text-white'
    return 'bg-gradient-to-br from-purple-100 to-purple-200 text-purple-800'
  }

  const getMomentumLabel = (rankChange: number) => {
    if (rankChange > 0) return { text: `+${rankChange}`, color: 'text-green-600', bg: 'bg-green-50' }
    if (rankChange < 0) return { text: rankChange.toString(), color: 'text-red-600', bg: 'bg-red-50' }
    return { text: '—', color: 'text-gray-500', bg: 'bg-gray-50' }
  }

  return (
    <div className="space-y-8 animate-slide-in">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-3">
          <div className="p-3 bg-gold-100 rounded-full">
            <Trophy className="w-8 h-8 text-gold-600" />
          </div>
          <h1 className="text-5xl font-bold text-gray-800">Rankings</h1>
        </div>
        <p className="text-gray-600 text-lg">
          See how chapters stack up across different councils
        </p>
        <div className="flex items-center justify-center space-x-2 text-sm">
          <Zap className="w-4 h-4 text-gold-500" />
          <span className="text-gray-600">Updated weekly • Powered by Zeus</span>
        </div>
      </div>

      {/* Council Selection */}
      <div className="greek-card">
        <h2 className="text-2xl font-semibold mb-4 text-purple-800">Select Council</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {councils.map((council) => (
            <button
              key={council}
              onClick={() => setSelectedCouncil(council)}
              className={`
                p-4 rounded-lg font-semibold transition-all duration-200 border-2
                ${selectedCouncil === council
                  ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white border-gold-600 shadow-lg scale-105'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-gold-400 hover:shadow-md'
                }
              `}
            >
              {council}
            </button>
          ))}
        </div>
      </div>

      {/* Rankings Table */}
      <div className="greek-card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-purple-800">
            {selectedCouncil} Rankings
          </h2>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <TrendingUp className="w-4 h-4" />
            <span>Week of Oct 14, 2025</span>
          </div>
        </div>

        {filteredChapters.length > 0 ? (
          <div className="space-y-3">
            {filteredChapters.map((chapter) => {
              const momentum = getMomentumLabel(chapter.rankChange)
              
              return (
                <div
                  key={chapter.id}
                  className={`
                    p-6 rounded-xl border-2 transition-all duration-300 hover:shadow-lg
                    ${chapter.rank <= 3 
                      ? 'border-gold-300 bg-gradient-to-r from-gold-50 to-yellow-50' 
                      : 'border-gray-200 bg-white hover:border-purple-300'
                    }
                  `}
                >
                  <div className="flex items-center justify-between">
                    {/* Rank & Name */}
                    <div className="flex items-center space-x-4 flex-1">
                      <div className={`
                        w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold shadow-lg
                        ${getRankBadgeColor(chapter.rank)}
                      `}>
                        {chapter.rank}
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-800">{chapter.name}</h3>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4" />
                            <span>{chapter.chapterSize}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Heart className="w-4 h-4" />
                            <span>${(chapter.philanthropyEarnings / 1000).toFixed(0)}k</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{chapter.functionsLastWeek} events</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Momentum */}
                    <div className="flex flex-col items-end space-y-2">
                      <div className={`
                        flex items-center space-x-2 px-4 py-2 rounded-full font-bold
                        ${momentum.bg} ${momentum.color}
                      `}>
                        {getRankIcon(chapter.rankChange)}
                        <span className="text-lg">{momentum.text}</span>
                      </div>
                      <span className="text-xs text-gray-500">vs. last week</span>
                    </div>
                  </div>

                  {/* Detailed Metrics */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-purple-600">{chapter.functionsLastWeek}</div>
                        <div className="text-xs text-gray-600">Functions</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-600">{chapter.dayFunctions}</div>
                        <div className="text-xs text-gray-600">Day Events</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-indigo-600">{chapter.nightFunctions}</div>
                        <div className="text-xs text-gray-600">Night Events</div>
                      </div>
                      <div className="text-center">
                        <div className="text-lg font-bold text-pink-600">{chapter.pcSize}</div>
                        <div className="text-xs text-gray-600">PC Size</div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-lg">No rankings available for {selectedCouncil}</p>
          </div>
        )}
      </div>

      {/* Ranking Methodology */}
      <div className="greek-card bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200">
        <h3 className="text-xl font-semibold text-purple-800 mb-4">📊 How Rankings Work</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div>
            <h4 className="font-semibold mb-2">Ranking Factors:</h4>
            <ul className="space-y-1 list-disc list-inside">
              <li>Weekly event activity (functions)</li>
              <li>Philanthropy contributions</li>
              <li>Chapter & PC size</li>
              <li>Community engagement</li>
              <li>Member participation</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Momentum Indicators:</h4>
            <ul className="space-y-1 list-disc list-inside">
              <li><span className="text-green-600 font-semibold">↑ Green</span> - Moving up in rankings</li>
              <li><span className="text-red-600 font-semibold">↓ Red</span> - Moving down in rankings</li>
              <li><span className="text-gray-600 font-semibold">— Gray</span> - No change from last week</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Top Performers Highlight */}
      {filteredChapters.length > 0 && (
        <div className="greek-card bg-gradient-to-r from-gold-500 to-gold-600 text-white">
          <div className="flex items-center space-x-4">
            <Trophy className="w-12 h-12" />
            <div>
              <h3 className="text-2xl font-bold">🏆 Top Performer</h3>
              <p className="text-gold-100 mt-1">
                Congratulations to <span className="font-bold">{filteredChapters[0]?.name}</span> for 
                leading {selectedCouncil} this week!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Rank

