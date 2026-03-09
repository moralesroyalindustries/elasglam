import { useEffect } from 'react';
import Header from './components/Header';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Services from './sections/Services';
import HowItWorks from './sections/HowItWorks';
import Gallery from './sections/Gallery';
import Reviews from './sections/Reviews';
import Spaces from './sections/Spaces';
import Location from './sections/Location';
import Contact from './sections/Contact';

function App() {
  useEffect(() => {
    document.title = "ela's Glamour Salon & Spa | Salón de Belleza en Yauco, PR";

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Salón de belleza y spa en Yauco. Color, estilo y cuidado profesional. Agenda por WhatsApp o llamada. 4.8★ en Google.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Salón de belleza y spa en Yauco. Color, estilo y cuidado profesional. Agenda por WhatsApp o llamada. 4.8★ en Google.';
      document.head.appendChild(meta);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      const metaOgTitle = document.createElement('meta');
      metaOgTitle.setAttribute('property', 'og:title');
      metaOgTitle.content = "ela's Glamour Salon & Spa | Salón de Belleza en Yauco, PR";
      document.head.appendChild(metaOgTitle);

      const metaOgDescription = document.createElement('meta');
      metaOgDescription.setAttribute('property', 'og:description');
      metaOgDescription.content = 'Salón de belleza y spa en Yauco. Color, estilo y cuidado profesional. Agenda por WhatsApp o llamada.';
      document.head.appendChild(metaOgDescription);

      const metaOgType = document.createElement('meta');
      metaOgType.setAttribute('property', 'og:type');
      metaOgType.content = 'website';
      document.head.appendChild(metaOgType);
    }

    const schemaData = {
      "@context": "https://schema.org",
      "@type": "BeautySalon",
      "name": "ela's Glamour Salon & Spa",
      "image": "/elasalon.webp",
      "description": "Salón de belleza y spa profesional en Yauco, Puerto Rico. Servicios de coloración, cortes, tratamientos capilares, manicure, pedicure y más.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "PR-121 km 13.3, Susúa Baja",
        "addressLocality": "Yauco",
        "addressRegion": "PR",
        "postalCode": "00698",
        "addressCountry": "PR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 18.0308,
        "longitude": -66.8519
      },
      "telephone": "+17872322075",
      "email": "elasglamoursalonspa@gmail.com",
      "url": window.location.href,
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:00",
          "closes": "17:00"
        }
      ],
      "priceRange": "$$",
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "39"
      },
      "sameAs": [
        "https://www.facebook.com/elasglamour/",
        "https://www.instagram.com/elasglamoursalonspa/"
      ]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);
  }, []);

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <Gallery />
        <Reviews />
        <Spaces />
        <Location />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
