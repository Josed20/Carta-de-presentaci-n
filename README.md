# Carta de Presentación — Landing Page (Quasar + Vue 3)

Landing page de una sola página para presentar a José Cabrera: enfoque en desarrollo web e inteligencia artificial, proyectos destacados y un formulario de contacto. Construida con Quasar v2 (Vue 3 + Vite), diseño limpio, minimalista y responsivo.

## Objetivo
- Secciones: Hero (introducción con foto), Proyectos, Contacto.
- Tema claro con colores: primario `#2E86C1` y secundario `#2C3E50`.
- Tipografías: Poppins (títulos) e Inter (párrafos).
- Scroll suave y micro-transiciones en botones y tarjetas.

## Estructura principal
```
src/
	layouts/MainLayout.vue
	pages/IndexPage.vue
	components/
		HeroSection.vue
		ProjectsSection.vue
		ContactSection.vue
	utils/scroll.js
	css/app.css
	assets/avatar.jpg   # agrega tu imagen aquí (placeholder opcional)
```

## Requisitos previos
- Node.js 16+ recomendado
- CLI de Quasar instalada globalmente

## Instalación
```bash
npm install
```

## Ejecutar en desarrollo
```bash
quasar dev
```

## Build de producción
```bash
quasar build
```

## Notas
- Reemplaza `src/assets/perfil.svg` por tu foto en `src/assets/avatar.jpg` y actualiza el import si lo deseas.
- Las fuentes Poppins e Inter se cargan en `index.html` con Google Fonts.
- Notificaciones del formulario usan Quasar Notify.
