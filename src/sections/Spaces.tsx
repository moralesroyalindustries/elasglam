import { Sparkles, Home, Flower2 } from 'lucide-react';

export default function Spaces() {
  const spaces = [
    {
      image: '/elaperf.jpg',
      title: 'Recepción Principal',
      description: 'Nuestra elegante área de recepción donde comenzará tu experiencia de belleza',
    },
    {
      image: '/elarep2.jpeg',
      title: 'Recepción de Área de Spa',
      description: 'Entrada exclusiva a nuestro santuario de relajación y bienestar',
    },
    {
      image: '/elasalon.webp',
      title: 'Salón Principal',
      description: 'Espacio amplio y moderno equipado con las mejores estaciones de trabajo',
    },
    {
      image: '/spac.jpeg',
      title: 'Área de Spa',
      description: 'Ambiente sereno diseñado especialmente para tu paz y renovación personal',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-black via-zinc-900 to-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-gold-900/10 via-transparent to-rose-gold-900/10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="text-rose-gold-400" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold text-rose-gold-300">
              Nuestro Espacio y Áreas de Servicios
            </h2>
            <Sparkles className="text-rose-gold-400" size={32} />
          </div>
          <p className="text-rose-gold-200 text-lg max-w-2xl mx-auto">
            Conoce nuestras instalaciones diseñadas para brindarte la mejor experiencia
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {spaces.map((space, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-rose-gold-700 hover:border-rose-gold-500 transition-all duration-500 hover:shadow-2xl hover:shadow-rose-gold-600/30 bg-gradient-to-br from-zinc-900 to-black"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={space.image}
                  alt={space.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-500"></div>

                <div className="absolute top-4 right-4 bg-gradient-to-br from-rose-gold-500 to-rose-gold-600 p-2 rounded-full shadow-lg shadow-rose-gold-600/50">
                  {index < 3 ? (
                    <Flower2 size={20} className="text-black" />
                  ) : (
                    <Home size={20} className="text-black" />
                  )}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-rose-gold-300 mb-2 group-hover:text-rose-gold-200 transition-colors">
                  {space.title}
                </h3>
                <p className="text-rose-gold-200/80 text-sm">
                  {space.description}
                </p>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-rose-gold-500 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-br from-zinc-900 to-black border border-rose-gold-700 rounded-2xl p-8 shadow-xl shadow-rose-gold-600/20">
            <p className="text-rose-gold-200 text-lg mb-4">
              Te invitamos a conocer nuestras instalaciones en persona
            </p>
            <a
              href="https://wa.me/17872322075?text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20sacar%20una%20cita%20en%20ela's%20Glamour%20Salon%20%26%20Spa."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 text-black px-8 py-3 rounded-full font-semibold hover:from-rose-gold-400 hover:to-rose-gold-500 transition-all shadow-lg hover:shadow-rose-gold-500/50 hover:scale-105"
            >
              <Sparkles size={20} />
              Agenda tu visita
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
