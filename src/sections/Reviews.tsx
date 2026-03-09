import { Star, MapPin, Quote } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const reviews = [
  {
    rating: 5,
    text: 'Excelente servicio y atención. Mi cabello quedó hermoso, el color exactamente como lo pedí. Totalmente recomendado.',
    author: 'Cliente Satisfecha',
    service: 'Coloración',
  },
  {
    rating: 5,
    text: 'El mejor salón de la zona. Ambiente limpio, profesional y acogedor. Siempre salgo feliz con mi nuevo look.',
    author: 'Cliente Frecuente',
    service: 'Corte y Estilo',
  },
  {
    rating: 5,
    text: 'Me encantó el tratamiento de keratina. Mi cabello quedó suave, brillante y sin frizz. Vale totalmente la pena.',
    author: 'Cliente Satisfecha',
    service: 'Tratamiento Capilar',
  },
  {
    rating: 5,
    text: 'Increíble experiencia. Me hicieron el peinado para mi boda y quedó perfecto. Profesionalismo de primera.',
    author: 'Novia Feliz',
    service: 'Peinado para Evento',
  },
  {
    rating: 5,
    text: 'Atención personalizada y de calidad. Las chicas son súper amables y profesionales. Es mi salón de confianza.',
    author: 'Cliente Leal',
    service: 'Servicios Múltiples',
  },
  {
    rating: 5,
    text: 'Ambiente elegante y relajante. Los productos que usan son de alta calidad. Siempre quedo satisfecha con el resultado.',
    author: 'Cliente Satisfecha',
    service: 'Spa y Tratamientos',
  },
];

export default function Reviews() {
  const { elementRef, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="resenas" className="py-20 bg-gradient-to-b from-black via-zinc-950 to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-40 right-20 w-80 h-80 bg-rose-gold-500 rounded-full blur-[130px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={elementRef}>
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-4">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-rose-gold-500 to-transparent mx-auto mb-6"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-gold-300 via-rose-gold-400 to-rose-gold-300 mb-6">
            Lo Que Dicen Nuestras Clientas
          </h2>
          <p className="text-xl text-rose-gold-200 max-w-2xl mx-auto mb-12 font-elegant">
            La satisfacción de nuestras clientas es nuestra mejor recomendación
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
            <div className="group bg-gradient-to-br from-zinc-900/80 to-black/80 backdrop-blur-sm px-8 py-5 rounded-2xl border border-rose-gold-700/50 shadow-lg shadow-rose-gold-900/30 hover:border-rose-gold-400 hover:shadow-xl hover:shadow-rose-gold-600/40 transition-all duration-500">
              <div className="flex items-center gap-3 mb-2">
                <Star className="text-rose-gold-400 fill-rose-gold-400 group-hover:scale-110 transition-transform" size={28} />
                <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-gold-300 to-rose-gold-400">4.8</span>
              </div>
              <p className="text-rose-gold-200 font-light">Google • 39 reseñas</p>
            </div>

            <div className="group bg-gradient-to-br from-zinc-900/80 to-black/80 backdrop-blur-sm px-8 py-5 rounded-2xl border border-rose-gold-700/50 shadow-lg shadow-rose-gold-900/30 hover:border-rose-gold-400 hover:shadow-xl hover:shadow-rose-gold-600/40 transition-all duration-500">
              <div className="flex items-center gap-3 mb-2">
                <Star className="text-rose-gold-400 fill-rose-gold-400 group-hover:scale-110 transition-transform" size={28} />
                <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-gold-300 to-rose-gold-400">5/5</span>
              </div>
              <p className="text-rose-gold-200 font-light">Facebook • 21 votos</p>
            </div>

            <div className="group bg-gradient-to-br from-zinc-900/80 to-black/80 backdrop-blur-sm px-8 py-5 rounded-2xl border border-rose-gold-700/50 shadow-lg shadow-rose-gold-900/30 hover:border-rose-gold-400 hover:shadow-xl hover:shadow-rose-gold-600/40 transition-all duration-500">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-gold-300 to-rose-gold-400">100%</span>
              </div>
              <p className="text-rose-gold-200 font-light">Recomendado • 20 reseñas</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reviews.map((review, index) => (
            <div
              key={index}
              className={`group relative bg-gradient-to-br from-zinc-900/80 to-black/80 p-8 rounded-2xl border border-rose-gold-700/50 hover:border-rose-gold-400 transition-all duration-500 hover:shadow-2xl hover:shadow-rose-gold-600/40 backdrop-blur-sm ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="absolute top-6 left-6 opacity-20 group-hover:opacity-30 transition-opacity">
                <Quote size={48} className="text-rose-gold-400" />
              </div>

              <div className="relative">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={18} className="text-rose-gold-400 fill-rose-gold-400 group-hover:scale-110 transition-transform" style={{ transitionDelay: `${i * 50}ms` }} />
                  ))}
                </div>
                <p className="text-rose-gold-200 mb-6 leading-relaxed font-elegant text-lg">
                  {review.text}
                </p>
                <div className="border-t border-rose-gold-800/50 pt-4">
                  <p className="text-rose-gold-300 font-semibold tracking-wide">{review.author}</p>
                  <p className="text-rose-gold-500 text-sm font-light mt-1">{review.service}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <a
            href="https://maps.app.goo.gl/hnH6cJJyFN6vaeXS9"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 text-black px-10 py-5 rounded-full font-bold text-lg hover:from-rose-gold-400 hover:to-rose-gold-500 transition-all shadow-2xl shadow-rose-gold-600/50 hover:shadow-rose-gold-500/70 hover:scale-105 tracking-wide"
          >
            <MapPin size={24} className="group-hover:scale-110 transition-transform" />
            VER UBICACIÓN Y MÁS RESEÑAS
          </a>
        </div>
      </div>
    </section>
  );
}
