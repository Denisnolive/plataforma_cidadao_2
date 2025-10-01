import { useState } from 'react'
import '../../frontend/statis/css/App.css';

// Importar todas as páginas
import HomePage from './pages/HomePage.js'
import CityPage from './pages/CityPage.js'
import PoliticianProfile from './pages/PoliticianProfile.js'
import PostProblem from './pages/PostProblem.js'
import ProblemDetail from './pages/ProblemDetail.js'
import Dashboard from './pages/Dashboard.js'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />
      case 'city':
        return <CityPage />
      case 'politician':
        return <PoliticianProfile />
      case 'post-problem':
        return <PostProblem />
      case 'problem-detail':
        return <ProblemDetail />
      case 'dashboard':
        return <Dashboard />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="App">
      {/* Navigation for demo purposes */}
      <div className="fixed bottom-4 right-4 z-50">
        <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
          <h3 className="font-montserrat font-semibold text-sm mb-3 text-dark">
            Navegação Demo
          </h3>
          <div className="space-y-2">
            <button
              onClick={() => setCurrentPage('home')}
              className={`block w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                currentPage === 'home' 
                  ? 'bg-primary-blue text-white' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              🏠 Landing Page
            </button>
            <button
              onClick={() => setCurrentPage('city')}
              className={`block w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                currentPage === 'city' 
                  ? 'bg-primary-blue text-white' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              📍 Página da Cidade
            </button>
            <button
              onClick={() => setCurrentPage('politician')}
              className={`block w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                currentPage === 'politician' 
                  ? 'bg-primary-blue text-white' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              🧑‍🤝‍🧑 Perfil Político
            </button>
            <button
              onClick={() => setCurrentPage('post-problem')}
              className={`block w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                currentPage === 'post-problem' 
                  ? 'bg-primary-blue text-white' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              📝 Postar Problema
            </button>
            <button
              onClick={() => setCurrentPage('problem-detail')}
              className={`block w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                currentPage === 'problem-detail' 
                  ? 'bg-primary-blue text-white' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              💬 Detalhe Problema
            </button>
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`block w-full text-left px-3 py-2 text-sm rounded transition-colors ${
                currentPage === 'dashboard' 
                  ? 'bg-primary-blue text-white' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              📊 Dashboard
            </button>
          </div>
        </div>
      </div>

      {/* Render current page */}
      {renderPage()}
    </div>
  )
}

export default App
