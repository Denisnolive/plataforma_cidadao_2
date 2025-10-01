import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import Header from '@/components/Header.jsx'
import Footer from '@/components/Footer.jsx'
import ProjectCard from '@/components/ProjectCard.jsx'
import { 
  User, 
  MapPin, 
  Calendar, 
  Users, 
  FileText, 
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Share2,
  Mail,
  Phone
} from 'lucide-react'

const PoliticianProfile = () => {
  const [activeTab, setActiveTab] = useState('projects')

  // Dados mockados do político
  const politician = {
    id: 1,
    name: "Vereador João Silva",
    party: "Partido Democrático",
    position: "Vereador",
    city: "São Paulo - SP",
    photo: null,
    bio: "Vereador eleito em 2020, com foco em transporte público, meio ambiente e educação. Formado em Administração Pública pela USP.",
    contact: {
      email: "joao.silva@camara.sp.gov.br",
      phone: "(11) 3333-4444"
    },
    stats: {
      projects: 12,
      votes: 156,
      followers: 2340
    }
  }

  // Projetos do político
  const projects = [
    {
      id: 1,
      title: "Ampliação do transporte público",
      description: "Proposta para aumentar a frota de ônibus e criar novas linhas para atender bairros periféricos.",
      status: "Em tramitação",
      createdAt: "15/09/2024"
    },
    {
      id: 2,
      title: "Programa de reciclagem municipal",
      description: "Criação de pontos de coleta seletiva em todos os bairros da cidade.",
      status: "Aprovado",
      createdAt: "01/09/2024"
    },
    {
      id: 3,
      title: "Melhoria da iluminação pública",
      description: "Substituição de lâmpadas convencionais por LED em toda a cidade.",
      status: "Em votação",
      createdAt: "20/08/2024"
    }
  ]

  // Enquetes do político
  const polls = [
    {
      id: 1,
      question: "Você apoia mais verba para saúde pública?",
      options: [
        { text: "Sim", votes: 234, percentage: 78 },
        { text: "Não", votes: 66, percentage: 22 }
      ],
      totalVotes: 300,
      isActive: true
    },
    {
      id: 2,
      question: "Qual área deve ser prioridade no próximo orçamento?",
      options: [
        { text: "Educação", votes: 145, percentage: 45 },
        { text: "Saúde", votes: 98, percentage: 30 },
        { text: "Transporte", votes: 81, percentage: 25 }
      ],
      totalVotes: 324,
      isActive: true
    }
  ]

  // Interações recentes
  const interactions = [
    {
      id: 1,
      type: "comment",
      content: "Obrigado pelo apoio ao projeto de transporte público. Vamos continuar trabalhando juntos!",
      timestamp: "há 2 horas",
      likes: 12
    },
    {
      id: 2,
      type: "response",
      content: "Estamos analisando a proposta de iluminação da Praça Central. Em breve teremos novidades.",
      timestamp: "há 1 dia",
      likes: 8
    },
    {
      id: 3,
      type: "update",
      content: "Projeto de reciclagem foi aprovado! Agradecemos a todos que apoiaram esta iniciativa.",
      timestamp: "há 3 dias",
      likes: 45
    }
  ]

  const handleVotePoll = (pollId, optionIndex) => {
    console.log('Voting in poll:', pollId, 'option:', optionIndex)
    // Implementar lógica de votação
  }

  const handleFollow = () => {
    console.log('Following politician')
    // Implementar lógica de seguir
  }

  return (
    <div className="min-h-screen bg-light-gray">
      <Header />
      
      {/* Profile Header */}
      <section className="pt-24 pb-8 bg-white">
        <div className="main-container">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Photo and Basic Info */}
            <div className="flex flex-col items-center md:items-start">
              <div className="w-32 h-32 bg-gray-300 rounded-full flex items-center justify-center mb-4">
                {politician.photo ? (
                  <img src={politician.photo} alt={politician.name} className="w-full h-full rounded-full object-cover" />
                ) : (
                  <User className="h-16 w-16 text-gray-500" />
                )}
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-3xl font-montserrat font-bold text-dark mb-2">
                  {politician.name}
                </h1>
                <p className="text-lg font-roboto text-gray-600 mb-1">
                  {politician.position} • {politician.party}
                </p>
                <div className="flex items-center justify-center md:justify-start text-gray-500 mb-4">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{politician.city}</span>
                </div>
              </div>
            </div>

            {/* Stats and Actions */}
            <div className="flex-1">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-dark">{politician.stats.projects}</div>
                  <div className="text-sm text-gray-600">Projetos</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-dark">{politician.stats.votes}</div>
                  <div className="text-sm text-gray-600">Votos</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-dark">{politician.stats.followers}</div>
                  <div className="text-sm text-gray-600">Seguidores</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mb-6">
                <Button className="btn-primary" onClick={handleFollow}>
                  <Users className="h-4 w-4 mr-2" />
                  Seguir
                </Button>
                <Button variant="outline">
                  <Mail className="h-4 w-4 mr-2" />
                  Contato
                </Button>
                <Button variant="outline">
                  <Share2 className="h-4 w-4 mr-2" />
                  Compartilhar
                </Button>
              </div>

              <p className="font-roboto text-gray-700 leading-relaxed">
                {politician.bio}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="main-container">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('projects')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'projects'
                  ? 'border-primary-blue text-primary-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Projetos
            </button>
            <button
              onClick={() => setActiveTab('polls')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'polls'
                  ? 'border-primary-blue text-primary-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Enquetes
            </button>
            <button
              onClick={() => setActiveTab('interactions')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'interactions'
                  ? 'border-primary-blue text-primary-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Interações
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-8">
        <div className="main-container">
          {activeTab === 'projects' && (
            <div className="cards-grid">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  {...project}
                  author={politician.name}
                  authorParty={politician.party}
                  onViewDetails={(id) => console.log('View project:', id)}
                />
              ))}
            </div>
          )}

          {activeTab === 'polls' && (
            <div className="max-w-4xl mx-auto space-y-6">
              {polls.map((poll) => (
                <div key={poll.id} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                  <h3 className="font-montserrat font-semibold text-lg text-dark mb-4">
                    {poll.question}
                  </h3>
                  
                  <div className="space-y-3 mb-4">
                    {poll.options.map((option, index) => (
                      <div key={index} className="relative">
                        <button
                          onClick={() => handleVotePoll(poll.id, index)}
                          className="w-full text-left p-3 border border-gray-200 rounded-md hover:border-primary-blue transition-colors"
                        >
                          <div className="flex justify-between items-center">
                            <span className="font-roboto">{option.text}</span>
                            <span className="text-sm text-gray-500">
                              {option.votes} votos ({option.percentage}%)
                            </span>
                          </div>
                          <div className="mt-2 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-primary-blue h-2 rounded-full transition-all duration-300"
                              style={{ width: `${option.percentage}%` }}
                            />
                          </div>
                        </button>
                      </div>
                    ))}
                  </div>
                  
                  <p className="text-sm text-gray-500">
                    Total de votos: {poll.totalVotes}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'interactions' && (
            <div className="max-w-4xl mx-auto space-y-4">
              {interactions.map((interaction) => (
                <div key={interaction.id} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center mr-3">
                        <User className="h-5 w-5 text-gray-500" />
                      </div>
                      <div>
                        <p className="font-medium text-dark">{politician.name}</p>
                        <p className="text-sm text-gray-500">{interaction.timestamp}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      interaction.type === 'comment' ? 'bg-blue-100 text-blue-800' :
                      interaction.type === 'response' ? 'bg-green-100 text-green-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {interaction.type === 'comment' ? 'Comentário' :
                       interaction.type === 'response' ? 'Resposta' : 'Atualização'}
                    </span>
                  </div>
                  
                  <p className="font-roboto text-gray-700 mb-3">
                    {interaction.content}
                  </p>
                  
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center text-gray-500 hover:text-primary-blue transition-colors">
                      <ThumbsUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">{interaction.likes}</span>
                    </button>
                    <button className="flex items-center text-gray-500 hover:text-gray-700 transition-colors">
                      <MessageSquare className="h-4 w-4 mr-1" />
                      <span className="text-sm">Responder</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default PoliticianProfile

