const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-16">
      <div className="main-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e descrição */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-montserrat font-bold text-primary-blue mb-4">
              Cidadão e Política
            </h3>
            <p className="font-roboto text-gray-300 mb-4">
              Conectando a populaçãopara uma democracia mais participativa e transparente.
            </p>
            <p className="font-roboto text-sm text-gray-400">
              © 2024 Cidadão ↔ Político. Todos os direitos reservados.
            </p>
          </div>

          {/* Links institucionais */}
          <div>
            <h4 className="font-montserrat font-semibold mb-4">Institucional</h4>
            <ul className="space-y-2 font-roboto text-sm">
              <li>
                <a href="/sobre" className="text-gray-300 hover:text-white transition-colors">
                  Sobre nós
                </a>
              </li>
              <li>
                <a href="/como-funciona" className="text-gray-300 hover:text-white transition-colors">
                  Como funciona
                </a>
              </li>
              <li>
                <a href="/termos" className="text-gray-300 hover:text-white transition-colors">
                  Termos de uso
                </a>
              </li>
              <li>
                <a href="/privacidade" className="text-gray-300 hover:text-white transition-colors">
                  Política de privacidade
                </a>
              </li>
            </ul>
          </div>

          {/* Suporte */}
          <div>
            <h4 className="font-montserrat font-semibold mb-4">Suporte</h4>
            <ul className="space-y-2 font-roboto text-sm">
              <li>
                <a href="/ajuda" className="text-gray-300 hover:text-white transition-colors">
                  Central de ajuda
                </a>
              </li>
              <li>
                <a href="/contato" className="text-gray-300 hover:text-white transition-colors">
                  Contato
                </a>
              </li>
              <li>
                <a href="/faq" className="text-gray-300 hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/feedback" className="text-gray-300 hover:text-white transition-colors">
                  Enviar feedback
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Linha divisória */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="font-roboto text-sm text-gray-400 mb-4 md:mb-0">
              Plataforma desenvolvida para fortalecer a democracia participativa
            </p>
            <div className="flex space-x-4">
              <a href="/api" className="text-gray-400 hover:text-white text-sm transition-colors">
                API
              </a>
              <a href="/desenvolvedores" className="text-gray-400 hover:text-white text-sm transition-colors">
                Desenvolvedores
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

