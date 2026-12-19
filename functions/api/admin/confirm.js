export async function onRequestPost({request,env}) {
 if(request.headers.get('x-admin-token')!==env.ADMIN_TOKEN)return Response.json({error:'Acceso no autorizado.'},{status:401});
 const {id}=await request.json();const r=await env.DB.prepare('SELECT * FROM reservations WHERE id=?').bind(id).first();
 if(!r)return Response.json({error:'Reserva no encontrada.'},{status:404});
 if(r.status!=='paid'){
  await env.DB.prepare("UPDATE reservations SET status='paid',paid_at=datetime('now') WHERE id=?").bind(id).run();
  for(let i=0;i<r.quantity;i++)await env.DB.prepare('INSERT INTO tickets(id,reservation_id) VALUES(?,?)').bind(crypto.randomUUID(),id).run();
 }
 const key=btoa(id+':'+env.TICKET_SECRET).replace(/[^a-zA-Z0-9]/g,'');
 return Response.json({ok:true,publicKey:key});
}
