# Volt Andino · Marketplace

Frontend del Laboratorio N.º 15 de Desarrollo de Aplicaciones Web Avanzado. Incluye registro, inicio de sesión, búsqueda, filtros, ficha de producto y administración de productos y categorías.

## Inicio local

1. Usa Node.js 22 y ejecuta `npm ci`.
2. Copia `.env.example` a `.env.local` con `API_URL=http://localhost:3001/api`.
3. Inicia el backend con los datos de demostración y ejecuta `npm run dev`. Abre [localhost:3000](http://localhost:3000).
4. Ejecuta `npm run lint` y `npm run build` para comprobar el proyecto.

Las rutas `/api/*` reenvían solicitudes al backend desde el servidor de Next.js. El JWT se mantiene en una cookie HttpOnly, SameSite=Lax y Secure en producción. El backend valida el rol ADMIN para cualquier escritura. El frontend comprueba el origen de las solicitudes de escritura y envía los tokens al backend desde el servidor. `API_URL` es una variable de servidor.

## Vercel

Importa `marketplace-frontend` con el preset Next.js y Node.js 22. En Production configura `API_URL=https://DOMINIO-RENDER/api` con el dominio asignado al backend. Despliega y usa el origen de Vercel como `CORS_ORIGINS` en Render. Las credenciales de MySQL y JWT se configuran en el backend.

## Créditos

La base de código procede de DigitalHub. Se conserva `upstream` como referencia. El laboratorio aporta la marca Volt Andino, una paleta verde, imágenes con licencia, la asociación de imágenes a sus productos y la configuración para Vercel. [Repositorio de referencia](https://github.com/Adam07-9-24/DigitalHub-Frontend).

Las fotografías son referenciales. Se ajustó su tamaño y se convirtieron a WebP.

- Portátil, Seth Schwiet. [Archivo original](https://commons.wikimedia.org/wiki/File:Laptop_in_close-up_(Unsplash).jpg) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
- Audífonos, Lirazelf. [Archivo original](https://commons.wikimedia.org/wiki/File:Headphones_on_desk.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). La versión WebP se mantiene bajo la misma licencia.
- Monitor, Redd Angelo. [Archivo original](https://commons.wikimedia.org/wiki/File:Desktop_purple_neon_light_(Unsplash).jpg) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
- SSD externo, Tony Webster. [Archivo original](https://commons.wikimedia.org/wiki/File:SanDisk_Extreme_Portable_SSD_-_1TB,_USB-C_(41036158305).jpg) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/).
- Portada y acceso, Thomas Wong. [Archivo original](https://commons.wikimedia.org/wiki/File:MacBook_from_the_side_(Unsplash).jpg) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
