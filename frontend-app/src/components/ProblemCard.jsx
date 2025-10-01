import { Button } from '@/components/ui/button.jsx'
import { ThumbsUp, MessageCircle, MapPin } from 'lucide-react'

const ProblemCard = ({ 
  id,
  title, 
  description, 
  votes = 0, 
  comments = 0,
  location = '',
  imageUrl = null,
  createdAt = '',
  onVote,
  onViewDetails 
}) => {
  return (
    <div className="problem-card">
      {/* Imagem se disponível */}
      {imageUrl && (
        <div className="mb-3">
          <img 
            src={imageUrl} 
            alt={title}
            className="w-full h-48 object-cover rounded-md"
          />
        </div>
      )}

      {/* Título */}
      <h3 className="font-montserrat font-semibold text-lg text-dark mb-2 line-clamp-2">
        {title}
      </h3>

      {/* Descrição */}
      <p className="font-roboto text-gray-600 text-sm mb-3 line-clamp-3">
        {description}
      </p>

      {/* Localização */}
      {location && (
        <div className="flex items-center text-gray-500 text-xs mb-3">
          <MapPin className="h-3 w-3 mr-1" />
          <span>{location}</span>
        </div>
      )}

      {/* Estatísticas */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          <div className="flex items-center">
            <ThumbsUp className="h-4 w-4 mr-1" />
            <span>{votes} apoios</span>
          </div>
          <div className="flex items-center">
            <MessageCircle className="h-4 w-4 mr-1" />
            <span>{comments} comentários</span>
          </div>
        </div>
        {createdAt && (
          <span className="text-xs text-gray-400">{createdAt}</span>
        )}
      </div>

      {/* Ações */}
      <div className="flex space-x-2">
        <Button 
          size="sm" 
          className="btn-success flex-1"
          onClick={() => onVote && onVote(id)}
        >
          <ThumbsUp className="h-4 w-4 mr-1" />
          Apoiar
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          className="flex-1"
          onClick={() => onViewDetails && onViewDetails(id)}
        >
          Ver detalhes
        </Button>
      </div>
    </div>
  )
}

export default ProblemCard

