export async function onRequestGet({request,env}) {
 if(request.headers.get('x-admin-token')!==env.ADMIN_TOKEN)return Response.json({error:'Acceso no autorizado.'},{status:401});
 const {results}=await env.DB.prepare('SELECT id,name,email,phone,quantity,amount_cents,status,created_at FROM reservations ORDER BY created_at DESC LIMIT 200').all();
 for (const r of results) {
  const {results:tickets}=await env.DB.prepare('SELECT id,used_at FROM tickets WHERE reservation_id=? ORDER BY rowid').bind(r.id).all();
  r.tickets=tickets;
  if(r.status==='paid') r.ticketsUrl='/tickets.html?key='+encodeURIComponent(btoa(r.id+':'+env.TICKET_SECRET).replace(/[^a-zA-Z0-9]/g,''));
 }
 return Response.json({reservations:results});
}
