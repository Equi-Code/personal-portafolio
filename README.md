# EquiCode — Portfolio de Ezequiel Riente

> Desarrollador Web Frontend · Buenos Aires, Argentina 🇦🇷

[![Netlify Status](https://api.netlify.com/api/v1/badges/equi-code/deploy-status)](https://equi-code.netlify.app/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## 🌐 Demo en vivo

**[equi-code.netlify.app](https://equi-code.netlify.app/)**

---

## 📋 Descripción

Portfolio personal profesional de **Ezequiel Riente**, Desarrollador Web Frontend especializado en React, JavaScript y Node.js. Diseñado para mostrar proyectos, experiencia laboral y habilidades técnicas de forma moderna, accesible y responsive.

---

## ✨ Características

| Feature | Descripción |
|---|---|
| 🌙☀️ **Modo Oscuro / Claro** | Toggle persistente con `localStorage` + imagen adaptada por tema |
| 🌐 **Bilingüe ES / EN** | Cambio de idioma completo en tiempo real, sin recarga |
| 📱 **Responsive** | Mobile-first con 4 breakpoints (400px, 600px, 860px, 1024px) |
| 🍔 **Menú hamburguesa** | Navegación móvil animada con overlay |
| 🎬 **Splash screen** | Animación de entrada con barra de carga |
| ✨ **Scroll reveal** | Elementos que aparecen con animación al hacer scroll |
| 🎨 **Paleta editorial** | Inspirada en ilustración artística con naranja y azul tinta |
| 🔍 **SEO completo** | Meta tags, Open Graph, Twitter Card y JSON-LD estructurado |
| ♿ **Accesibilidad** | `aria-label`, `role`, `alt` descriptivos, navegación por teclado |

---

## 🗂️ Estructura de secciones

```
📄 portfolio_v3.html
│
├── 🎬 Splash Screen          — Animación de carga inicial
├── 🧭 Navbar                 — Fija, con toggle tema/idioma y hamburguesa
├── 👋 Hero                   — Presentación, foto/ilustración, stats
├── 👤 Sobre mí               — Descripción, stack de skills
├── 💼 Experiencia Laboral    — Timeline: Freelance + Banco de Valores
├── 🎓 Estudios               — Timeline + certificaciones
├── 🚀 Proyectos              — Cards con links a demo y GitHub
├── 🛠️ Stack Tecnológico      — Grid de tecnologías
├── 🔧 Servicios              — Cards de servicios ofrecidos
├── 📬 Contacto               — Formulario + datos de contacto
└── 🦶 Footer                 — Copyright + disponibilidad
```

---

## 🛠️ Stack del proyecto

Este portfolio está construido en **HTML + CSS + JavaScript puro**, sin frameworks ni dependencias externas.

```
HTML5         → Estructura semántica y accesible
CSS3          → Variables, Grid, Flexbox, animaciones, media queries
JavaScript    → Vanilla JS: tema, idioma, scroll reveal, formulario
Google Fonts  → Outfit (display) + JetBrains Mono (código)
```

---

## 🚀 Instalación y uso

No requiere instalación ni build process. Es un único archivo HTML autocontenido.

```bash
# Clonar repositorio
git clone https://github.com/Equi-Code/portfolio.git

# Abrir directamente en el navegador
open portfolio_v3.html

# O servir con cualquier servidor estático
npx serve .
python3 -m http.server 3000
```

---

## 📁 Archivos

```
📦 portfolio/
├── 📄 portfolio_v3.html      — Portfolio completo (autocontenido)
├── 📄 equicode-logo.svg      — Logo vectorial exportable
└── 📄 README.md              — Este archivo
```

> **Nota:** Las imágenes están embebidas como base64 dentro del HTML para simplificar el deploy como archivo único.

---

## 🎨 Sistema de diseño

### Paleta de colores

| Variable | Dark | Light | Uso |
|---|---|---|---|
| `--c-bg` | `#141210` | `#faf7f2` | Fondo principal |
| `--c-surface` | `#1f1c19` | `#f5f0e8` | Cards y superficies |
| `--c-cyan` | `#f97316` | `#ea580c` | Acento primario (naranja) |
| `--c-violet` | `#3b82f6` | `#2563eb` | Acento secundario (azul) |
| `--c-text` | `#faf7f2` | `#1c1917` | Texto principal |
| `--c-muted` | `#a8a29e` | `#57534e` | Texto secundario |

### Tipografías

- **Display**: [Outfit](https://fonts.google.com/specimen/Outfit) — 300, 400, 500, 600, 700, 800
- **Monospace**: [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) — 400, 500

---

## 🌐 SEO

El portfolio incluye optimización SEO completa:

```html
<!-- Meta básicos -->
<meta name="description" content="...">
<meta name="keywords" content="...">
<meta name="robots" content="index, follow">
<link rel="canonical" href="https://equi-code.netlify.app/">

<!-- Open Graph (LinkedIn, Facebook) -->
<meta property="og:title" content="...">
<meta property="og:image" content="...">
<meta property="og:locale" content="es_AR">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">

<!-- Structured Data JSON-LD -->
<script type="application/ld+json">
  { "@type": "Person", "name": "Ezequiel Riente", ... }
</script>
```

---

## 📱 Breakpoints responsive

```css
@media (max-width: 1024px)  /* Laptops pequeñas */
@media (max-width: 860px)   /* Tablets — activa hamburguesa */
@media (max-width: 600px)   /* Móviles grandes */
@media (max-width: 400px)   /* Móviles pequeños */
```

---

## 📦 Proyectos incluidos

| Proyecto | Tecnologías | Links |
|---|---|---|
| **Bagrie Shop** | React, Node.js, MongoDB | [Demo](https://bagrieshop.netlify.app/) · [GitHub](https://github.com/Equi-Code/proyecto-bagrie) |
| **E-commerce Esol** | Node.js, Express, MongoDB, Socket.IO | [GitHub](https://github.com/Equi-Code/Proyecto-Final-Esol) |
| **Cotizaciones Financieras** | JavaScript, APIs | [Demo](https://equi-code.github.io/bagriecotizaciones/) · [GitHub](https://github.com/Equi-Code/bagriecotizaciones) |
| **OESTECH** | HTML, CSS, JavaScript | [Demo](https://equi-code.github.io/OESTECH/) · [GitHub](https://github.com/Equi-Code/OESTECH) |
| **Gestión de Productos** | Python, POO | [GitHub](https://github.com/Equi-Code/Gestion-de-Productos) |
| **Portfolio EquiCode** | HTML, CSS, JS | [Demo](https://equi-code.netlify.app/) |

---

## 📬 Contacto

**Ezequiel Riente**

- 🌐 Portfolio: [equi-code.netlify.app](https://equi-code.netlify.app/)
- 💻 GitHub: [@Equi-Code](https://github.com/Equi-Code)
- 📍 Buenos Aires, Argentina

---

## 📄 Licencia

© 2025 Ezequiel Riente — Todos los derechos reservados.

El código es de uso personal. Si querés usar alguna parte, por favor contactame primero.

---

<div align="center">
  <strong>Hecho con ❤️ y mucho ☕ en Buenos Aires</strong><br>
  <em>EquiCode — Desarrollo Web Frontend</em>
</div>
