# Techno Peques — Cloudflare Pages + Functions + D1

Este proyecto es una web de reservas con funciones de servidor y base de datos D1. El directorio public contiene los archivos estáticos y functions contiene las rutas API de Pages.

## Datos del evento configurados

Los datos editables están en `public/config.js`: título, fecha, hora, lugar, precio, aforo y teléfono de Bizum. Comprueba todos los datos del evento antes de publicar.

## IMPORTANTE: subir el proyecto a GitHub

Descomprime este ZIP y sube **el contenido de esta carpeta** al nivel raíz del repositorio GitHub. El repositorio debe mostrar directamente `public/`, `functions/`, `schema.sql` y `wrangler.toml`. No subas el ZIP como único archivo ni dejes una carpeta adicional envolviendo esos elementos.

## Crear el proyecto en Cloudflare Pages

En Cloudflare: Workers y Pages → Crear aplicación → Continúa en Pages → Importar un repositorio Git existente.

Configuración de compilación:
- Rama de producción: `main` (o la rama principal real del repositorio).
- Comando de compilación: vacío.
- Directorio de salida / publicación: `public`.
- Directorio raíz: `/` (raíz del repositorio).
- No uses `npx wrangler deploy` como comando de despliegue. Ese comando corresponde al flujo de Workers, no al despliegue Git de Pages.

## Base de datos D1

1. En Cloudflare, crea una base D1 llamada `technopeques`.
2. En la configuración del proyecto Pages, añade un binding D1 con variable `DB` y selecciona esa base de datos.
3. Ejecuta el SQL de `schema.sql` en la consola de D1, o desde Wrangler:

   `npx wrangler d1 execute technopeques --remote --file=schema.sql`

4. Si utilizas Wrangler desde tu equipo, sustituye `REEMPLAZAR_CON_EL_ID_DE_TU_D1` en `wrangler.toml` por el ID real de la base.

## Variables y secretos de Pages

En Settings → Variables and Secrets, configura para Producción:
- `ADMIN_TOKEN`: contraseña larga, aleatoria y privada para acceder a `/admin.html`.
- `TICKET_SECRET`: secreto largo, aleatorio y distinto de `ADMIN_TOKEN`, usado para proteger los enlaces de entradas.
- `CAPACITY`: `40`.
- `PRICE_CENTS`: `900`.

No compartas ni publiques los secretos. Si cambias variables o bindings, vuelve a desplegar.

## Antes de abrir reservas al público

- Comprueba título, fecha, hora, sala, precio, aforo y teléfono Bizum en `public/config.js`.
- Haz una reserva de prueba y comprueba que aparece en D1.
- Comprueba manualmente el flujo de confirmación y entrega de entradas.
- Abre cada QR con un móvil, introduce la clave de administración en la página de control de acceso y comprueba que la entrada queda marcada como utilizada. El segundo intento debe rechazarse.
- Añade una política de privacidad real con la identidad y datos de contacto del responsable del tratamiento, finalidades, base jurídica, conservación y derechos. El texto de consentimiento actual es solo una casilla y no sustituye esa información.

## Nota operativa

La confirmación de Bizum es manual: el administrador debe comprobar el ingreso antes de confirmar la reserva. La web no procesa pagos ni envía mensajes de WhatsApp automáticamente.
