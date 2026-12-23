export async function onRequestPost({ request, env }) {
  try {
    const b = await request.json();
    const name = String(b.name || "").trim();
    const email = String(b.email || "").trim();
    const phone = String(b.phone || "").trim();
    const quantity = Number(b.quantity);
    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || phone.length < 6 || !Number.isInteger(quantity) || quantity < 1 || quantity > 12) {
      return Response.json({ error: "Revisa los datos de la reserva." }, { status: 400 });
    }
    const capacity = Number(env.CAPACITY || 40);
    const price = Number(env.PRICE_CENTS || 900);
    if (!Number.isInteger(capacity) || capacity < 1 || !Number.isInteger(price) || price < 1) {
      return Response.json({ error: "La configuración de reservas no es válida." }, { status: 500 });
    }
    const id = "TP-" + crypto.randomUUID().slice(0, 8).toUpperCase();
    // Control de aforo e inserción en una única sentencia para evitar sobreventa simultánea.
    const result = await env.DB.prepare(`
      INSERT INTO reservations (id, name, email, phone, quantity, amount_cents)
      SELECT ?, ?, ?, ?, ?, ?
      WHERE COALESCE((SELECT SUM(quantity) FROM reservations WHERE status IN ('pending', 'paid')), 0) + ? <= ?
    `).bind(id, name, email, phone, quantity, price * quantity, quantity, capacity).run();
    if (!result.meta || result.meta.changes !== 1) {
      return Response.json({ error: "No quedan suficientes plazas disponibles." }, { status: 409 });
    }
    return Response.json({ id, amountCents: price * quantity, status: "pending" });
  } catch (error) {
    return Response.json({ error: "No se pudo registrar la reserva." }, { status: 500 });
  }
}
