export async function onRequestPost({request,env}) {
 try {
  const b=await request.json();
  const name=String(b.name||'').trim();
  const email=String(b.email||'').trim();
  const phone=String(b.phone||'').trim();
  const quantity=Number(b.quantity);

  if(name.length<2||!/^\S+@\S+\.\S+$/.test(email)||phone.length<6||!Number.isInteger(quantity)||quantity<1||quantity>12)
   return Response.json({error:'Revisa los datos de la reserva.'},{status:400});

  const cfg=await env.DB.prepare("SELECT COALESCE(SUM(quantity),0) AS sold FROM reservations WHERE status IN ('pending','paid')").first();
  const cap=Number(env.CAPACITY||40);

  if(cfg.sold+quantity>cap)
   return Response.json({error:'No quedan suficientes plazas disponibles.'},{status:409});

  const id='TP-'+crypto.randomUUID().slice(0,8).toUpperCase();
  const price=Number(env.PRICE_CENTS||900);

  await env.DB.prepare('INSERT INTO reservations(id,name,email,phone,quantity,amount_cents) VALUES(?,?,?,?,?,?)')
   .bind(id,name,email,phone,quantity,price*quantity).run();

  return Response.json({
   id,
   amountCents:price*quantity,
   status:'pending',
   bizumPhone:env.BIZUM_PHONE||''
  });
 } catch(e) {
  return Response.json({error:'No se pudo registrar la reserva.'},{status:500});
 }
}
