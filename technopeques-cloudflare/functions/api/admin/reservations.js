export async function onRequestGet({request,env}) {
 if(request.headers.get('x-admin-token')!==env.ADMIN_TOKEN)return Response.json({error:'Acceso no autorizado.'},{status:401});
 const {results}=await env.DB.prepare('SELECT id,name,email,phone,quantity,amount_cents,status,created_at FROM reservations ORDER BY created_at DESC LIMIT 200').all();
 return Response.json({reservations:results});
}
