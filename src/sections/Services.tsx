import { useState } from 'react';
import { Scissors, Palette, Sparkles, Star, Hand, Smile, Droplet, ChevronDown, ChevronUp } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const services = [
  {
    icon: Scissors,
    title: 'Barbería',
    subServices: [
      'Corte clásico y moderno',
      'Diseño y perfilado de barba',
      'Fade (degradados)',
      'Trenzados',
    ],
  },
  {
    icon: Palette,
    title: 'Cabello',
    subServices: [
      'Balayage',
      'Cirugía capilar Dos Fios',
      'Coloración de cabello',
      'Cortes de cabello',
      'Highlights',
      'Keratina',
      'Peinados para eventos',
      'Retoque de color',
      'Secado y estilizado',
      'Tratamientos de hidratación profunda',
      'Tratamientos reconstructivos',
      'Trenzados',
    ],
  },
  {
    icon: Sparkles,
    title: 'Depilación',
    subServices: [
      'Depilación con cera',
      'Depilación de cejas',
      'Depilación corporal',
      'Depilación facial',
      'Depilación láser permanente',
      'Trenzados',
    ],
  },
  {
    icon: Droplet,
    title: 'Estética y Spa',
    subServices: [
      'Drenaje linfático',
      'Ditox iónico',
      'Exfoliación corporal',
      'Facial hidratante y rejuvenecedor',
      'Hydrafacial',
      'Limpieza facial profunda',
      'Maderoterapia',
      'Masajes relajantes',
      'Presoterapia infrarojo',
      'Radiofrecuencia fraccionada',
      'Tratamientos anti-edad',
      'Tratamientos faciales personalizados',
      'Tratamientos para acné',
      'Tratamientos reafirmantes',
      'Tratamientos reductores',
    ],
  },
  {
    icon: Hand,
    title: 'Manos y Pies',
    subServices: [
      'Diseño de uñas',
      'Esmalte en gel con lámpara',
      'Manicura clásica',
      'Manicura rusa',
      'Exfoliación y cuidado de pies',
      'Pedicura con gel',
      'Pedicura spa',
      'Tratamientos hidratantes para los pies',
    ],
  },
  {
    icon: Smile,
    title: 'Maquillaje',
    subServices: [
      'Maquillaje de novia',
      'Maquillaje para eventos',
      'Maquillaje para sesiones fotográficas',
      'Maquillaje profesional',
      'Maquillaje social o de gala',
    ],
  },
  {
    icon: Star,
    title: 'Pestañas / Cejas',
    subServices: [
      'Extensiones de pestañas clásicas',
      'Extensiones de pestañas híbridas',
      'Extensiones de pestañas volumen',
      'Laminado de cejas',
      'Powder brow',
      'Remoción de extensiones',
      'Retoque de extensiones',
      'Tinte de cejas',
    ],
  },
];

export default function Services() {
  const [expandedServices, setExpandedServices] = useState<number[]>([]);
  const { elementRef, isVisible } = useScrollAnimation(0.1);

  const toggleService = (index: number) => {
    setExpandedServices(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section id="servicios" className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black"></div>

      <div className="container mx-auto px-4 relative z-10" ref={elementRef}>
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-4">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-rose-gold-500 to-transparent mx-auto mb-6"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-gold-300 via-rose-gold-400 to-rose-gold-300 mb-6">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-rose-gold-200 max-w-2xl mx-auto font-elegant">
            Servicios profesionales de belleza diseñados para realzar tu estilo natural
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isExpanded = expandedServices.includes(index);

            return (
              <div
                key={index}
                className={`group bg-gradient-to-br from-zinc-900/80 to-black/80 rounded-2xl border border-rose-gold-700/50 hover:border-rose-gold-400 transition-all duration-500 hover:shadow-2xl hover:shadow-rose-gold-600/40 overflow-hidden backdrop-blur-sm ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-rose-gold-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="p-6 relative">
                  <div className="relative mb-4">
                    <div className="absolute inset-0 bg-gradient-to-br from-rose-gold-500 to-rose-gold-600 rounded-xl blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative bg-gradient-to-br from-rose-gold-500 to-rose-gold-600 w-16 h-16 rounded-xl flex items-center justify-center shadow-lg shadow-rose-gold-600/40 group-hover:scale-110 transition-transform duration-500">
                      <Icon size={32} className="text-black" strokeWidth={2.5} />
                    </div>
                  </div>

                  <h3 className="text-2xl font-serif font-bold text-rose-gold-300 mb-4 group-hover:text-rose-gold-200 transition-colors">
                    {service.title}
                  </h3>

                  <button
                    onClick={() => toggleService(index)}
                    className="flex items-center justify-between w-full text-rose-gold-400 hover:text-rose-gold-300 font-semibold transition-all mb-3 group/btn"
                  >
                    <span className="text-sm tracking-wide">VER DETALLES</span>
                    <div className="transform group-hover/btn:translate-x-1 transition-transform">
                      {isExpanded ? (
                        <ChevronUp size={20} />
                      ) : (
                        <ChevronDown size={20} />
                      )}
                    </div>
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <ul className="space-y-2.5 pt-4 border-t border-rose-gold-800/50">
                      {service.subServices.map((subService, subIndex) => (
                        <li
                          key={subIndex}
                          className="flex items-start gap-3 text-rose-gold-200 text-sm font-light hover:text-rose-gold-100 transition-colors"
                        >
                          <span className="text-rose-gold-500 mt-1 text-lg">◆</span>
                          <span>{subService}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 relative">
                  <a
                    href="https://wa.me/17872322075?text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20sacar%20una%20cita%20en%20ela's%20Glamour%20Salon%20%26%20Spa."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center text-rose-gold-400 hover:text-rose-gold-300 font-semibold transition-all text-sm tracking-wide"
                  >
                    SOLICITAR CITA
                    <span className="ml-2 transform group-hover/link:translate-x-2 transition-transform">→</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
