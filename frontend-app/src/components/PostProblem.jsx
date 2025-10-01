import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import Header from '@/components/Header.jsx'
import Footer from '@/components/Footer.jsx'
import { 
  Upload, 
  MapPin, 
  AlertCircle, 
  CheckCircle,
  X,
  Camera
} from 'lucide-react'

const PostProblem = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    category: '',
    urgency: 'medium'
  })
  const [selectedImages, setSelectedImages] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const categories = [
    'Infraestrutura',
    'Transporte',
    'Segurança',
    'Saúde',
    'Educação',
    'Meio Ambiente',
    'Iluminação',
    'Limpeza Urbana',
    'Outros'
  ]

  const urgencyLevels = [
    { value: 'low', label: 'Baixa', color: 'text-green-600' },
    { value: 'medium', label: 'Média', color: 'text-yellow-600' },
    { value: 'high', label: 'Alta', color: 'text-red-600' }
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    const newImages = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36).substr(2, 9)
    }))
    setSelectedImages(prev => [...prev, ...newImages].slice(0, 3)) // Máximo 3 imagens
  }

  const removeImage = (imageId) => {
    setSelectedImages(prev => prev.filter(img => img.id !== imageId))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simular envio
    setTimeout(() => {
      setIsSubmitting(false)
      setShowSuccess(true)
      // Reset form
      setFormData({
        title: '',
        description: '',
        location: '',
        category: '',
        urgency: 'medium'
      })
      setSelectedImages([])
    }, 2000)
  }

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-light-gray">
        <Header />
        <div className="pt-24 pb-16">
          <div className="main-container">
            <div className="max-w-2xl mx-auto text-center">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <CheckCircle className="h-16 w-16 text-success-green mx-auto mb-4" />
                <h1 className="text-3xl font-montserrat font-bold text-dark mb-4">
                  Problema enviado com sucesso!
                </h1>
                <p className="font-roboto text-gray-600 mb-6">
                  Seu problema foi registrado e já está disponível para que outros cidadãos possam apoiar. 
                  Você receberá notificações sobre atualizações.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    className="btn-primary"
                    onClick={() => setShowSuccess(false)}
                  >
                    Enviar outro problema
                  </Button>
                  <Button variant="outline">
                    Ver meu problema
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-light-gray">
      <Header />
      
      {/* Header */}
      <section className="pt-24 pb-8 bg-white">
        <div className="main-container">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-montserrat font-bold text-dark mb-4">
              Relatar Problema ou Ideia
            </h1>
            <p className="font-roboto text-gray-600">
              Conte-nos sobre um problema na sua cidade ou compartilhe uma ideia para melhorá-la. 
              Sua voz é importante para construir uma comunidade melhor.
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-8">
        <div className="main-container">
          <div className="max-w-4xl mx-auto">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
              {/* Título */}
              <div className="mb-6">
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  Título do problema *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Ex: Falta iluminação na praça central"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">
                  Seja claro e específico sobre o problema
                </p>
              </div>

              {/* Categoria e Urgência */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                    Categoria *
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                    required
                  >
                    <option value="">Selecione uma categoria</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="urgency" className="block text-sm font-medium text-gray-700 mb-2">
                    Nível de urgência
                  </label>
                  <select
                    id="urgency"
                    name="urgency"
                    value={formData.urgency}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                  >
                    {urgencyLevels.map((level) => (
                      <option key={level.value} value={level.value}>
                        {level.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Localização */}
              <div className="mb-6">
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                  Localização
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Ex: Rua das Flores, 123 - Centro"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  Informe o endereço ou ponto de referência
                </p>
              </div>

              {/* Descrição */}
              <div className="mb-6">
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição detalhada *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={6}
                  placeholder="Descreva o problema em detalhes. Inclua informações como quando começou, como afeta a comunidade, e qualquer contexto relevante..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-blue focus:border-transparent resize-none"
                  required
                />
                <p className="text-sm text-gray-500 mt-1">
                  Mínimo de 50 caracteres. Quanto mais detalhes, melhor!
                </p>
              </div>

              {/* Upload de Imagens */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fotos (opcional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-blue transition-colors">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label htmlFor="image-upload" className="cursor-pointer">
                    <Camera className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">
                      Clique para adicionar fotos ou arraste aqui
                    </p>
                    <p className="text-sm text-gray-500">
                      PNG, JPG até 5MB cada (máximo 3 fotos)
                    </p>
                  </label>
                </div>

                {/* Preview das imagens */}
                {selectedImages.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                    {selectedImages.map((image) => (
                      <div key={image.id} className="relative">
                        <img
                          src={image.preview}
                          alt="Preview"
                          className="w-full h-32 object-cover rounded-md border border-gray-200"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(image.id)}
                          className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Aviso */}
              <div className="bg-blue-50 border border-blue-200 rounded-md p-4 mb-6">
                <div className="flex">
                  <AlertCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-blue-800 mb-1">
                      Antes de enviar
                    </h3>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Verifique se o problema já não foi relatado</li>
                      <li>• Seja respeitoso e construtivo</li>
                      <li>• Evite informações pessoais desnecessárias</li>
                      <li>• Seu relato será público e poderá receber comentários</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Botões */}
              <div className="flex flex-col sm:flex-row gap-4 justify-end">
                <Button variant="outline" type="button">
                  Cancelar
                </Button>
                <Button 
                  type="submit" 
                  className="btn-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Enviar Problema
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default PostProblem

