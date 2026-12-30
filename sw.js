// Solo navegación dentro de Factibilidades. Sin almacenamiento de datos.
self.addEventListener('fetch',event=>{
 const r=event.request;
 if(r.method==='GET' && r.mode==='navigate' && r.url.startsWith(self.registration.scope)){
 event.respondWith(fetch(r).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FACTIBILIDADES - VENTAS</title><main style="font:18px system-ui;color:#103e39;padding:8%"><h2>FACTIBILIDADES - VENTAS</h2><p>Revisa tu conexión a Internet.</p><a href="/factibilidades/">Reintentar</a></main>',{headers:{'Content-Type':'text/html;charset=UTF-8','Cache-Control':'no-store'}})));
 }
});
