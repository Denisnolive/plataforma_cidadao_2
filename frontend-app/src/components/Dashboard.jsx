import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import Header from '@/components/Header.jsx'
import Footer from '@/components/Footer.jsx'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { 
  TrendingUp, 
  Users, 
  MessageSquare, 
  FileText, 
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  Plus,
  Filter
} from 'lucide-react'

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('week')

  // Dados para o gráfico de problemas mais votados
  const problemsData = [
    { name: 'Iluminação Praça Central', votes: 127 },
    { name: 'Buraco Rua das Flores', votes: 89 },
    { name: 'Sinalização Escola', votes: 156 },
    { name: 'Limpeza Parque Municipal', votes: 73 },
    { name: 'Transporte Público', votes: 201 }
  ]

  // Dados para gráfico de categorias
  const categoriesData = [
    { name: 'Infraestrutura', value: 35, color: '#1E88E5' },
    { name: 'Transporte', value: 25, color: '#43A047' },
    { name: 'Segurança', value: 20, color: '#FF9800' },
    { name: 'Saúde', value: 12, color: '#9C27B0' },
    { name: 'Outros', value: 8, color: '#F44336' }
  ]

  // Estatísticas gerais
  const stats = [
    {
      title: 'Problemas Ativos',
      value: '47',
      change: '+12%',
      changeType: 'increase',
      icon: AlertCircle,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      title: 'Problemas Resolvidos',
      value: '23',
      change: '+8%',
      changeType: 'increase',
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Cidadãos Ativos',
      value: '1,234',
      change: '+15%',
      changeType: 'increase',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Engajamento',
      value: '89%',
      change: '+3%',
      changeType: 'increase',
      icon: TrendingUp,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ]

  // Enquetes ativas
  const activePolls = [
    {
      id: 1,
      question: 'Você apoia mais verba para saúde pública?',
      totalVotes: 456,
      endDate: '25/09/2024',
      status: 'active'
    },
    {
      id: 2,
      question: 'Qual área deve ser prioridade no orçamento?',
      totalVotes: 324,
      endDate: '30/09/2024',
      status: 'active'
    },
    {
      id: 3,
      question: 'Aprovação do projeto de ciclovias?',
      totalVotes: 789,
      endDate: '20/09/2024',
      status: 'ending_soon'
    }
  ]

  // Atividades recentes
  const recentActivities = [
    {
      id: 1,
      type: 'new_problem',
      description: 'Novo problema relatado: "Semáforo quebrado na Av. Principal"',
      time: 'há 15 min',
      user: 'Ana Silva'
    },
    {
      id: 2,
      type: 'problem_solved',
      description: 'Problema resolvido: "Iluminação da Praça Central"',
      time: 'há 1 hora',
      user: 'Prefeitura'
    },
    {
      id: 3,
      type: 'high_votes',
      description: 'Problema "Transporte Público" atingiu 200 apoios',
      time: 'há 2 horas',
      user: 'Sistema'
    },
    {
      id: 4,
      type: 'new_comment',
      description: 'Novo comentário em "Buraco na Rua das Flores"',
      time: 'há 3 horas',
      user: 'João Santos'
    }
  ]

  const getActivityIcon = (type) => {
    switch (type) {
      case 'new_problem': return AlertCircle
      case 'problem_solved': return CheckCircle
      case 'high_votes': return TrendingUp
      case 'new_comment': return MessageSquare
      default: return FileText
    }
  }

  const getActivityColor = (type) => {
    switch (type) {
      case 'new_problem': return 'text-red-600'
      case 'problem_solved': return 'text-green-600'
      case 'high_votes': return 'text-blue-600'
      case 'new_comment': return 'text-purple-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className="min-h-screen bg-light-gray">
      <Header />
      
      {/* Header */}
      <section className="pt-24 pb-8 bg-white border-b border-gray-200">
        <div className="main-container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-montserrat font-bold text-dark mb-2">
                Dashboard
              </h1>
              <p className="font-roboto text-gray-600">
                Visão geral da atividade na plataforma
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              >
                <option value="week">Última semana</option>
                <option value="month">Último mês</option>
                <option value="quarter">Último trimestre</option>
                <option value="year">Último ano</option>
              </select>
              <Button className="btn-primary">
                <Plus className="h-4 w-4 mr-2" />
                Nova Enquete
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="py-8">
        <div className="main-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <span className={`text-sm font-medium ${
                      stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-dark mb-1">{stat.value}</h3>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                </div>
              )
            })}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Problemas mais votados */}
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <h2 className="text-xl font-montserrat font-semibold text-dark mb-6">
                Problemas Mais Votados (Esta Semana)
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={problemsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="name" 
                    angle={-45}
                    textAnchor="end"
                    height={80}
                    fontSize={12}
                  />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="votes" fill="#1E88E5" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Categorias */}
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <h2 className="text-xl font-montserrat font-semibold text-dark mb-6">
                Problemas por Categoria
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoriesData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {categoriesData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Enquetes e Atividades */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Enquetes Ativas */}
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-montserrat font-semibold text-dark">
                  Enquetes Ativas
                </h2>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filtrar
                </Button>
              </div>
              
              <div className="space-y-4">
                {activePolls.map((poll) => (
                  <div key={poll.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-dark line-clamp-2">
                        {poll.question}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        poll.status === 'ending_soon' 
                          ? 'bg-yellow-100 text-yellow-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {poll.status === 'ending_soon' ? 'Encerrando' : 'Ativa'}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        <span>{poll.totalVotes} votos</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>Até {poll.endDate}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  Ver todas as enquetes
                </Button>
              </div>
            </div>

            {/* Atividades Recentes */}
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <h2 className="text-xl font-montserrat font-semibold text-dark mb-6">
                Atividades Recentes
              </h2>
              
              <div className="space-y-4">
                {recentActivities.map((activity) => {
                  const Icon = getActivityIcon(activity.type)
                  return (
                    <div key={activity.id} className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center`}>
                        <Icon className={`h-4 w-4 ${getActivityColor(activity.type)}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-dark line-clamp-2">
                          {activity.description}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-500">{activity.time}</span>
                          <span className="text-xs text-gray-400">•</span>
                          <span className="text-xs text-gray-500">{activity.user}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  Ver todas as atividades
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Dashboard

