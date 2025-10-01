import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import Header from '@/components/Header.jsx'
import Footer from '@/components/Footer.jsx'
import ProblemCard from '@/components/ProblemCard.jsx'
import ProjectCard from '@/components/ProjectCard.jsx'
import { problemsAPI, getCurrentUser } from '@/lib/api.js'
import { 
  Plus, 
  Filter, 
  Search,
  TrendingUp,
  Clock,
  MapPin,
  Loader2
} from 'lucide-react'

const CityPage = ({ cityName = "São Paulo - SP" }) => {
  const [activeTab, setActiveTab] = useState('problems')
  const [sortBy, setSortBy] = useState('votes_count')
  const [problems, setProblems] = useState([])
  const [projects, setProjects] = useState([])
  const [stats, setStats] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  
  const currentUser = getCurrentUser()

  useEffect(() => {
    loadData()
  }, [activeTab, sortBy])

  const loadData = async () => {
    try {
      setLoading(true)
      setError(null)

      if (activeTab === 'problems') {
        // Carregar problemas
        const problemsResponse = await problemsAPI.getProblems({
          sort_by: sortBy,
          order: 'desc',
          per_page: 20,
          city: 'São Paulo'
        })
        setProblems(problemsResponse.problems || [])

        // Carregar estatísticas
        const statsResponse = await problemsAPI.getProblemsStats({
          city: 'São Paulo'
        })
        setStats(statsResponse.stats || {})
      } else {
        // Carregar projetos - temporariamente desabilitado
        // const projectsResponse = await projectsAPI.getProjects({
        //   per_page: 20
        // })
        setProjects([])
      }
    } catch (err) {
      console.error('Erro ao carregar dados:', err)
      setError('Erro ao carregar dados. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const handleVoteProblem = async (problemId) => {
    try {
      await problemsAPI.voteProblem(problemId, currentUser.id)
      // Recarregar dados para atualizar contadores
      loadData()
    } catch (err) {
      console.error('Erro ao votar:', err)
      alert('Erro ao votar. Tente novamente.')
    }
  }

  const handleViewDetails = (id) => {
    console.log('Viewing details for:', id)
    // Em uma aplicação real, navegaria para a página de detalhes
    alert(`Visualizando detalhes do item ${id}`)
  }

  const filteredProblems = problems.filter(problem =>
    problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    problem.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (error) {
    return (
      <div className="min-h-screen bg-light-gray">
        <Header cityName={cityName} showCityName={true} />
        <div className="pt-24 pb-16">
          <div className="main-container">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-red-600 mb-4">Erro</h2>
              <p className="text-gray-600 mb-4">{error}</p>
              <Button onClick={loadData} className="btn-primary">
                Tentar novamente
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-light-gray">
      <Header cityName={cityName} showCityName={true} />
      
      {/* City Header */}
      <section className="pt-24 pb-8 bg-white border-b border-gray-200">
        <div className="main-container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-montserrat font-bold text-dark mb-2">
                {cityName}
              </h1>
              <p className="font-roboto text-gray-600">
                Acompanhe os problemas e projetos da sua cidade
              </p>
            </div>
            <Button className="btn-primary">
              <Plus className="h-4 w-4 mr-2" />
              Novo Problema
            </Button>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="main-container">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('problems')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'problems'
                  ? 'border-primary-blue text-primary-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Problemas da população
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'projects'
                  ? 'border-primary-blue text-primary-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Projetos dos políticos
            </button>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-6 bg-white">
        <div className="main-container">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder={`Buscar ${activeTab === 'problems' ? 'problemas' : 'projetos'}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              />
            </div>

            {/* Sort */}
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-gray-700">Ordenar por:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              >
                {activeTab === 'problems' ? (
                  <>
                    <option value="votes_count">Mais votados</option>
                    <option value="created_at">Mais recentes</option>
                    <option value="comments_count">Mais comentados</option>
                  </>
                ) : (
                  <>
                    <option value="created_at">Mais recentes</option>
                    <option value="status">Status</option>
                  </>
                )}
              </select>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filtros
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-8">
        <div className="main-container">
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary-blue" />
              <span className="ml-2 text-gray-600">Carregando...</span>
            </div>
          ) : (
            <>
              {activeTab === 'problems' ? (
                <div>
                  {/* Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                          <MapPin className="h-5 w-5 text-red-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-dark">{stats.active_problems || 0}</p>
                          <p className="text-sm text-gray-600">Problemas ativos</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                          <TrendingUp className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-dark">{problems.reduce((sum, p) => sum + p.votes_count, 0)}</p>
                          <p className="text-sm text-gray-600">Total de apoios</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                          <Clock className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-dark">{stats.resolved_problems || 0}</p>
                          <p className="text-sm text-gray-600">Resolvidos este mês</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Problems Grid */}
                  {filteredProblems.length > 0 ? (
                    <div className="cards-grid">
                      {filteredProblems.map((problem) => (
                        <ProblemCard
                          key={problem.id}
                          id={problem.id}
                          title={problem.title}
                          description={problem.description}
                          votes={problem.votes_count}
                          comments={problem.comments_count}
                          location={problem.location}
                          createdAt={new Date(problem.created_at).toLocaleDateString('pt-BR')}
                          onVote={handleVoteProblem}
                          onViewDetails={handleViewDetails}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500">Nenhum problema encontrado.</p>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  {/* Projects Grid */}
                  {filteredProjects.length > 0 ? (
                    <div className="cards-grid">
                      {filteredProjects.map((project) => (
                        <ProjectCard
                          key={project.id}
                          id={project.id}
                          title={project.title}
                          description={project.description}
                          author={project.politician_name}
                          authorParty={project.politician_party}
                          status={project.status}
                          createdAt={new Date(project.created_at).toLocaleDateString('pt-BR')}
                          onViewDetails={handleViewDetails}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-gray-500">Nenhum projeto encontrado.</p>
                    </div>
                  )}
                </div>
              )}

              {/* Load More */}
              {(filteredProblems.length > 0 || filteredProjects.length > 0) && (
                <div className="text-center mt-12">
                  <Button variant="outline" size="lg">
                    Carregar mais
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default CityPage

