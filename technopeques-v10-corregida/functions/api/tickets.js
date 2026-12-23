export async function onRequestGet({request,env}) {
 const key=new URL(request.url).searchParams.get('key');if(!key)return Response.json({error:'Enlace incompleto.'},{status:400});
 if(!env.TICKET_SECRET)return Response.json({error:'Servicio de entradas no configurado.'},{status:500});
 const {results}=await env.DB.prepare("SELECT r.id AS reservation_id,r.status,t.id,t.used_at FROM reservations r JOIN tickets t ON t.reservation_id=r.id WHERE r.status='paid'").all();
 for(const row of results){const expected=btoa(row.reservation_id+':'+env.TICKET_SECRET).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/g,'');if(expected===key)return Response.json({tickets:results.filter(x=>x.reservation_id===row.reservation_id).map(x=>({id:x.id,used:!!x.used_at}))})}
 return Response.json({error:'Enlace no válido o reserva no confirmada.'},{status:404});
}
