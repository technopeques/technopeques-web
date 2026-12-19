# Techno Peques — Cloudflare Pages

Proyecto preparado para Cloudflare Pages + Functions + D1. No está publicado todavía: para desplegarlo hay que conectarlo a una cuenta Cloudflare y configurar los secretos indicados abajo.

## Incluye
- Página pública de reserva conjunta.
- Registro de reservas en D1.
- Panel de administración protegido por una clave (`ADMIN_TOKEN`).
- Confirmación manual del Bizum.
- Generación de un QR individual por entrada.
- Enlace de WhatsApp con el enlace seguro a las entradas.
- Validación de cada QR una sola vez desde el panel de acceso.

## Antes de publicar
Edita `public/config.js`:
- `bizumPhone`: número que se mostrará para el Bizum.
- `eventDate`, `eventTime`, `venue`, `priceEUR`, `capacity`.
- `eventTitle` y `eventDescription`.

No publiques el número de Bizum hasta comprobar que es correcto.

## Despliegue
1. Crea una base de datos D1 llamada `technopeques`.
2. En Cloudflare Pages, crea un proyecto conectando este repositorio (o subiendo el proyecto mediante Wrangler).
3. Configura el binding D1 con nombre `DB` y selecciona la base de datos `technopeques`.
4. Ejecuta la migración: `wrangler d1 execute technopeques --file=schema.sql`.
5. Define la variable de entorno secreta `ADMIN_TOKEN` con una contraseña larga y aleatoria.
6. Despliega el proyecto.

## Desarrollo local
Instala Wrangler y ejecuta:
`npx wrangler pages dev public --d1=DB=technopeques`

Para una configuración completa local, consulta la documentación de Cloudflare Pages Functions y D1.

## Importante sobre WhatsApp
La web no envía mensajes automáticamente. Tras confirmar el Bizum, el panel genera los QR y abre WhatsApp con un mensaje preparado y un enlace privado a las entradas. El administrador debe pulsar enviar. El envío automático requiere WhatsApp Business Platform y configuración adicional.

## Privacidad y operación
- No se solicita ni almacena información de tarjetas.
- La reserva queda pendiente hasta que el administrador verifica el Bizum.
- El QR se valida una sola vez.
- Antes de usarla con público real, añade y publica una política de privacidad, identifica al responsable del tratamiento y revisa los plazos de conservación de datos.
- La clave de administración debe mantenerse privada.
