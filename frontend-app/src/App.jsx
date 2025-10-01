import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

// Importar componentes
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './components/HomePage'
import CityPage from './components/CityPage'
import PoliticianProfile from './components/PoliticianProfile'
import PostProblem from './components/PostProblem'
import ProblemDetail from './components/ProblemDetail'
import Dashboard from './components/Dashboard'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/city" element={<CityPage />} />
            <Route path="/politician/:id" element={<PoliticianProfile />} />
            <Route path="/post-problem" element={<PostProblem />} />
            <Route path="/problem/:id" element={<ProblemDetail />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
