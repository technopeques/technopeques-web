export async function onRequestGet({request,env}) {
 const id=new URL(request.url).searchParams.get('ticket');if(!id)return Response.json({error:'Código no válido.'},{status:400});
 const t=await env.DB.prepare("SELECT t.id,t.used_at,r.status FROM tickets t JOIN reservations r ON r.id=t.reservation_id WHERE t.id=?").bind(id).first();
 if(!t||t.status!=='paid')return Response.json({valid:false,message:'Entrada no válida.'},{status:404});
 return Response.json({valid:!t.used_at,message:t.used_at?'Entrada ya utilizada.':'Entrada válida. Para registrar el acceso, usa el panel de control.'});
}
