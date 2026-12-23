export async function onRequestPost({ request, env }) {
  if (!env.ADMIN_TOKEN || request.headers.get("x-admin-token") !== env.ADMIN_TOKEN) {
    return Response.json({ error: "Acceso no autorizado." }, { status: 401 });
  }
  const { ticketId } = await request.json();
  if (!ticketId) return Response.json({ error: "Falta el código de la entrada." }, { status: 400 });
  const ticket = await env.DB.prepare(`
    SELECT t.id, t.used_at, r.status FROM tickets t
    JOIN reservations r ON r.id = t.reservation_id WHERE t.id = ?
  `).bind(ticketId).first();
  if (!ticket || ticket.status !== "paid") {
    return Response.json({ error: "Entrada no válida o reserva no confirmada." }, { status: 404 });
  }
  if (ticket.used_at) return Response.json({ error: "Esta entrada ya se ha utilizado." }, { status: 409 });
  const result = await env.DB.prepare("UPDATE tickets SET used_at = datetime('now') WHERE id = ? AND used_at IS NULL").bind(ticketId).run();
  if (!result.meta || result.meta.changes !== 1) return Response.json({ error: "Esta entrada ya se ha utilizado." }, { status: 409 });
  return Response.json({ ok: true, message: "Entrada validada y acceso registrado." });
}
