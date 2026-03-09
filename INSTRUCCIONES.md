# Ela's Glamour Salon & Spa - Instrucciones de Edición

## Información General

Este sitio web fue creado para Ela's Glamour Salon & Spa en Yauco, Puerto Rico. Es un sitio moderno, responsive y optimizado para dispositivos móviles.

## Cómo Editar el Contenido

### 1. Información de Contacto

Para cambiar teléfono, email, dirección o redes sociales, busca y reemplaza en todos los archivos:

**Teléfono:** `(787) 232-2075` o `+17872322075`
**Email:** `elasglamoursalonspa@gmail.com`
**Dirección:** `PR-121 km 13.3, Susúa Baja, Yauco 00698`

**Archivos a modificar:**
- `src/sections/Hero.tsx`
- `src/sections/Contact.tsx`
- `src/sections/Location.tsx`
- `src/components/Footer.tsx`
- `src/App.tsx` (para SEO/Schema)

### 2. Enlaces de WhatsApp

El mensaje pre-configurado de WhatsApp está en este formato:
```
https://wa.me/17872322075?text=Hola%2C%20quiero%20informaci%C3%B3n%20para%20sacar%20una%20cita%20en%20Ela%E2%80%99s%20Glamour%20Salon%20%26%20Spa.
```

Para cambiar el mensaje, reemplaza el texto después de `?text=` (debe estar codificado en URL).

**Archivos:**
- `src/components/Header.tsx`
- `src/components/FloatingWhatsApp.tsx`
- `src/sections/Hero.tsx`
- `src/sections/Services.tsx`
- `src/sections/HowItWorks.tsx`
- `src/sections/Contact.tsx`

### 3. Redes Sociales

**Instagram:** `https://www.instagram.com/elasglamoursalonspa/`
**Facebook:** `https://www.facebook.com/elasglamour/`

**Archivos:**
- `src/sections/Gallery.tsx`
- `src/sections/Contact.tsx`
- `src/components/Footer.tsx`
- `src/App.tsx`

### 4. Google Maps

**Enlace del mapa:** `https://maps.app.goo.gl/hnH6cJJyFN6vaeXS9`

**Archivos:**
- `src/sections/Hero.tsx`
- `src/sections/Reviews.tsx`
- `src/sections/Location.tsx`
- `src/components/Footer.tsx`

### 5. Horario

Para cambiar el horario, edita:
- `src/sections/Hero.tsx` (línea "Abierto hoy • Cierra a las 5:00 PM")
- `src/sections/Location.tsx` (horario completo)
- `src/components/Footer.tsx`
- `src/App.tsx` (schema JSON-LD para SEO)

### 6. Servicios

Los servicios están en `src/sections/Services.tsx`. Puedes agregar, eliminar o modificar servicios editando el array `services`.

Cada servicio tiene:
- `icon`: ícono de lucide-react
- `title`: nombre del servicio
- `description`: descripción breve

### 7. Reseñas y Calificaciones

Las reseñas están en `src/sections/Reviews.tsx`.

**Calificaciones actuales:**
- Google: 4.8★ (39 reseñas)
- Facebook: 5/5 (21 votos)
- Recomendado: 100% (20 reseñas)

Para cambiar estos números, busca y reemplaza en:
- `src/sections/Hero.tsx`
- `src/sections/Reviews.tsx`
- `src/App.tsx` (schema para SEO)

### 8. Imágenes

Las imágenes están en la carpeta `/public/`:
- `elasalon.webp` - Banner principal (Hero) e interior del salón
- `elaperf.jpg` - Trabajos de tratamiento capilar
- `elawork4.webp` - Trabajos de coloración

**Nota:** La galería usa estas 3 imágenes repetidas para crear un grid completo.

Para agregar más imágenes:
1. Agrega las nuevas imágenes a `/public/`
2. Actualiza el array `galleryImages` en `src/sections/Gallery.tsx`
3. Puedes cambiar la imagen del Hero editando `src/sections/Hero.tsx`
4. Para la sección de ubicación, edita `src/sections/Location.tsx`

### 9. Colores

Los colores principales son:
- **Fondo:** Zinc (negro/gris oscuro) - `bg-zinc-900`, `bg-zinc-950`
- **Texto:** Blanco y grises claros
- **Acentos:** Dorado/Champagne - `amber-200`, `amber-300`

Para cambiar colores, busca y reemplaza las clases de Tailwind en todos los archivos.

### 10. SEO (Meta Tags y Schema)

Los meta tags y schema JSON-LD están en `src/App.tsx` dentro del `useEffect`.

**Elementos importantes:**
- Title: "Ela's Glamour Salon & Spa | Salón de Belleza en Yauco, PR"
- Description: "Salón de belleza y spa en Yauco..."
- Schema LocalBusiness con toda la info del negocio

### 11. Textos y Contenido

**Hero Section:** `src/sections/Hero.tsx`
- Título principal
- Subtítulo
- Descripción
- Trust badges

**Servicios:** `src/sections/Services.tsx`
**Cómo Funciona:** `src/sections/HowItWorks.tsx`
**Galería:** `src/sections/Gallery.tsx`
**Reseñas:** `src/sections/Reviews.tsx`
**Ubicación:** `src/sections/Location.tsx`
**Contacto:** `src/sections/Contact.tsx`

## Comandos Útiles

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Compilar para producción
npm run build

# Vista previa de producción
npm run preview
```

## Estructura del Proyecto

```
project/
├── public/                 # Imágenes y archivos estáticos
│   ├── elasalon.webp      # Interior del salón
│   ├── elaperf.jpg        # Trabajo de tratamiento
│   └── elawork4.webp      # Trabajo de coloración
├── src/
│   ├── components/        # Componentes reutilizables
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── FloatingWhatsApp.tsx
│   ├── sections/          # Secciones de la página
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Gallery.tsx
│   │   ├── Reviews.tsx
│   │   ├── Location.tsx
│   │   └── Contact.tsx
│   ├── App.tsx           # Componente principal
│   ├── main.tsx          # Punto de entrada
│   └── index.css         # Estilos globales
└── package.json
```

## Notas Importantes

1. **Mobile-first:** El sitio está optimizado para dispositivos móviles primero
2. **WhatsApp flotante:** Se muestra en todas las páginas en la esquina inferior derecha
3. **Smooth scroll:** El scroll es suave al navegar entre secciones
4. **SEO optimizado:** Incluye meta tags, Open Graph y Schema JSON-LD
5. **Responsive:** Se adapta a todos los tamaños de pantalla
6. **Performance:** Imágenes optimizadas y carga lazy

## Soporte

Para cualquier duda o modificación adicional, contacta al desarrollador que creó este sitio.
