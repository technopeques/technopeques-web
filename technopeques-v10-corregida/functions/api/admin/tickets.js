export async function onRequestGet({ request, env }) {
  if (!env.ADMIN_TOKEN || request.headers.get("x-admin-token") !== env.ADMIN_TOKEN) {
    return Response.json({ error: "Acceso no autorizado." }, { status: 401 });
  }
  if (!env.TICKET_SECRET) {
    return Response.json({ error: "Falta configurar TICKET_SECRET." }, { status: 500 });
  }
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return Response.json({ error: "Falta el identificador de la reserva." }, { status: 400 });
  const reservation = await env.DB.prepare("SELECT id, status FROM reservations WHERE id = ?").bind(id).first();
  if (!reservation || reservation.status !== "paid") {
    return Response.json({ error: "No existe una reserva pagada con ese identificador." }, { status: 404 });
  }
  const publicKey = btoa(`${id}:${env.TICKET_SECRET}`).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  return Response.json({ publicKey });
}
