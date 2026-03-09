# Guía de Despliegue - Ela's Glamour Salon & Spa

Esta guía explica cómo publicar el sitio web en internet para que esté disponible públicamente.

## Opción 1: Vercel (Recomendado - Más Fácil)

Vercel es gratis y muy fácil de usar.

### Pasos:

1. **Crear cuenta en Vercel**
   - Ve a [vercel.com](https://vercel.com)
   - Haz clic en "Sign Up"
   - Regístrate con tu cuenta de GitHub, GitLab o email

2. **Subir tu proyecto a GitHub**
   - Crea una cuenta en [github.com](https://github.com) si no tienes
   - Crea un nuevo repositorio
   - Sube todos los archivos del proyecto

3. **Importar en Vercel**
   - En Vercel, haz clic en "New Project"
   - Conecta tu repositorio de GitHub
   - Vercel detectará automáticamente que es un proyecto Vite
   - Haz clic en "Deploy"

4. **Configuración**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Framework Preset: Vite

5. **¡Listo!**
   - Tu sitio estará en línea en minutos
   - Obtendrás una URL tipo: `tu-proyecto.vercel.app`
   - Puedes conectar un dominio personalizado si lo deseas

**Ventajas:**
- Gratis
- Muy rápido
- Actualizaciones automáticas cuando cambias el código
- SSL/HTTPS incluido
- CDN global

---

## Opción 2: Netlify

Similar a Vercel, también gratis y fácil.

### Pasos:

1. **Crear cuenta**
   - Ve a [netlify.com](https://netlify.com)
   - Regístrate con GitHub, GitLab o email

2. **Método A - Arrastrar y soltar (Más fácil)**
   - Ejecuta `npm run build` en tu computadora
   - Arrastra la carpeta `dist` a Netlify
   - ¡Listo!

3. **Método B - Conectar con GitHub**
   - Sube tu proyecto a GitHub
   - En Netlify, haz clic en "New site from Git"
   - Conecta tu repositorio
   - Build command: `npm run build`
   - Publish directory: `dist`

**Ventajas:**
- Gratis
- Drag & drop super fácil
- Forms incluidos (si agregas formularios)
- SSL automático

---

## Opción 3: GitHub Pages

Gratis, pero requiere más pasos.

### Pasos:

1. **Preparar el proyecto**
   - En `vite.config.ts`, agrega:
   ```typescript
   export default defineConfig({
     base: '/nombre-de-tu-repo/',
     // resto de la configuración
   })
   ```

2. **Crear script de deploy**
   - Instala: `npm install -D gh-pages`
   - En `package.json`, agrega:
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

3. **Subir a GitHub**
   - Crea un repositorio en GitHub
   - Sube tu código

4. **Desplegar**
   - Ejecuta: `npm run deploy`
   - Ve a Settings > Pages en tu repo
   - Selecciona la rama `gh-pages`

5. **URL final**
   - Será: `tu-usuario.github.io/nombre-repo`

---

## Opción 4: Cloudflare Pages

Gratis con excelente rendimiento.

### Pasos:

1. **Crear cuenta**
   - Ve a [pages.cloudflare.com](https://pages.cloudflare.com)
   - Regístrate

2. **Conectar repositorio**
   - Conecta con GitHub/GitLab
   - Selecciona tu proyecto

3. **Configuración**
   - Framework preset: Vite
   - Build command: `npm run build`
   - Build output: `dist`

4. **Deploy**
   - Haz clic en "Save and Deploy"

**Ventajas:**
- Red global muy rápida
- Gratis
- Analytics incluido

---

## Conectar Dominio Personalizado (Opcional)

Si tienes un dominio como `www.elasglamour.com`:

### En Vercel:
1. Ve a Project Settings > Domains
2. Agrega tu dominio
3. Sigue las instrucciones para configurar DNS

### En Netlify:
1. Ve a Domain Settings
2. Agrega custom domain
3. Configura DNS según instrucciones

### Proveedores de Dominios Recomendados:
- **Namecheap** - Económico
- **Google Domains** - Fácil de usar
- **Cloudflare** - Incluye protección DDoS

---

## Actualizaciones Futuras

Una vez desplegado, para actualizar el sitio:

1. **Con GitHub conectado (Vercel/Netlify)**
   - Haz cambios en tu código
   - Sube cambios a GitHub
   - El sitio se actualiza automáticamente

2. **Sin GitHub (Netlify drag & drop)**
   - Ejecuta `npm run build`
   - Arrastra nueva carpeta `dist` a Netlify

---

## Checklist Antes de Publicar

- [ ] Verificar que todos los enlaces funcionen
- [ ] Probar el sitio en móvil
- [ ] Verificar que las imágenes cargan correctamente
- [ ] Probar todos los botones de contacto
- [ ] Verificar enlaces de WhatsApp, teléfono, email
- [ ] Probar en diferentes navegadores (Chrome, Safari, Firefox)
- [ ] Verificar meta tags (título, descripción)
- [ ] Ejecutar `npm run build` sin errores

---

## Monitoreo y Análisis (Opcional)

Una vez en línea, puedes agregar:

### Google Analytics
1. Crea cuenta en [analytics.google.com](https://analytics.google.com)
2. Obtén tu código de seguimiento
3. Agrégalo al `index.html`

### Google Search Console
1. Ve a [search.google.com/search-console](https://search.google.com/search-console)
2. Verifica tu sitio
3. Envía tu sitemap

### Facebook Pixel (Para ads)
Si planeas hacer publicidad en Facebook/Instagram

---

## Soporte y Ayuda

Si tienes problemas:
- **Vercel:** [vercel.com/docs](https://vercel.com/docs)
- **Netlify:** [docs.netlify.com](https://docs.netlify.com)
- **GitHub Pages:** [pages.github.com](https://pages.github.com)

---

## Costos Estimados

- **Hosting:** $0 (gratis en todas las opciones mencionadas)
- **Dominio personalizado:** $10-15/año (opcional)
- **SSL/HTTPS:** $0 (incluido gratis)

**Total mínimo:** $0/mes para empezar
**Con dominio:** ~$1/mes

---

## Recomendación Final

Para Ela's Glamour Salon & Spa, recomiendo:

1. **Usar Vercel** (más fácil y profesional)
2. **Conectar con GitHub** (para actualizaciones fáciles)
3. **Considerar dominio personalizado** después (www.elasglamour.com)

¡El sitio puede estar en línea en menos de 10 minutos!
