import { MessageCircle, Calendar, Sparkles } from 'lucide-react';

const steps = [
  {
    icon: MessageCircle,
    number: '01',
    title: 'Escríbenos o Llama',
    description: 'Contáctanos por WhatsApp al (787) 232-2075 o llámanos directamente. Estamos listos para atenderte.',
  },
  {
    icon: Calendar,
    number: '02',
    title: 'Te Orientamos',
    description: 'Conversamos sobre el servicio que necesitas y confirmamos la disponibilidad que mejor se ajuste a tu horario.',
  },
  {
    icon: Sparkles,
    number: '03',
    title: 'Experiencia Boutique',
    description: 'Llegas al salón y te recibimos con atención personalizada y profesional en un ambiente elegante y acogedor.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-gradient-to-b from-zinc-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-rose-gold-400 mb-4">
            Cómo Funciona
          </h2>
          <p className="text-xl text-rose-gold-200 max-w-2xl mx-auto">
            Agenda tu cita en 3 simples pasos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-20 left-1/2 w-full h-0.5 bg-gradient-to-r from-rose-gold-500 to-rose-gold-800/40"></div>
                )}
                <div className="text-center relative z-10">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-rose-gold-500 to-rose-gold-600 rounded-full mb-6 shadow-lg shadow-rose-gold-600/50">
                    <Icon size={36} className="text-black" />
                  </div>
                  <div className="text-6xl font-serif font-bold text-rose-gold-800/40 mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-2xl font-bold text-rose-gold-300 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-rose-gold-200 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://wa.me/17872322075?text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20sacar%20una%20cita%20en%20ela's%20Glamour%20Salon%20%26%20Spa."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 text-black px-8 py-4 rounded-full font-bold text-lg hover:from-rose-gold-400 hover:to-rose-gold-500 transition-all shadow-lg shadow-rose-gold-600/50 hover:shadow-xl hover:shadow-rose-gold-500/60 hover:scale-105"
          >
            <MessageCircle size={22} />
            Agenda Tu Cita Ahora
          </a>
        </div>
      </div>
    </section>
  );
}
