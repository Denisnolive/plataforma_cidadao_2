import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import Header from '@/components/Header.jsx'
import Footer from '@/components/Footer.jsx'
import { 
  ThumbsUp, 
  MessageCircle, 
  Share2, 
  MapPin, 
  Calendar, 
  User, 
  Flag,
  Send,
  Heart,
  Eye
} from 'lucide-react'

const ProblemDetail = () => {
  const [hasVoted, setHasVoted] = useState(false)
  const [newComment, setNewComment] = useState('')
  const [showAllComments, setShowAllComments] = useState(false)

  // Dados mockados do problema
  const problem = {
    id: 1,
    title: "Falta de iluminação na Praça Central",
    description: `A praça central da nossa cidade está sem iluminação há mais de 2 meses, causando grande insegurança para pedestres durante a noite. 

A situação se agravou após uma tempestade que danificou os postes de luz, e desde então não houve nenhuma ação por parte da prefeitura para resolver o problema.

Esta praça é muito utilizada pela comunidade, especialmente por famílias com crianças durante o dia e pessoas que fazem caminhada à noite. A falta de iluminação está impedindo o uso seguro do espaço e aumentando a sensação de insegurança na região.

Solicitamos urgentemente que a prefeitura tome as medidas necessárias para restaurar a iluminação e garantir a segurança de todos os cidadãos.`,
    author: "Maria Silva",
    location: "Praça Central - Centro, São Paulo",
    category: "Iluminação",
    urgency: "high",
    createdAt: "15/09/2024",
    updatedAt: "18/09/2024",
    votes: 127,
    comments: 23,
    views: 456,
    status: "Em análise",
    images: [
      "/api/placeholder/400/300",
      "/api/placeholder/400/300"
    ]
  }

  // Timeline de status (para projetos)
  const timeline = [
    {
      status: "Relatado",
      date: "15/09/2024",
      description: "Problema relatado pela comunidade",
      completed: true
    },
    {
      status: "Em análise",
      date: "18/09/2024", 
      description: "Prefeitura está analisando a situação",
      completed: true
    },
    {
      status: "Orçamento aprovado",
      date: "Pendente",
      description: "Aguardando aprovação do orçamento",
      completed: false
    },
    {
      status: "Em execução",
      date: "Pendente",
      description: "Início dos trabalhos de reparo",
      completed: false
    },
    {
      status: "Concluído",
      date: "Pendente",
      description: "Problema resolvido",
      completed: false
    }
  ]

  // Comentários mockados
  const comments = [
    {
      id: 1,
      author: "João Santos",
      content: "Realmente é um problema sério. Passo por lá todos os dias e está muito perigoso à noite.",
      createdAt: "há 2 dias",
      likes: 8,
      isLiked: false
    },
    {
      id: 2,
      author: "Ana Costa",
      content: "Já entrei em contato com o gabinete do vereador. Eles disseram que vão incluir na próxima reunião.",
      createdAt: "há 1 dia",
      likes: 12,
      isLiked: true
    },
    {
      id: 3,
      author: "Carlos Lima",
      content: "Minha filha tem medo de passar por lá. Precisamos resolver isso urgentemente!",
      createdAt: "há 18 horas",
      likes: 5,
      isLiked: false
    },
    {
      id: 4,
      author: "Prefeitura de São Paulo",
      content: "Informamos que o problema foi incluído na nossa agenda de prioridades. Estamos trabalhando para resolver o mais breve possível.",
      createdAt: "há 12 horas",
      likes: 15,
      isLiked: false,
      isOfficial: true
    }
  ]

  const handleVote = () => {
    setHasVoted(!hasVoted)
  }

  const handleSubmitComment = (e) => {
    e.preventDefault()
    if (newComment.trim()) {
      console.log('Submitting comment:', newComment)
      setNewComment('')
    }
  }

  const handleShare = () => {
    navigator.share({
      title: problem.title,
      text: problem.description,
      url: window.location.href
    }).catch(() => {
      // Fallback para copiar URL
      navigator.clipboard.writeText(window.location.href)
    })
  }

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getUrgencyLabel = (urgency) => {
    switch (urgency) {
      case 'high': return 'Alta'
      case 'medium': return 'Média'
      case 'low': return 'Baixa'
      default: return 'Não definida'
    }
  }

  return (
    <div className="min-h-screen bg-light-gray">
      <Header />
      
      {/* Content */}
      <section className="pt-24 pb-8">
        <div className="main-container">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="bg-white p-8 rounded-lg shadow-md mb-6">
              {/* Meta info */}
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getUrgencyColor(problem.urgency)}`}>
                  Urgência: {getUrgencyLabel(problem.urgency)}
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {problem.category}
                </span>
                <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                  {problem.status}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl font-montserrat font-bold text-dark mb-4">
                {problem.title}
              </h1>

              {/* Author and location */}
              <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6 text-gray-600">
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  <span>Por {problem.author}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>{problem.location}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>Criado em {problem.createdAt}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center text-gray-600">
                  <ThumbsUp className="h-4 w-4 mr-1" />
                  <span>{problem.votes} apoios</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MessageCircle className="h-4 w-4 mr-1" />
                  <span>{problem.comments} comentários</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Eye className="h-4 w-4 mr-1" />
                  <span>{problem.views} visualizações</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                <Button 
                  className={hasVoted ? "btn-success" : "btn-primary"}
                  onClick={handleVote}
                >
                  <ThumbsUp className="h-4 w-4 mr-2" />
                  {hasVoted ? 'Apoiado' : 'Apoiar'}
                </Button>
                <Button variant="outline" onClick={handleShare}>
                  <Share2 className="h-4 w-4 mr-2" />
                  Compartilhar
                </Button>
                <Button variant="outline">
                  <Flag className="h-4 w-4 mr-2" />
                  Reportar
                </Button>
              </div>
            </div>

            {/* Images */}
            {problem.images && problem.images.length > 0 && (
              <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <h2 className="text-xl font-montserrat font-semibold text-dark mb-4">
                  Fotos do problema
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {problem.images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`Foto ${index + 1}`}
                      className="w-full h-64 object-cover rounded-md border border-gray-200"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="bg-white p-8 rounded-lg shadow-md mb-6">
              <h2 className="text-xl font-montserrat font-semibold text-dark mb-4">
                Descrição
              </h2>
              <div className="font-roboto text-gray-700 leading-relaxed whitespace-pre-line">
                {problem.description}
              </div>
            </div>

            {/* Timeline */}
            <div className="bg-white p-8 rounded-lg shadow-md mb-6">
              <h2 className="text-xl font-montserrat font-semibold text-dark mb-6">
                Acompanhamento
              </h2>
              <div className="space-y-4">
                {timeline.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className={`w-4 h-4 rounded-full mt-1 mr-4 ${
                      item.completed ? 'bg-success-green' : 'bg-gray-300'
                    }`} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className={`font-medium ${
                          item.completed ? 'text-dark' : 'text-gray-500'
                        }`}>
                          {item.status}
                        </h3>
                        <span className="text-sm text-gray-500">{item.date}</span>
                      </div>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Comments */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-xl font-montserrat font-semibold text-dark mb-6">
                Comentários ({problem.comments})
              </h2>

              {/* Add comment */}
              <form onSubmit={handleSubmitComment} className="mb-8">
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-gray-500" />
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Adicione um comentário..."
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-blue focus:border-transparent resize-none"
                      rows={3}
                    />
                    <div className="flex justify-end mt-2">
                      <Button type="submit" size="sm" className="btn-primary">
                        <Send className="h-4 w-4 mr-2" />
                        Comentar
                      </Button>
                    </div>
                  </div>
                </div>
              </form>

              {/* Comments list */}
              <div className="space-y-6">
                {comments.slice(0, showAllComments ? comments.length : 3).map((comment) => (
                  <div key={comment.id} className="flex gap-3">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-gray-500" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-dark">{comment.author}</span>
                        {comment.isOfficial && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                            Oficial
                          </span>
                        )}
                        <span className="text-sm text-gray-500">{comment.createdAt}</span>
                      </div>
                      <p className="font-roboto text-gray-700 mb-2">{comment.content}</p>
                      <div className="flex items-center gap-4">
                        <button 
                          className={`flex items-center text-sm transition-colors ${
                            comment.isLiked ? 'text-red-600' : 'text-gray-500 hover:text-red-600'
                          }`}
                        >
                          <Heart className={`h-4 w-4 mr-1 ${comment.isLiked ? 'fill-current' : ''}`} />
                          {comment.likes}
                        </button>
                        <button className="text-sm text-gray-500 hover:text-primary-blue transition-colors">
                          Responder
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Show more comments */}
              {comments.length > 3 && (
                <div className="text-center mt-6">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowAllComments(!showAllComments)}
                  >
                    {showAllComments ? 'Ver menos' : `Ver todos os ${comments.length} comentários`}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default ProblemDetail

