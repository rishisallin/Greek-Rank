import { useState } from 'react'
import { newsItems } from '../data/mockData'
import { NewsItem } from '../types'
import { Newspaper, TrendingUp, Calendar, Tag, Bell, Filter } from 'lucide-react'

const News = () => {
  const [filter, setFilter] = useState<'all' | 'trending'>('all')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')

  const filteredNews = newsItems.filter((item) => {
    const matchesTrending = filter === 'all' || (filter === 'trending' && item.trending)
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter
    return matchesTrending && matchesCategory
  })

  const categories = ['all', 'chapter', 'philanthropy', 'event', 'announcement']

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      chapter: 'bg-blue-100 text-blue-700 border-blue-300',
      philanthropy: 'bg-pink-100 text-pink-700 border-pink-300',
      event: 'bg-purple-100 text-purple-700 border-purple-300',
      announcement: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    }
    return colors[category] || 'bg-gray-100 text-gray-700 border-gray-300'
  }

  return (
    <div className="space-y-8 animate-slide-in">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-3">
          <div className="p-3 bg-purple-100 rounded-full">
            <Newspaper className="w-8 h-8 text-purple-600" />
          </div>
          <h1 className="text-5xl font-bold text-gray-800">Greek News</h1>
        </div>
        <p className="text-gray-600 text-lg">
          Stay updated with the latest Greek life news at UD
        </p>
        <div className="flex items-center justify-center space-x-2 text-sm text-purple-600">
          <Bell className="w-4 h-4 animate-pulse" />
          <span className="font-semibold">Push notifications enabled for trending news</span>
        </div>
      </div>

      {/* Filters */}
      <div className="greek-card space-y-4">
        <div className="flex items-center space-x-2 text-lg font-semibold text-gray-700">
          <Filter className="w-5 h-5" />
          <span>Filters</span>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setFilter('all')}
            className={`
              px-4 py-2 rounded-lg font-semibold transition-all border-2
              ${filter === 'all'
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-purple-400'
              }
            `}
          >
            All News
          </button>
          <button
            onClick={() => setFilter('trending')}
            className={`
              px-4 py-2 rounded-lg font-semibold transition-all border-2 flex items-center space-x-2
              ${filter === 'trending'
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-purple-400'
              }
            `}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Trending</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setCategoryFilter(category)}
              className={`
                px-3 py-1 rounded-full text-sm font-medium transition-all border
                ${categoryFilter === category
                  ? getCategoryColor(category === 'all' ? 'chapter' : category).replace('100', '200')
                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                }
              `}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* News Feed */}
      <div className="space-y-4">
        {filteredNews.map((item) => (
          <div
            key={item.id}
            className={`
              greek-card hover:scale-[1.01] transition-all cursor-pointer
              ${item.trending ? 'border-l-4 border-l-purple-600 pulse-glow' : ''}
            `}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3 flex-1">
                {item.trending && (
                  <div className="bg-purple-600 text-white p-2 rounded-lg">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(item.date).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}</span>
                </div>
                
                <div className={`
                  flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold border
                  ${getCategoryColor(item.category)}
                `}>
                  <Tag className="w-3 h-3" />
                  <span>{item.category.toUpperCase()}</span>
                </div>
              </div>

              {item.trending && (
                <div className="flex items-center space-x-2 px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                  <span>TRENDING</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {filteredNews.length === 0 && (
          <div className="greek-card text-center py-12">
            <Newspaper className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No news items found matching your filters</p>
          </div>
        )}
      </div>

      {/* Coming Soon Banner */}
      <div className="greek-card bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold mb-2">🔔 Push Notifications Coming Soon!</h3>
            <p className="text-purple-100">
              Get instant alerts for breaking Greek news, chapter announcements, and UDANCE updates.
            </p>
          </div>
          <Bell className="w-12 h-12 opacity-50" />
        </div>
      </div>
    </div>
  )
}

export default News

