import { Link, useLocation } from 'react-router-dom'
import { Sparkles, Newspaper, User, Trophy, TrendingUp, Shield } from 'lucide-react'

const Navigation = () => {
  const location = useLocation()

  const navItems = [
    { 
      path: '/chapter', 
      label: 'Chapter', 
      icon: Shield,
      god: 'Athena',
      description: 'Wisdom & Strategy'
    },
    { 
      path: '/news', 
      label: 'News', 
      icon: Newspaper,
      god: 'Pheme',
      description: 'Goddess of Fame'
    },
    { 
      path: '/account', 
      label: 'Account', 
      icon: User,
      god: 'Apollo',
      description: 'Light & Truth'
    },
    { 
      path: '/rank', 
      label: 'Rank', 
      icon: Trophy,
      god: 'Zeus',
      description: 'King of Gods'
    },
    { 
      path: '/trends', 
      label: 'Trends', 
      icon: TrendingUp,
      god: 'Hermes',
      description: 'Messenger God'
    },
  ]

  return (
    <nav className="bg-white shadow-lg border-b-4 border-purple-600 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <Sparkles className="w-10 h-10 text-purple-600 group-hover:text-gold-500 transition-colors" />
              <div className="absolute inset-0 bg-purple-400 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-opacity"></div>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Greek Rush
              </h1>
              <p className="text-xs text-gray-500 font-sans">University of Delaware</p>
            </div>
          </Link>
          
          <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600">
            <span className="font-semibold">🏛️ Powered by the Gods</span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex justify-center space-x-1 pb-2 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  flex flex-col items-center px-4 py-3 rounded-lg transition-all duration-200 min-w-[100px]
                  ${isActive 
                    ? 'bg-gradient-to-b from-purple-600 to-blue-600 text-white shadow-lg scale-105' 
                    : 'hover:bg-purple-50 text-gray-700 hover:text-purple-600'
                  }
                `}
              >
                <Icon className={`w-6 h-6 mb-1 ${isActive ? 'animate-pulse' : ''}`} />
                <span className="font-semibold text-sm">{item.label}</span>
                <span className={`text-xs mt-0.5 ${isActive ? 'opacity-90' : 'text-gray-500'}`}>
                  {item.god}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

export default Navigation

