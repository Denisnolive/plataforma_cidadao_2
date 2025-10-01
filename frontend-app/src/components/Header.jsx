import { Button } from '@/components/ui/button.jsx'
import { User, Menu } from 'lucide-react'

const Header = ({ cityName = null, showCityName = false }) => {
  return (
    <header className="header-fixed bg-white">
      <div className="main-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-montserrat font-bold text-primary-blue">
              Cidadão ↔ Político
            </h1>
            {showCityName && cityName && (
              <span className="ml-4 text-lg font-roboto text-gray-600">
                {cityName}
              </span>
            )}
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            <a href="/" className="text-gray-700 hover:text-primary-blue transition-colors">
              Início
            </a>
            <a href="/cidades" className="text-gray-700 hover:text-primary-blue transition-colors">
              Cidades
            </a>
            <a href="/sobre" className="text-gray-700 hover:text-primary-blue transition-colors">
              Sobre
            </a>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" className="hidden md:flex">
              Entrar
            </Button>
            <Button size="sm" className="btn-primary">
              Cadastrar
            </Button>
            
            {/* Mobile menu button */}
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

