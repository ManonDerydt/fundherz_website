import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import logo from '../../public/logo1.png'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl bg-white/90 backdrop-blur-xl rounded-full z-50 shadow-lg">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="justify-between flex items-center h-14 sm:h-16">
          <div className="flex items-center gap-1.5 sm:gap-2">
          
              <span className="text-sm sm:text-base font-medium text-black logo-black uppercase">Fundherz</span>
            </div>
          <div className="flex items-center gap-4 sm:gap-6 lg:gap-8">
          
            <div className="hidden lg:flex items-center gap-4 lg:gap-6">
              <a href="#histoire" className="text-black hover:text-gray-600 transition-colors text-sm">
              Notre approche
            </a>
              <a href="#fonctionnement" className="text-black hover:text-gray-600 transition-colors text-sm">
               Notre mission
              </a>
              <a href="#model" className="text-black hover:text-gray-600 transition-colors text-sm">
                Notre modèle
              </a>
              {/* <a href="#pricing" className="text-black hover:text-gray-600 transition-colors text-sm">
                Pricing
              </a>
              <a href="#team" className="text-black hover:text-gray-600 transition-colors text-sm">
                Equipe
              </a> */}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
          
            <a className="hidden lg:flex items-center gap-2 bg-fundherz-green hover:bg-fundherz-green-light text-black px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-sm font-medium transition-all duration-300"
            href="https://calendly.com/contact-fundherz/30min"
                target="_blank">
              Se lancer
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </a>

            <button
              className="lg:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white rounded-b-3xl">
          <div className="px-6 py-6 space-y-4">
            <a href="#histoire" className="block text-black hover:text-gray-600 transition-colors text-base py-2" onClick={() => setMobileMenuOpen(false)}>
              Notre 
            </a>
            <a href="#fonctionnement" className="block text-black hover:text-gray-600 transition-colors text-base py-2" onClick={() => setMobileMenuOpen(false)}>
              Notre mission
            </a>
            <a href="#model" className="block text-black hover:text-gray-600 transition-colors text-base py-2" onClick={() => setMobileMenuOpen(false)}>
              Notre modèle
            </a>
            {/* <a href="#pricing" className="block text-black hover:text-gray-600 transition-colors text-base py-2" onClick={() => setMobileMenuOpen(false)}>
              Pricing
            </a>
            <a href="#team" className="block text-black hover:text-gray-600 transition-colors text-base py-2" onClick={() => setMobileMenuOpen(false)}>
              Equipe
            </a> */}
          </div>
        </div>
      )}
    </nav>
  );
}
