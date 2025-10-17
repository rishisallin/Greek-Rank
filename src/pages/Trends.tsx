import { useState } from 'react'
import { chapters, councils } from '../data/mockData'
import { Council } from '../types'
import { TrendingUp, BarChart3, Activity, Calendar, Users, Heart, Zap } from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts'

const Trends = () => {
  const [selectedCouncil, setSelectedCouncil] = useState<Council>('Panhellenic')
  const [selectedMetric, setSelectedMetric] = useState<'functions' | 'philanthropy' | 'size'>('functions')

  const filteredChapters = chapters.filter(ch => ch.council === selectedCouncil)

  // Generate mock historical data for line chart
  const generateHistoricalData = () => {
    const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5']
    return weeks.map((week) => {
      const dataPoint: any = { week }
      filteredChapters.slice(0, 5).forEach((chapter) => {
        const baseValue = chapter.rank
        const variance = Math.random() * 3
        dataPoint[chapter.name] = Math.max(1, 12 - baseValue + variance)
      })
      return dataPoint
    })
  }

  const historicalData = generateHistoricalData()

  // Bar chart data for metrics comparison
  const getMetricData = () => {
    return filteredChapters.map((chapter) => ({
      name: chapter.name.split(' ').slice(-1)[0], // Shortened name
      functions: chapter.functionsLastWeek,
      dayFunctions: chapter.dayFunctions,
      nightFunctions: chapter.nightFunctions,
      philanthropy: chapter.philanthropyEarnings / 1000,
      chapterSize: chapter.chapterSize,
      pcSize: chapter.pcSize,
    }))
  }

  // Radar chart data for comprehensive comparison
  const getRadarData = () => {
    const metrics = ['Functions', 'Philanthropy', 'Chapter Size', 'PC Size', 'Day Events']
    return metrics.map((metric) => {
      const dataPoint: any = { metric }
      filteredChapters.slice(0, 3).forEach((chapter) => {
        let value = 0
        switch (metric) {
          case 'Functions':
            value = chapter.functionsLastWeek * 10
            break
          case 'Philanthropy':
            value = (chapter.philanthropyEarnings / 1000)
            break
          case 'Chapter Size':
            value = chapter.chapterSize / 2
            break
          case 'PC Size':
            value = chapter.pcSize
            break
          case 'Day Events':
            value = chapter.dayFunctions * 15
            break
        }
        dataPoint[chapter.name] = value
      })
      return dataPoint
    })
  }

  const colors = ['#9333ea', '#3b82f6', '#ec4899', '#f59e0b', '#10b981']

  return (
    <div className="space-y-8 animate-slide-in">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-3">
          <div className="p-3 bg-purple-100 rounded-full">
            <Activity className="w-8 h-8 text-purple-600" />
          </div>
          <h1 className="text-5xl font-bold text-gray-800">Trends</h1>
        </div>
        <p className="text-gray-600 text-lg">
          Analyze chapter performance trends and comparisons
        </p>
        <div className="flex items-center justify-center space-x-2 text-sm">
          <Zap className="w-4 h-4 text-purple-500" />
          <span className="text-gray-600">Real-time analytics • Powered by Hermes</span>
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

      {/* Metric Selection */}
      <div className="greek-card">
        <h2 className="text-2xl font-semibold mb-4 text-purple-800">Compare Metrics</h2>
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => setSelectedMetric('functions')}
            className={`
              p-4 rounded-lg font-semibold transition-all border-2 flex items-center justify-center space-x-2
              ${selectedMetric === 'functions'
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-purple-400'
              }
            `}
          >
            <Calendar className="w-5 h-5" />
            <span>Functions</span>
          </button>
          <button
            onClick={() => setSelectedMetric('philanthropy')}
            className={`
              p-4 rounded-lg font-semibold transition-all border-2 flex items-center justify-center space-x-2
              ${selectedMetric === 'philanthropy'
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-purple-400'
              }
            `}
          >
            <Heart className="w-5 h-5" />
            <span>Philanthropy</span>
          </button>
          <button
            onClick={() => setSelectedMetric('size')}
            className={`
              p-4 rounded-lg font-semibold transition-all border-2 flex items-center justify-center space-x-2
              ${selectedMetric === 'size'
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-purple-400'
              }
            `}
          >
            <Users className="w-5 h-5" />
            <span>Size</span>
          </button>
        </div>
      </div>

      {/* Rank Trend Over Time */}
      {filteredChapters.length > 0 && (
        <div className="greek-card">
          <div className="flex items-center space-x-3 mb-6">
            <TrendingUp className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-semibold text-purple-800">
              Ranking Trends (Last 5 Weeks)
            </h2>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicalData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis label={{ value: 'Rank Score', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                {filteredChapters.slice(0, 5).map((chapter, index) => (
                  <Line
                    key={chapter.id}
                    type="monotone"
                    dataKey={chapter.name}
                    stroke={colors[index]}
                    strokeWidth={2}
                    dot={{ r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Metric Comparison Bar Chart */}
      {filteredChapters.length > 0 && (
        <div className="greek-card">
          <div className="flex items-center space-x-3 mb-6">
            <BarChart3 className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-semibold text-purple-800">
              {selectedMetric === 'functions' && 'Functions Comparison'}
              {selectedMetric === 'philanthropy' && 'Philanthropy Earnings ($k)'}
              {selectedMetric === 'size' && 'Chapter & PC Size'}
            </h2>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={getMetricData()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                {selectedMetric === 'functions' && (
                  <>
                    <Bar dataKey="dayFunctions" fill="#fbbf24" name="Day Functions" />
                    <Bar dataKey="nightFunctions" fill="#6366f1" name="Night Functions" />
                  </>
                )}
                {selectedMetric === 'philanthropy' && (
                  <Bar dataKey="philanthropy" fill="#ec4899" name="Philanthropy ($k)" />
                )}
                {selectedMetric === 'size' && (
                  <>
                    <Bar dataKey="chapterSize" fill="#9333ea" name="Chapter Size" />
                    <Bar dataKey="pcSize" fill="#3b82f6" name="PC Size" />
                  </>
                )}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Comprehensive Radar Comparison */}
      {filteredChapters.length >= 3 && (
        <div className="greek-card">
          <div className="flex items-center space-x-3 mb-6">
            <Activity className="w-6 h-6 text-purple-600" />
            <h2 className="text-2xl font-semibold text-purple-800">
              Multi-Metric Comparison (Top 3)
            </h2>
          </div>
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={getRadarData()}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" />
                <PolarRadiusAxis />
                <Tooltip />
                <Legend />
                {filteredChapters.slice(0, 3).map((chapter, index) => (
                  <Radar
                    key={chapter.id}
                    name={chapter.name}
                    dataKey={chapter.name}
                    stroke={colors[index]}
                    fill={colors[index]}
                    fillOpacity={0.3}
                  />
                ))}
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Quick Stats Grid */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="greek-card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <Calendar className="w-8 h-8 mb-3" />
          <div className="text-3xl font-bold">
            {filteredChapters.reduce((sum, ch) => sum + ch.functionsLastWeek, 0)}
          </div>
          <div className="text-purple-100">Total Functions This Week</div>
        </div>

        <div className="greek-card bg-gradient-to-br from-pink-500 to-pink-600 text-white">
          <Heart className="w-8 h-8 mb-3" />
          <div className="text-3xl font-bold">
            ${(filteredChapters.reduce((sum, ch) => sum + ch.philanthropyEarnings, 0) / 1000).toFixed(0)}k
          </div>
          <div className="text-pink-100">Total Philanthropy Raised</div>
        </div>

        <div className="greek-card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <Users className="w-8 h-8 mb-3" />
          <div className="text-3xl font-bold">
            {filteredChapters.reduce((sum, ch) => sum + ch.chapterSize, 0)}
          </div>
          <div className="text-blue-100">Total Members</div>
        </div>
      </div>

      {/* Insights */}
      <div className="greek-card bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200">
        <h3 className="text-xl font-semibold text-purple-800 mb-4">💡 Trend Insights</h3>
        <div className="space-y-2 text-gray-700">
          {filteredChapters.length > 0 && (
            <>
              <p>
                • <span className="font-semibold">{filteredChapters[0]?.name}</span> leads with the 
                highest rank in {selectedCouncil}
              </p>
              <p>
                • Most active week with {Math.max(...filteredChapters.map(ch => ch.functionsLastWeek))} functions 
                from a single chapter
              </p>
              <p>
                • Total of ${(filteredChapters.reduce((sum, ch) => sum + ch.philanthropyEarnings, 0) / 1000).toFixed(0)}k 
                raised for philanthropy this semester
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Trends

