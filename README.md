# DigitalHub

Frontend Next.js para el marketplace DigitalHub. Configura `API_URL=http://localhost:3001/api` en `.env.local` (en Vercel usa la URL privada de configuración del backend Render, incluyendo `/api`). No coloques credenciales ni `JWT_SECRET` en el frontend. Inicia con `npm run dev`.

Las rutas `/api/*` actúan como BFF: el token permanece en una cookie HttpOnly, SameSite=Lax y Secure en producción. La autenticación y los roles se verifican contra `/auth/me`; las operaciones administrativas también son autorizadas por el backend. Las solicitudes de escritura exigen un Origin igual al de la aplicación. Usa HTTPS en producción y configura un host de confianza en el proxy de despliegue.

Configura el backend y sus roles/usuarios antes de iniciar sesión. Las imágenes de productos se gestionan desde administración usando URLs HTTP o HTTPS. Las imágenes externas pueden registrar la dirección IP del visitante y deben provenir de fuentes autorizadas. No se incluyen imágenes ficticias.
