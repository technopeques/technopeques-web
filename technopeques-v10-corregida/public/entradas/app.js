const c=window.TP_CONFIG;
const euro=n=>new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);
document.getElementById('event-title').textContent=c.eventTitle;
document.getElementById('event-description').textContent=c.eventDescription;
document.getElementById('event-date').textContent=c.eventDate;
document.getElementById('event-time').textContent=c.eventTime;
document.getElementById('event-venue').textContent=c.venue;
document.getElementById('event-price').textContent=euro(c.priceEUR)+' por entrada';
const q=document.getElementById('quantity');
for(let i=1;i<=12;i++){const o=document.createElement('option');o.value=i;o.textContent=i+(i===1?' entrada':' entradas');q.append(o)}
function update(){document.getElementById('total').textContent=euro(Number(q.value)*c.priceEUR)}
q.addEventListener('change',update);update();
document.getElementById('booking-form').addEventListener('submit',async e=>{
 e.preventDefault();const f=e.currentTarget,button=f.querySelector('button'),msg=document.getElementById('form-message');
 button.disabled=true;button.textContent='REGISTRANDO…';msg.textContent='';
 const data=Object.fromEntries(new FormData(f));data.quantity=Number(data.quantity);
 try{const r=await fetch('/api/reservations',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)});const out=await r.json();if(!r.ok)throw new Error(out.error||'No se pudo registrar la reserva.');
 sessionStorage.setItem('tp_reservation',JSON.stringify(out));
 location.href='/entradas/reserva.html';
 }catch(err){msg.textContent=err.message;button.disabled=false;button.textContent='CREAR RESERVA'}
});
