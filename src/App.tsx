import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Chapter from './pages/Chapter'
import News from './pages/News'
import Account from './pages/Account'
import Rank from './pages/Rank'
import Trends from './pages/Trends'

function App() {
  return (
    <div className="min-h-screen greek-bg">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Rank />} />
          <Route path="/chapter" element={<Chapter />} />
          <Route path="/news" element={<News />} />
          <Route path="/account" element={<Account />} />
          <Route path="/rank" element={<Rank />} />
          <Route path="/trends" element={<Trends />} />
        </Routes>
      </main>
    </div>
  )
}

export default App

