import { useState } from 'react'
import { chapters } from '../data/mockData'
import { User, CheckCircle2, Calendar, Star, Award, TrendingUp, Heart } from 'lucide-react'

const Account = () => {
  const [votedThisWeek, setVotedThisWeek] = useState(false)
  const [selectedEvents, setSelectedEvents] = useState<string[]>([])
  const [eventRatings, setEventRatings] = useState<Record<string, number>>({})
  const [planningToRush, setPlanningToRush] = useState(false)
  const [selectedCouncil, setSelectedCouncil] = useState<string>('')

  const mockEvents = [
    { id: '1', name: 'Alpha Phi Mixer', chapter: 'Alpha Phi', date: 'Oct 14, 2025' },
    { id: '2', name: 'SAE Philanthropy Event', chapter: 'Sigma Alpha Epsilon', date: 'Oct 12, 2025' },
    { id: '3', name: 'Chi Omega Date Party', chapter: 'Chi Omega', date: 'Oct 15, 2025' },
    { id: '4', name: 'PiKA Brotherhood Dinner', chapter: 'Pi Kappa Alpha', date: 'Oct 13, 2025' },
  ]

  const toggleEvent = (eventId: string) => {
    setSelectedEvents(prev =>
      prev.includes(eventId)
        ? prev.filter(id => id !== eventId)
        : [...prev, eventId]
    )
  }

  const setRating = (eventId: string, rating: number) => {
    setEventRatings(prev => ({ ...prev, [eventId]: rating }))
  }

  const handleVote = () => {
    setVotedThisWeek(true)
    // In real app, this would submit to backend
  }

  return (
    <div className="space-y-8 animate-slide-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-3">
          <div className="p-3 bg-purple-100 rounded-full">
            <User className="w-8 h-8 text-purple-600" />
          </div>
          <h1 className="text-5xl font-bold text-gray-800">Account</h1>
        </div>
        <p className="text-gray-600 text-lg">
          Track your Greek life engagement at UD
        </p>
      </div>

      {/* Profile Section */}
      <div className="greek-card">
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
            JD
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">John Doe</h2>
            <p className="text-gray-600">john.doe@udel.edu</p>
            <div className="flex items-center space-x-2 mt-2">
              <Award className="w-4 h-4 text-gold-500" />
              <span className="text-sm font-semibold text-gold-600">Active Member</span>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Voting */}
      <div className="greek-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold text-purple-800">Weekly Chapter Vote</h2>
          {votedThisWeek && (
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-semibold">Voted!</span>
            </div>
          )}
        </div>
        
        {!votedThisWeek ? (
          <div className="space-y-4">
            <p className="text-gray-600">
              Vote for your favorite chapter this week to earn engagement points!
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {chapters.slice(0, 6).map((chapter) => (
                <button
                  key={chapter.id}
                  className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all text-left"
                >
                  <div className="font-semibold text-gray-800">{chapter.name}</div>
                  <div className="text-sm text-gray-500">{chapter.council}</div>
                </button>
              ))}
            </div>
            <button
              onClick={handleVote}
              className="greek-btn w-full"
            >
              Submit Vote
            </button>
          </div>
        ) : (
          <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 text-center">
            <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto mb-3" />
            <p className="text-green-700 font-semibold">
              Thank you for voting this week! Come back next week to vote again.
            </p>
          </div>
        )}
      </div>

      {/* Events Attended This Week */}
      <div className="greek-card">
        <h2 className="text-2xl font-semibold text-purple-800 mb-4">
          Events Attended This Week
        </h2>
        <p className="text-gray-600 mb-4">
          Select the events you attended and rate your experience!
        </p>

        <div className="space-y-3">
          {mockEvents.map((event) => {
            const isSelected = selectedEvents.includes(event.id)
            const rating = eventRatings[event.id] || 0

            return (
              <div
                key={event.id}
                className={`
                  border-2 rounded-lg p-4 transition-all
                  ${isSelected ? 'border-purple-500 bg-purple-50' : 'border-gray-200 bg-white'}
                `}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleEvent(event.id)}
                      className="mt-1 w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{event.name}</h3>
                      <p className="text-sm text-gray-600">{event.chapter}</p>
                      <div className="flex items-center space-x-2 mt-1 text-xs text-gray-500">
                        <Calendar className="w-3 h-3" />
                        <span>{event.date}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {isSelected && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm font-semibold text-gray-700 mb-2">Fun Rating:</p>
                    <div className="flex items-center space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setRating(event.id, star)}
                          className="transition-transform hover:scale-110"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= rating
                                ? 'fill-gold-500 text-gold-500'
                                : 'text-gray-300'
                            }`}
                          />
                        </button>
                      ))}
                      {rating > 0 && (
                        <span className="ml-2 text-sm font-semibold text-gold-600">
                          {rating}/5
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-6 bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <TrendingUp className="w-5 h-5 text-blue-600 mt-1" />
            <div>
              <p className="font-semibold text-blue-800">Engagement Stats</p>
              <p className="text-sm text-blue-600 mt-1">
                You've attended {selectedEvents.length} events this week! Keep it up!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Rush Now Section */}
      <div className="greek-card">
        <h2 className="text-2xl font-semibold text-purple-800 mb-4">
          Planning to Rush?
        </h2>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <input
              type="checkbox"
              checked={planningToRush}
              onChange={(e) => setPlanningToRush(e.target.checked)}
              className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
            />
            <label className="text-gray-700 font-medium">
              Yes, I'm planning to rush!
            </label>
          </div>

          {planningToRush && (
            <div className="space-y-4 animate-slide-in">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Select Council
                </label>
                <select
                  value={selectedCouncil}
                  onChange={(e) => setSelectedCouncil(e.target.value)}
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:ring focus:ring-purple-200"
                >
                  <option value="">Choose a council...</option>
                  <option value="Panhellenic">Panhellenic</option>
                  <option value="IFC">IFC</option>
                  <option value="Multicultural">Multicultural</option>
                  <option value="NPHC">NPHC</option>
                </select>
              </div>

              {selectedCouncil && (
                <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-6">
                  <h3 className="font-semibold text-purple-800 mb-3">
                    {selectedCouncil} Chapters
                  </h3>
                  <div className="space-y-2">
                    {chapters
                      .filter((ch) => ch.council === selectedCouncil)
                      .map((chapter) => (
                        <a
                          key={chapter.id}
                          href={chapter.instagram ? `https://instagram.com/${chapter.instagram.replace('@', '')}` : '#'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-3 bg-white rounded-lg hover:shadow-md transition-all"
                        >
                          <div>
                            <div className="font-semibold text-gray-800">{chapter.name}</div>
                            <div className="text-sm text-gray-600">
                              {chapter.chapterSize} members • {chapter.instagram}
                            </div>
                          </div>
                          <Heart className="w-5 h-5 text-pink-500" />
                        </a>
                      ))}
                  </div>
                  
                  <button className="greek-btn w-full mt-4">
                    View Trends Page →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Stats Summary */}
      <div className="greek-card bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <h2 className="text-2xl font-semibold mb-4">Your Engagement Summary</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold">{selectedEvents.length}</div>
            <div className="text-sm text-purple-100">Events This Week</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">{votedThisWeek ? '1' : '0'}</div>
            <div className="text-sm text-purple-100">Votes Cast</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">
              {Object.values(eventRatings).reduce((sum, rating) => sum + rating, 0)}
            </div>
            <div className="text-sm text-purple-100">Total Stars Given</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Account

