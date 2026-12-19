export async function onRequestPost({request,env}) {
 if(request.headers.get('x-admin-token')!==env.ADMIN_TOKEN)return Response.json({error:'Acceso no autorizado.'},{status:401});
 const {ticketId}=await request.json();const t=await env.DB.prepare('SELECT id,used_at FROM tickets WHERE id=?').bind(ticketId).first();
 if(!t)return Response.json({error:'Entrada no encontrada.'},{status:404});
 if(t.used_at)return Response.json({error:'Esta entrada ya se ha utilizado.'},{status:409});
 await env.DB.prepare("UPDATE tickets SET used_at=datetime('now') WHERE id=? AND used_at IS NULL").bind(ticketId).run();
 return Response.json({ok:true});
}
