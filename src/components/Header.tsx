import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg shadow-rose-gold-500/20' : 'bg-black'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <img
                src="/elas_glamour_logo_clean.jpg"
                alt="ela's Glamour Salon & Spa"
                className="h-14 w-auto"
              />
            </button>

            <nav className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('servicios')} className="relative text-rose-gold-200 hover:text-rose-gold-400 transition-colors font-medium tracking-wide text-sm group">
                SERVICIOS
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-gold-400 to-rose-gold-500 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('galeria')} className="relative text-rose-gold-200 hover:text-rose-gold-400 transition-colors font-medium tracking-wide text-sm group">
                GALERÍA
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-gold-400 to-rose-gold-500 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('resenas')} className="relative text-rose-gold-200 hover:text-rose-gold-400 transition-colors font-medium tracking-wide text-sm group">
                RESEÑAS
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-gold-400 to-rose-gold-500 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('ubicacion')} className="relative text-rose-gold-200 hover:text-rose-gold-400 transition-colors font-medium tracking-wide text-sm group">
                UBICACIÓN
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-gold-400 to-rose-gold-500 group-hover:w-full transition-all duration-300"></span>
              </button>
              <button onClick={() => scrollToSection('contacto')} className="relative text-rose-gold-200 hover:text-rose-gold-400 transition-colors font-medium tracking-wide text-sm group">
                CONTACTO
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-rose-gold-400 to-rose-gold-500 group-hover:w-full transition-all duration-300"></span>
              </button>
              <a
                href="https://wa.me/17872322075?text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20sacar%20una%20cita%20en%20ela's%20Glamour%20Salon%20%26%20Spa."
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 text-black px-6 py-2.5 rounded-full font-bold hover:from-rose-gold-400 hover:to-rose-gold-500 transition-all shadow-md hover:shadow-lg hover:shadow-rose-gold-500/50 hover:scale-105 text-sm tracking-wide"
              >
                <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
                WHATSAPP
              </a>
            </nav>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-rose-gold-400 p-2"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-black/98 backdrop-blur-md border-t border-rose-gold-800">
            <nav className="container mx-auto px-4 py-6 flex flex-col space-y-4">
              <button onClick={() => scrollToSection('servicios')} className="text-rose-gold-200 hover:text-rose-gold-400 transition-colors text-left py-2">
                Servicios
              </button>
              <button onClick={() => scrollToSection('galeria')} className="text-rose-gold-200 hover:text-rose-gold-400 transition-colors text-left py-2">
                Galería
              </button>
              <button onClick={() => scrollToSection('resenas')} className="text-rose-gold-200 hover:text-rose-gold-400 transition-colors text-left py-2">
                Reseñas
              </button>
              <button onClick={() => scrollToSection('ubicacion')} className="text-rose-gold-200 hover:text-rose-gold-400 transition-colors text-left py-2">
                Ubicación
              </button>
              <button onClick={() => scrollToSection('contacto')} className="text-rose-gold-200 hover:text-rose-gold-400 transition-colors text-left py-2">
                Contacto
              </button>
              <a
                href="https://wa.me/17872322075?text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20sacar%20una%20cita%20en%20ela's%20Glamour%20Salon%20%26%20Spa."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 text-black px-6 py-3 rounded-full font-semibold hover:from-rose-gold-400 hover:to-rose-gold-500 transition-all shadow-md hover:shadow-rose-gold-500/50"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
