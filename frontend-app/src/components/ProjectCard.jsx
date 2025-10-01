import { Button } from '@/components/ui/button.jsx'
import { User, Calendar, Eye } from 'lucide-react'

const ProjectCard = ({ 
  id,
  title, 
  description, 
  author = '',
  authorParty = '',
  status = 'Em tramitação',
  createdAt = '',
  onViewDetails 
}) => {
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'aprovado':
        return 'bg-green-100 text-green-800'
      case 'rejeitado':
        return 'bg-red-100 text-red-800'
      case 'em votação':
        return 'bg-yellow-100 text-yellow-800'
      case 'em tramitação':
      default:
        return 'bg-blue-100 text-blue-800'
    }
  }

  return (
    <div className="project-card">
      {/* Cabeçalho com status */}
      <div className="flex items-center justify-between mb-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
          {status}
        </span>
        {createdAt && (
          <div className="flex items-center text-gray-400 text-xs">
            <Calendar className="h-3 w-3 mr-1" />
            <span>{createdAt}</span>
          </div>
        )}
      </div>

      {/* Título */}
      <h3 className="font-montserrat font-semibold text-lg text-dark mb-2 line-clamp-2">
        {title}
      </h3>

      {/* Descrição */}
      <p className="font-roboto text-gray-600 text-sm mb-4 line-clamp-3">
        {description}
      </p>

      {/* Autor */}
      <div className="flex items-center mb-4 p-2 bg-gray-50 rounded-md">
        <User className="h-8 w-8 text-gray-400 mr-3" />
        <div>
          <p className="font-medium text-sm text-dark">{author}</p>
          {authorParty && (
            <p className="text-xs text-gray-500">{authorParty}</p>
          )}
        </div>
      </div>

      {/* Ações */}
      <div className="flex space-x-2">
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1"
          onClick={() => onViewDetails && onViewDetails(id)}
        >
          <Eye className="h-4 w-4 mr-1" />
          Ver projeto
        </Button>
        <Button 
          size="sm" 
          className="btn-primary"
          onClick={() => onViewDetails && onViewDetails(id)}
        >
          Acompanhar
        </Button>
      </div>
    </div>
  )
}

export default ProjectCard

