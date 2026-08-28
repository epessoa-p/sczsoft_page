# SCZ SOFT — Página web corporativa

Sitio web corporativo de **SCZ SOFT (Santa Cruz Software)**, empresa de desarrollo de software empresarial.

Diseño premium, minimalista y tecnológico inspirado en el isotipo `< >` de la marca, con paleta de verde esmeralda / verde azulado / cian suave.

## Estructura

```
sczsoft_page/
├── index.html          # Página única con todas las secciones
├── css/styles.css      # Sistema de diseño completo (variables, componentes, responsive)
├── js/main.js          # Navbar scroll, menú móvil, reveal, filtros, formulario
├── assets/
│   ├── logo.svg        # Isotipo principal (código < >, verde metálico)
│   └── favicon.svg     # Favicon
├── robots.txt          # SEO
├── sitemap.xml         # SEO
└── README.md
```

## Secciones
Navbar fija · Hero a dos columnas · Tecnologías · Servicios (13) · Soluciones ·
Por qué elegirnos · Proceso (timeline) · Portafolio con filtros · Nosotros (misión/visión/valores) ·
Contacto (formulario) · Footer.

## Cómo verlo
Es un sitio estático, sin dependencias ni build. Abre `index.html` en el navegador,
o sirve la carpeta:

```bash
# opción 1
npx serve .
# opción 2 (Python)
python -m http.server 8000
```

## Características
- **SEO**: meta tags, Open Graph, Twitter Cards, Schema.org (Organization), sitemap y robots.
- **Rendimiento**: sin frameworks, CSS/JS mínimos, fuentes con carga diferida, animaciones GPU-friendly.
- **Accesibilidad**: HTML semántico, skip-link, `aria-*`, foco visible, `prefers-reduced-motion`.
- **Responsive**: diseñado para desktop, laptop, tablet y móvil.

## Personalización rápida
- **Colores**: variables CSS en `:root` (`css/styles.css`).
- **Logo**: reemplaza `assets/logo.svg` (mantén el `viewBox` para conservar proporciones).
- **Textos, servicios, proyectos**: edita directamente en `index.html`.
- **Datos de contacto / redes**: busca `contacto@sczsoft.com`, teléfono y enlaces en el footer.
- **Formulario**: actualmente valida y muestra confirmación en el cliente. Para enviar correos,
  conecta el `submit` en `js/main.js` a tu backend, Formspree, o similar.
