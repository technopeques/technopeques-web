export async function onRequestGet({ env }) {
  // El número de Bizum es un dato público que la página de reserva necesita mostrar.
  // Nunca devolver aquí ADMIN_TOKEN ni TICKET_SECRET.
  const bizumPhone = String(env.BIZUM || env.PHONE || "").trim();
  return Response.json({ bizumPhone });
}
