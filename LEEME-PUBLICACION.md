# Techno Peques V10 — correcciones técnicas

## Qué se ha corregido
- Se conserva el diseño, los textos, las imágenes y la estructura visual de la V10.
- El panel de administración usa `/api/admin/tickets?id=...` para abrir las entradas de una reserva pagada.
- El QR abre la página de control de acceso. Para registrar el uso se exige `ADMIN_TOKEN`; una entrada ya utilizada se rechaza.
- El número de Bizum se obtiene de `BIZUM` (o, como alternativa, `PHONE`) en las variables de Pages y no queda duplicado en el JavaScript público.
- La comprobación de aforo y la creación de la reserva se hacen en una única sentencia SQL.
- `wrangler.toml` identifica el proyecto `technopeques-web` y la base existente `technopeques-db`.

## Configuración de Cloudflare Pages
- Rama: `main`; comando de compilación vacío; directorio de salida `public`.
- Binding D1: variable `DB`, base `technopeques-db`.
- Variables: `ADMIN_TOKEN`, `TICKET_SECRET`, `CAPACITY=40`, `PRICE_CENTS=900` y `BIZUM` (o `PHONE`).
- `ADMIN_TOKEN` y `TICKET_SECRET` deben ser secretos largos, privados y diferentes. No los incluyas en GitHub ni los compartas.

## Publicación en GitHub
Sube el contenido de `public/` dentro de la carpeta `public/` del repositorio. Mantén `functions/`, `schema.sql` y `wrangler.toml` en la raíz. No subas el ZIP como único archivo ni dejes una carpeta adicional envolviendo estos elementos.

## Pruebas antes de abrir reservas
1. Crear una reserva de prueba y comprobar que aparece en el panel.
2. Confirmar Bizum solo después de comprobar manualmente el ingreso.
3. Abrir el enlace de entradas y verificar que se generan los QR.
4. Escanear un QR, introducir la clave de administración y registrar el acceso.
5. Escanear de nuevo el mismo QR: debe indicar que ya se ha utilizado.
6. Comprobar que una clave incorrecta no permite registrar el acceso.

La web no procesa pagos ni envía WhatsApp automáticamente. La confirmación del Bizum y el envío del enlace de entradas siguen siendo manuales.
