import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MapPin, Users, MessageSquare, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Conectando Cidadãos e Políticos
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Uma plataforma democrática para reportar problemas, acompanhar projetos e 
            participar ativamente da política da sua cidade.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link to="/post-problem">Reportar Problema</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/city">Explorar Cidades</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Como Funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardHeader>
                <MapPin className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle>Escolha sua Cidade</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Selecione sua cidade e veja os problemas e projetos locais
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <MessageSquare className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Reporte Problemas</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Identifique e reporte problemas da sua comunidade
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>Conecte-se</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Interaja com políticos e outros cidadãos engajados
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-orange-600 mx-auto mb-4" />
                <CardTitle>Acompanhe Progresso</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Veja o andamento dos projetos e soluções implementadas
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Nossa Comunidade</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">1,234</div>
              <div className="text-gray-600">Problemas Reportados</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">567</div>
              <div className="text-gray-600">Problemas Resolvidos</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">89</div>
              <div className="text-gray-600">Políticos Ativos</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Pronto para Participar?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Junte-se à nossa comunidade e ajude a construir uma democracia mais participativa.
          </p>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
            <Link to="/post-problem">Começar Agora</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

export default HomePage
