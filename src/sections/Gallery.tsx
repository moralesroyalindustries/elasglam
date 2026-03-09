import { Instagram } from 'lucide-react';
import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const galleryImages = [
  { src: '/serv3.jpeg', alt: 'Coloración balayage profesional' },
  { src: '/serv1.jpeg', alt: 'Estilizado de cabello cobrizo' },
  { src: '/serv7.jpeg', alt: 'Tratamiento facial con máscara' },
  { src: '/serv10.jpeg', alt: 'Manicura profesional con diseño' },
  { src: '/serv5.jpeg', alt: 'Maquillaje profesional' },
  { src: '/pedi.jpeg', alt: 'Pedicura con esmaltado' },
  { src: '/serv8.jpeg', alt: 'Corte de cabello rizado' },
  { src: '/serv6.jpeg', alt: 'Extensiones de pestañas' },
  { src: '/tren1.jpeg', alt: 'Trenzados profesionales' },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const { elementRef, isVisible } = useScrollAnimation(0.1);

  return (
    <section id="galeria" className="py-20 bg-gradient-to-b from-black via-zinc-950 to-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-rose-gold-500 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-rose-gold-600 rounded-full blur-[140px]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={elementRef}>
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block mb-4">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-rose-gold-500 to-transparent mx-auto mb-6"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-gold-300 via-rose-gold-400 to-rose-gold-300 mb-6">
            Galería
          </h2>
          <p className="text-xl text-rose-gold-200 max-w-2xl mx-auto font-elegant">
            Algunos de nuestros trabajos más recientes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-6xl mx-auto">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative aspect-square overflow-hidden rounded-2xl group cursor-pointer border-2 border-rose-gold-700/50 hover:border-rose-gold-400 transition-all duration-700 hover:shadow-2xl hover:shadow-rose-gold-500/40 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
              onClick={() => setSelectedImage(index)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-rose-gold-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-20">
                <p className="text-rose-gold-200 text-sm font-light text-center">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <a
            href="https://www.instagram.com/elasglamoursalonspa/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 text-black px-10 py-5 rounded-full font-bold text-lg hover:from-rose-gold-400 hover:to-rose-gold-500 transition-all shadow-2xl shadow-rose-gold-600/50 hover:shadow-rose-gold-500/70 hover:scale-105"
          >
            <Instagram size={24} className="group-hover:rotate-12 transition-transform" />
            <span className="tracking-wide">VER MÁS EN INSTAGRAM</span>
          </a>
        </div>
      </div>

      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-8 right-8 text-rose-gold-400 text-5xl hover:text-rose-gold-300 hover:rotate-90 transition-all duration-300 w-14 h-14 flex items-center justify-center"
          >
            ×
          </button>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 rounded-2xl blur-2xl opacity-20"></div>
            <img
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              className="relative max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
