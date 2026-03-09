import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';

export default function Location() {
  return (
    <section id="ubicacion" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-rose-gold-400 mb-4">
            Nuestra Ubicación
          </h2>
          <p className="text-xl text-rose-gold-200 max-w-2xl mx-auto">
            Visítanos en Susúa Baja, Yauco
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative aspect-[21/9] w-full rounded-2xl overflow-hidden border-2 border-rose-gold-700 mb-8">
            <img
              src="/elaextfix.png"
              alt="ela's Glamour Salon & Spa en Yauco"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-center justify-center">
              <a
                href="https://maps.app.goo.gl/XPWuzBsed3eW1tNr5"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-rose-gold-600 text-black px-8 py-4 rounded-full font-bold hover:bg-rose-gold-500 transition-all shadow-xl shadow-rose-gold-600/50 hover:shadow-2xl hover:shadow-rose-gold-500/60 hover:scale-105"
              >
                <MapPin size={24} />
                Abrir en Google Maps
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-zinc-900 to-black p-6 rounded-2xl border border-rose-gold-700">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-rose-gold-500 to-rose-gold-600 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-rose-gold-600/40">
                  <MapPin size={24} className="text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-rose-gold-300 mb-2">Dirección</h3>
                  <p className="text-rose-gold-200 text-sm leading-relaxed">
                    Carr 121 km 13.3<br />
                    Sector Cuatro Calles<br />
                    Susúa Baja, Yauco<br />
                    Puerto Rico 00698
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-zinc-900 to-black p-6 rounded-2xl border border-rose-gold-700">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-rose-gold-500 to-rose-gold-600 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-rose-gold-600/40">
                  <Clock size={24} className="text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-rose-gold-300 mb-2">Horario</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-2 h-2 bg-rose-gold-400 rounded-full"></span>
                      <p className="text-rose-gold-400 font-semibold text-sm">Abierto hoy • 5:00 PM</p>
                    </div>
                    <div className="text-rose-gold-200 text-sm space-y-1">
                      <p>Lunes - Viernes</p>
                      <p className="font-semibold">9:00 AM - 5:00 PM</p>
                      <p className="mt-2">Sábado</p>
                      <p className="font-semibold">9:00 AM - 5:00 PM</p>
                      <p className="mt-2">Domingo: Cerrado</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-zinc-900 to-black p-6 rounded-2xl border border-rose-gold-700">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-rose-gold-500 to-rose-gold-600 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-rose-gold-600/40">
                  <Phone size={24} className="text-black" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-rose-gold-300 mb-3">Contacto</h3>
                  <div className="space-y-3">
                    <a
                      href="tel:+17872322075"
                      className="flex items-center gap-2 text-rose-gold-200 hover:text-rose-gold-400 transition-colors text-sm"
                    >
                      <Phone size={16} />
                      (787) 232-2075
                    </a>
                    <a
                      href="https://wa.me/17872322075?text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20sacar%20una%20cita%20en%20ela's%20Glamour%20Salon%20%26%20Spa."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-rose-gold-200 hover:text-rose-gold-400 transition-colors text-sm"
                    >
                      <MessageCircle size={16} />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
