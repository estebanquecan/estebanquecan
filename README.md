# Esteban Quecan — sitio personal

Bitácora de diseño e ingeniería. Next.js (App Router) + TypeScript + Tailwind CSS.

## Estructura

```
app/
  layout.tsx      → fuentes (next/font), metadata, HTML raíz
  page.tsx         → ensambla las secciones en orden
  globals.css       → sistema de diseño: variables de color, tipografía, layout, animaciones
components/
  Masthead.tsx           → logo + navegación
  Hero.tsx                → tesis principal + title block
  JournalSection.tsx      → sección "Bitácora"
  JournalEntryItem.tsx     → una entrada (cliente, con reveal on scroll)
  LierSection.tsx          → sección "LIER", fondo invertido
  AboutSection.tsx         → sección "Sobre"
  SiteFooter.tsx            → contacto
  CoordinateReadout.tsx      → lector de coordenadas X/Y (cliente)
  GridBackground.tsx          → retícula de fondo
data/
  journal.ts       → contenido tipado de las entradas de la bitácora
  lier.ts           → contenido tipado de las celdas de LIER
hooks/
  useScrollReveal.ts  → IntersectionObserver reutilizable
```

Para agregar una entrada nueva a la bitácora, no se toca JSX: se añade un
objeto a `data/journal.ts`.

## Desarrollo local

Requiere Node.js 18.18 o superior.

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Build de producción

```bash
npm run build
npm run start
```

## Desplegar en Vercel

1. Subir este proyecto a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com), **Add New Project** → importar el repo.
3. Vercel detecta Next.js automáticamente. No hace falta configurar nada más.
4. Deploy.

Cada push a la rama principal genera un nuevo despliegue.

## Notas de diseño

El sistema visual completo (colores, tipografía, espaciados, animaciones)
vive en `app/globals.css` como variables CSS, y Tailwind está configurado
en `tailwind.config.ts` para exponer esos mismos tokens como utilidades
(`bg-paper`, `text-ink`, `font-display`, etc.) para desarrollo futuro sin
romper el diseño actual.

Las fuentes (Space Grotesk, Inter, IBM Plex Mono) se sirven vía
`next/font/google`, autohospedadas por Next — sin llamada externa a Google
Fonts en tiempo de ejecución.
