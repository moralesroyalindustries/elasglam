import { useState } from 'react';
import { Phone, MessageCircle, Mail, Instagram, Facebook } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Crear mensaje para WhatsApp
    const whatsappMessage = `*Nuevo mensaje de contacto*%0A%0A*Nombre:* ${formData.name}%0A*Teléfono:* ${formData.phone}%0A*Servicio:* ${formData.service}%0A*Mensaje:* ${formData.message}`;

    // Abrir WhatsApp con el mensaje
    window.open(`https://wa.me/17872322075?text=${whatsappMessage}`, '_blank');

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', service: '', message: '' });
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contacto" className="py-20 bg-gradient-to-b from-zinc-900 to-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-rose-gold-400 mb-4">
            Contáctanos
          </h2>
          <p className="text-xl text-rose-gold-200 max-w-2xl mx-auto">
            Estamos listos para atenderte y responder tus preguntas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-rose-gold-300 mb-6">Formas de Contacto</h3>

            <a
              href="tel:+17872322075"
              className="flex items-center gap-4 bg-gradient-to-br from-zinc-900 to-black p-6 rounded-2xl border border-rose-gold-700 hover:border-rose-gold-500 transition-all hover:shadow-xl hover:shadow-rose-gold-600/30 group"
            >
              <div className="bg-gradient-to-br from-rose-gold-500 to-rose-gold-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg shadow-rose-gold-600/40">
                <Phone size={26} className="text-black" />
              </div>
              <div>
                <p className="text-rose-gold-400 text-sm">Llámanos</p>
                <p className="text-rose-gold-200 font-bold text-lg">(787) 232-2075</p>
              </div>
            </a>

            <a
              href="https://wa.me/17872322075?text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20sacar%20una%20cita%20en%20ela's%20Glamour%20Salon%20%26%20Spa."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-gradient-to-br from-zinc-900 to-black p-6 rounded-2xl border border-rose-gold-700 hover:border-rose-gold-500 transition-all hover:shadow-xl hover:shadow-rose-gold-600/30 group"
            >
              <div className="bg-gradient-to-br from-rose-gold-500 to-rose-gold-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg shadow-rose-gold-600/40">
                <MessageCircle size={26} className="text-black" />
              </div>
              <div>
                <p className="text-rose-gold-400 text-sm">Escríbenos por WhatsApp</p>
                <p className="text-rose-gold-200 font-bold text-lg">Vía más rápida</p>
              </div>
            </a>

            <a
              href="mailto:elasglamoursalonspa@gmail.com"
              className="flex items-center gap-4 bg-gradient-to-br from-zinc-900 to-black p-6 rounded-2xl border border-rose-gold-700 hover:border-rose-gold-500 transition-all hover:shadow-xl hover:shadow-rose-gold-600/30 group"
            >
              <div className="bg-gradient-to-br from-rose-gold-500 to-rose-gold-600 w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg shadow-rose-gold-600/40">
                <Mail size={26} className="text-black" />
              </div>
              <div>
                <p className="text-rose-gold-400 text-sm">Email</p>
                <p className="text-rose-gold-200 font-bold text-sm md:text-base break-all">elasglamoursalonspa@gmail.com</p>
              </div>
            </a>

            <div className="flex gap-4 pt-4">
              <a
                href="https://www.instagram.com/elasglamoursalonspa/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 text-black px-6 py-3 rounded-full font-semibold hover:from-rose-gold-400 hover:to-rose-gold-500 transition-all flex-1 shadow-lg shadow-rose-gold-600/40"
              >
                <Instagram size={20} />
                Instagram
              </a>
              <a
                href="https://www.facebook.com/elasglamour/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 text-black px-6 py-3 rounded-full font-semibold hover:from-rose-gold-400 hover:to-rose-gold-500 transition-all flex-1 shadow-lg shadow-rose-gold-600/40"
              >
                <Facebook size={20} />
                Facebook
              </a>
            </div>
          </div>

          <div className="bg-zinc-900 p-8 rounded-2xl border-2 border-rose-gold-700 shadow-lg">
            <h3 className="text-2xl font-bold text-rose-gold-300 mb-6">Envíanos un Mensaje</h3>

            {submitted ? (
              <div className="bg-zinc-800 border-2 border-rose-gold-600 rounded-xl p-6 text-center">
                <p className="text-rose-gold-400 font-bold mb-2">¡Gracias por contactarnos!</p>
                <p className="text-rose-gold-200 mb-4">Te contactaremos pronto.</p>
                <p className="text-sm text-rose-gold-300">
                  Para una respuesta más rápida, escríbenos por WhatsApp
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-rose-gold-300 mb-2 font-semibold">
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black border-2 border-rose-gold-700 rounded-xl text-rose-gold-100 focus:border-rose-gold-500 focus:outline-none transition-colors"
                    placeholder="Tu nombre completo"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-rose-gold-300 mb-2 font-semibold">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black border-2 border-rose-gold-700 rounded-xl text-rose-gold-100 focus:border-rose-gold-500 focus:outline-none transition-colors"
                    placeholder="(787) 000-0000"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-rose-gold-300 mb-2 font-semibold">
                    Servicio de Interés
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black border-2 border-rose-gold-700 rounded-xl text-rose-gold-100 focus:border-rose-gold-500 focus:outline-none transition-colors"
                  >
                    <option value="">Selecciona un servicio</option>
                    <option value="barberia">Barbería</option>
                    <option value="cabello">Cabello</option>
                    <option value="depilacion">Depilación</option>
                    <option value="estetica">Estética y Spa</option>
                    <option value="manos-pies">Manos y Pies</option>
                    <option value="maquillaje">Maquillaje</option>
                    <option value="pestanas-cejas">Pestañas / Cejas</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-rose-gold-300 mb-2 font-semibold">
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-black border-2 border-rose-gold-700 rounded-xl text-rose-gold-100 focus:border-rose-gold-500 focus:outline-none transition-colors resize-none"
                    placeholder="Cuéntanos qué necesitas..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-rose-gold-500 to-rose-gold-600 text-black px-6 py-4 rounded-xl font-bold text-lg hover:from-rose-gold-400 hover:to-rose-gold-500 transition-all shadow-lg shadow-rose-gold-600/50 hover:shadow-xl hover:shadow-rose-gold-500/60"
                >
                  Enviar Mensaje
                </button>

                <p className="text-sm text-rose-gold-300 text-center">
                  O escríbenos directamente por WhatsApp para una respuesta más rápida
                </p>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 text-center bg-gradient-to-br from-zinc-900 to-black p-8 rounded-2xl border-2 border-rose-gold-700 max-w-4xl mx-auto">
          <h3 className="text-xl font-bold text-rose-gold-300 mb-4">Información del Negocio</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-rose-gold-200">
            <div>
              <p className="font-semibold text-rose-gold-400">Nombre:</p>
              <p>ela's Glamour Salon & Spa</p>
            </div>
            <div>
              <p className="font-semibold text-rose-gold-400">Teléfono:</p>
              <p>(787) 232-2075</p>
            </div>
            <div className="md:col-span-2">
              <p className="font-semibold text-rose-gold-400">Dirección:</p>
              <p>PR-121 km 13.3, Susúa Baja, Yauco 00698, Puerto Rico</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
