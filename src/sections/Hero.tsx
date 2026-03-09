import { Phone, MessageCircle, MapPin, Star, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: 'url(/elasalon.webp)' }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black"></div>

      <div className="container mx-auto px-4 py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-gold-300 via-rose-gold-400 to-rose-gold-300 mb-4 drop-shadow-[0_0_40px_rgba(232,165,152,0.6)] tracking-wide">
              ela's Glamour
            </h1>
            <p className="text-2xl md:text-3xl text-rose-gold-300 font-elegant mb-2 tracking-widest">
              SALON & SPA
            </p>
          </div>

          <p className="text-xl md:text-2xl text-rose-gold-200 font-light mb-4 animate-fade-in-delay">
            Color, estilo y cuidado profesional para resaltar tu mejor versión
          </p>

          <p className="text-lg text-rose-gold-100 mb-6 max-w-2xl mx-auto animate-fade-in-delay-2">
            Atención personalizada en Susúa Baja, Yauco. Agenda fácil por WhatsApp o llamada.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-8 text-sm md:text-base animate-fade-in-delay-3">
            <div className="flex items-center gap-2 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-full border border-rose-gold-600 shadow-lg shadow-rose-gold-900/30">
              <Star className="text-rose-gold-400 fill-rose-gold-400" size={18} />
              <span className="text-rose-gold-300 font-semibold">4.8★</span>
              <span className="text-rose-gold-200">Google • 39 reseñas</span>
            </div>
            <div className="flex items-center gap-2 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-full border border-rose-gold-600 shadow-lg shadow-rose-gold-900/30">
              <Star className="text-rose-gold-400 fill-rose-gold-400" size={18} />
              <span className="text-rose-gold-300 font-semibold">5/5</span>
              <span className="text-rose-gold-200">Facebook • 21 votos</span>
            </div>
            <div className="flex items-center gap-2 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-full border border-rose-gold-600 shadow-lg shadow-rose-gold-900/30">
              <span className="text-rose-gold-400 font-semibold">100%</span>
              <span className="text-rose-gold-200">recomendado • 20 reseñas</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mb-10 text-rose-gold-200 animate-fade-in-delay-3">
            <Clock size={18} className="text-rose-gold-400" />
            <span className="text-lg">Abierto hoy • Cierra a las 5:00 PM</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-delay-4">
            <a
              href="tel:+17872322075"
              className="group flex items-center gap-3 bg-rose-gold-600 text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-rose-gold-500 transition-all shadow-lg shadow-rose-gold-600/50 hover:shadow-xl hover:shadow-rose-gold-500/60 hover:scale-105 w-full sm:w-auto justify-center"
            >
              <Phone size={22} className="group-hover:rotate-12 transition-transform" />
              Llamar Ahora
            </a>

            <a
              href="https://wa.me/17872322075?text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20sacar%20una%20cita%20en%20ela's%20Glamour%20Salon%20%26%20Spa."
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 text-black px-8 py-4 rounded-full font-bold text-lg hover:from-rose-gold-400 hover:to-rose-gold-500 transition-all shadow-lg shadow-rose-gold-600/50 hover:shadow-xl hover:shadow-rose-gold-500/60 hover:scale-105 w-full sm:w-auto justify-center"
            >
              <MessageCircle size={22} className="group-hover:scale-110 transition-transform" />
              WhatsApp
            </a>

            <a
              href="https://maps.app.goo.gl/hnH6cJJyFN6vaeXS9"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 bg-black text-rose-gold-300 px-8 py-4 rounded-full font-bold text-lg hover:bg-rose-gold-900 transition-all shadow-lg shadow-rose-gold-900/50 hover:shadow-xl hover:shadow-rose-gold-800/60 hover:scale-105 border-2 border-rose-gold-600 w-full sm:w-auto justify-center"
            >
              <MapPin size={22} className="group-hover:bounce transition-transform" />
              Cómo Llegar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
