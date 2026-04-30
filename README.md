# LinkTree Personal - Next.js + Tailwind CSS

Proyecto personal tipo LinkTree desarrollado con `Next.js (App Router)` y `Tailwind CSS`, enfocado en buenas practicas, modularizacion y escalabilidad.

## Objetivo del proyecto

- Construir una base profesional y mantenible para una pagina tipo LinkTree.
- Separar responsabilidades por capas (`app`, `components`, `lib`, `types`).
- Aplicar estilos con Tailwind para mayor consistencia y velocidad de desarrollo.
- Dejar una estructura clara para crecimiento futuro.

## Stack tecnologico

- Next.js 16 (App Router)
- React
- TypeScript
- Tailwind CSS
- ESLint

## Estructura del proyecto

```txt
link-tree/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    sections/
      ProfileHeader.tsx
      SocialLinks.tsx
    ui/
      SocialLinkButton.tsx
    shared/
  lib/
    social-links.ts
  types/
    social-link.ts
  public/
    img/
      nagii.jpg
      kai.webp
```

## Arquitectura (para que sirve cada capa)

- `app/`: rutas y composicion de paginas.
- `components/sections/`: bloques funcionales de la pantalla.
- `components/ui/`: componentes reutilizables de interfaz.
- `components/shared/`: componentes compartidos de negocio (si aplica).
- `lib/`: datos y utilidades de soporte.
- `types/`: contratos tipados para evitar errores de estructura.

## Desarrollo implementado

1. Inicializacion del proyecto con Next.js + Tailwind.
2. Definicion de estructura modular para escalabilidad.
3. Construccion de la interfaz principal con componentes React.
4. Centralizacion de enlaces sociales en `lib/social-links.ts`.
5. Creacion de tipado `SocialLink` en `types/social-link.ts`.
6. Ajuste de metadata e idioma en `app/layout.tsx`.
7. Validacion final con `lint` y `build` exitosos.

## Ejecucion local

```bash
npm install
npm run dev
```

Abrir en navegador: [http://localhost:3000](http://localhost:3000)

## Validacion final recomendada

```bash
npm run lint
npm run build
```

Estas validaciones confirman calidad de codigo y compilacion correcta para produccion.

## Pendientes opcionales

- Actualizar URLs definitivas de redes sociales.
- Ajustar detalles visuales finos segun preferencias de UI.
- Desplegar en Vercel.

## GitHub

- Perfil: [github.com/ricardodioniciocbd](https://github.com/ricardodioniciocbd)

