import { Phone, Mail, MapPin, Instagram, Facebook, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-rose-gold-800 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-serif font-bold text-rose-gold-400 mb-4">
              ela's <span className="text-rose-gold-300">Glamour</span>
            </h3>
            <p className="text-rose-gold-200 mb-4">
              Salón de belleza y spa profesional en Yauco, Puerto Rico.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/elasglamoursalonspa/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose-gold-300 hover:text-rose-gold-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://www.facebook.com/elasglamour/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose-gold-300 hover:text-rose-gold-400 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-rose-gold-400 font-bold mb-4">Contacto</h4>
            <div className="space-y-3 text-rose-gold-200">
              <a href="tel:+17872322075" className="flex items-center gap-2 hover:text-rose-gold-400 transition-colors">
                <Phone size={16} />
                (787) 232-2075
              </a>
              <a href="mailto:elasglamoursalonspa@gmail.com" className="flex items-center gap-2 hover:text-rose-gold-400 transition-colors break-all">
                <Mail size={16} />
                elasglamoursalonspa@gmail.com
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-rose-gold-400 font-bold mb-4">Ubicación</h4>
            <div className="space-y-3 text-rose-gold-200">
              <a
                href="https://maps.app.goo.gl/hnH6cJJyFN6vaeXS9"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-rose-gold-400 transition-colors"
              >
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>
                  PR-121 km 13.3<br />
                  Susúa Baja, Yauco 00698
                </span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-rose-gold-400 font-bold mb-4">Horario</h4>
            <div className="space-y-2 text-rose-gold-200 text-sm">
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span className="text-rose-gold-400 font-semibold">Abierto hoy</span>
              </div>
              <p>Lun - Vie: 9:00 AM - 5:00 PM</p>
              <p>Sábado: 9:00 AM - 5:00 PM</p>
              <p>Domingo: Cerrado</p>
            </div>
          </div>
        </div>

        <div className="border-t border-rose-gold-800 pt-8 text-center">
          <p className="text-rose-gold-300 text-sm mb-4">
            Los resultados pueden variar según el tipo de cabello y condición.
          </p>
          <p className="text-rose-gold-400 text-sm">
            &copy; {new Date().getFullYear()} ela's Glamour Salon & Spa. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
