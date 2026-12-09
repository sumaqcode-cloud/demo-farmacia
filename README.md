# Plantilla 09 - Farmacia / Botica

Plantilla estática, accesible y profesional para farmacias, boticas y tiendas de salud. Incluye catálogo filtrable, consultas por WhatsApp, delivery, mapa, páginas legales y SEO listo para personalizar.

## Características

- **Diseño confiable:** azul médico, celeste salud y blanco, con tipografía Inter.
- **100 % configurable:** nombres, teléfonos, horarios, categorías, productos y promociones se editan en `config/site-config.js`.
- **Catálogo dinámico:** filtros por categoría, badges de destacados y consulta por producto directo a WhatsApp.
- **WhatsApp integrado:** botón en el menú, hero, formulario, promociones y botón flotante.
- **Responsive real:** menú móvil accesible, grids adaptables y sin dependencias externas de JS.
- **SEO:** metadatos Open Graph/Twitter, canonical y datos estructurados `Pharmacy` (schema.org).
- **Accesibilidad:** enlace para saltar al contenido, foco visible, etiquetas asociadas, `aria-expanded` y navegación por teclado.
- **Páginas incluidas:** inicio, información legal (privacidad, términos, libro de reclamaciones) y 404.

## Estructura del proyecto

```text
09-farmacia-template/
├── index.html              # Página principal
├── legal.html              # Privacidad, términos y libro de reclamaciones
├── 404.html                # Página de error
├── robots.txt              # Indexación para buscadores
├── config/
│   └── site-config.js      # Toda la información del negocio
├── css/
│   ├── style.css           # Estilos base y componentes
│   └── responsive.css      # Breakpoints y menú móvil
├── js/
│   ├── main.js             # Config, menú, WhatsApp, mapa y redes
│   ├── catalog.js          # Categorías, filtros y promociones
│   └── contact.js          # Formulario → WhatsApp
└── assets/
    ├── logo/favicon.svg
    └── images/             # Fotografías locales listas para reemplazar
        ├── hero/
        ├── about/
        ├── categories/
        ├── products/
        ├── gallery/
        └── brand/og-image.jpg
```

## Personalización rápida

Todo se controla desde `config/site-config.js`:

| Clave | Qué controla |
| --- | --- |
| `businessName`, `tagline` | Nombre y frase del negocio |
| `phone`, `phoneDisplay`, `whatsapp` | Teléfono y número de WhatsApp (solo dígitos en `whatsapp`) |
| `email`, `address`, `city` | Datos de contacto |
| `mapEmbedUrl` | Embed de Google Maps |
| `schedule`, `scheduleSummary` | Horarios del footer y del hero |
| `pharmacistName`, `pharmacistLicense` | Dirección técnica (reemplaza los datos de ejemplo) |
| `social` | Facebook, Instagram y TikTok (deja `''` para ocultar) |
| `categories`, `products`, `promotions` | Catálogo completo |
| `messages` | Mensajes precargados de WhatsApp |

### Cambiar imágenes

Las imágenes incluidas son **fotografías locales** (Pexels y Unsplash, licencia libre para uso comercial). Reemplázalas manteniendo las rutas o actualiza las rutas en `site-config.js` / el HTML:

- `assets/images/hero/hero.jpg` → foto principal.
- `assets/images/about/local.jpg` → atención al cliente o interior del local.
- `assets/images/categories/*.jpg` → una imagen por categoría.
- `assets/images/products/*.jpg` → una imagen por producto (ideal 4:3).
- `assets/images/gallery/promo-vitaminas.jpg` → fondo de la promoción.
- `assets/images/brand/og-image.jpg` → imagen para redes sociales (1200 × 630).

Si usas JPG/WebP, cambia también la extensión en `site-config.js` y en `index.html` (hero y nosotros). Las imágenes del catálogo caen automáticamente en un placeholder si falta el archivo.

## Ver la plantilla en local

Puedes abrir `index.html` directamente en el navegador o levantar un servidor:

```bash
python -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Antes de publicar

- [ ] Reemplazar teléfono, WhatsApp, correo y dirección reales.
- [ ] Sustituir `pharmacistName` y `pharmacistLicense` por los datos reales del químico farmacéutico.
- [ ] Cambiar `https://farmaciasaludtotal.pe/` por tu dominio en `canonical`, Open Graph y JSON-LD (en `index.html` y `legal.html`).
- [ ] Revisar precios, stock y textos legales con el negocio (el contenido legal es una base, no asesoría jurídica).
- [ ] Reemplazar las imágenes de ejemplo por fotos propias.
- [ ] Configurar el formulario si prefieres correo en lugar de WhatsApp.
- [ ] Probar el flujo de WhatsApp y el mapa en móvil.

## Notas técnicas

- Sin frameworks ni build step: HTML, CSS y JS vanilla.
- Los enlaces de WhatsApp usan `data-whatsapp` y se hidratan desde `site-config.js`.
- El menú móvil cierra con `Escape`, clic fuera o al elegir un enlace.
- Respeta `prefers-reduced-motion`.
- Si el navegador bloquea la pestaña de WhatsApp, el formulario navega directamente en la misma pestaña como fallback.

---

Diseñado por **Sumaq Code Studio**
