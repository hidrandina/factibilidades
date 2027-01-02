function trazabilidad196(){
 if(busy||!data||data.role==='Operador'||!permite10('view')||$('traza196'))return;
 $('menu6').close();
 const z=document.createElement('dialog');z.id='traza196';
 z.style.cssText='position:fixed;inset:0;top:0;bottom:0;margin:auto;width:min(97vw,1850px);max-width:97vw;max-height:94vh;height:auto;overflow:auto;padding:0;border:0;border-radius:16px;background:#f1f4f8';
 const host=document.createElement('div');z.append(host);document.body.append(z);
 const root=host.attachShadow({mode:'open'}),q=id=>root.getElementById(id);
 root.innerHTML="<style>\n*{box-sizing:border-box}:host{margin:0;background:#f1f4f8;color:#172742;font:16px \"Segoe UI\",Arial,sans-serif}button,input{font:inherit;color:inherit;background:white;cursor:pointer;border:1px solid #cdd6e3;border-radius:10px;padding:10px 15px;font-size:15px;font-weight:600}button:hover{box-shadow:0 2px 9px #10204b24;transform:translateY(-1px)}button:focus-visible{outline:3px solid #ed9e2a}header,form,nav,.row,.tools,.pal,footer,.tag,.person{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header{background:var(--head);color:white;padding:13px 3%;font-weight:600}header i{font:bold italic 24px Arial;letter-spacing:-1px;padding-right:18px;border-right:1px solid #ffffff50;margin-right:8px}form{margin-left:auto;gap:6px}input{width:165px;color:#172742;cursor:text}form button{background:#ffffff18;border-color:#ffffff75}#msg{color:#ffdcaa;width:100%;text-align:right}#msg:empty{display:none}main{width:95%;margin:22px auto;max-width:1850px}.row,.tools{justify-content:space-between}h1{font-size:clamp(24px,2vw,34px);margin:6px 0;letter-spacing:-.6px}.eyebrow{font-size:13px;font-weight:750;letter-spacing:1px;color:var(--primary)}.muted,small{color:#55657b;font-size:15px;line-height:1.5}.tag{background:#d5f4e9;color:#006447;font-weight:700;padding:7px 14px;border-radius:24px;justify-content:center;margin-bottom:6px}.tools{margin:20px 0 12px}.on,#play{background:var(--primary);color:white;border-color:var(--primary)}.pal button{padding:8px 11px;font-size:14px}.pal b{display:inline-block;width:13px;height:13px;border-radius:5px;margin-right:7px;vertical-align:-1px}.chosen{border-color:var(--primary);box-shadow:inset 0 0 0 1px var(--primary);color:var(--primary)}section{border-radius:18px;overflow:hidden;box-shadow:0 6px 24px #18355b10;border:1px solid #d8e1ec;background:white}#canvas{overflow:auto;background:var(--panel)}.board{min-width:1120px;padding:22px 18px 25px;color:var(--fore);background-image:radial-gradient(var(--dots) .9px,transparent 1px);background-size:21px 21px}.grid{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:12px}.band{font-size:15px;font-weight:700;padding:0 3px 11px;border-bottom:3px solid var(--accent);display:flex;justify-content:space-between}.band span{font-size:14px;font-weight:500}.rail{position:relative;margin:23px 0 19px}.rail:before,.rail:after{content:\"\";position:absolute;top:19px;left:7.14%;right:7.14%;height:4px;background:var(--dots)}.rail:after{background:var(--accent);width:var(--pct)}.bubble{z-index:1;justify-self:center;display:grid;place-items:center;width:42px;height:42px;padding:0;background:var(--panel);color:var(--fore);border:2px solid var(--fore);border-radius:50%}.lit{background:var(--accent);color:var(--panel);border-color:var(--accent)}.current{box-shadow:0 0 0 4px var(--panel),0 0 0 6px var(--accent)}.tile{position:relative;text-align:left;background:#fff;color:#172742;min-width:0;padding:15px clamp(9px,1vw,20px);border:1px solid #d4dfe9;border-radius:13px;box-shadow:0 3px 7px #001c4112;display:flex;flex-direction:column;align-items:stretch;gap:6px}.tile.active{background:var(--primary);color:white;box-shadow:0 0 0 3px var(--accent);border-color:transparent}.tile em{font-style:normal;font-size:clamp(16px,1.22vw,22px);font-weight:750;letter-spacing:-.35px}.tile small{font-size:clamp(14px,1.08vw,19px);color:inherit;font-weight:500}.date{display:flex;align-items:center;gap:7px;font-size:14px;color:var(--primary);margin-bottom:5px}.active .date{color:white}svg{width:21px;height:21px;flex:none}.tile .who{font-size:14px;border-top:1px solid #8c9aaa50;padding-top:10px;margin-top:8px;color:#506077}.active .who{color:white}.badge{border-radius:6px;font-size:14px;background:#dbf6eb;color:#055d47;align-self:flex-start;padding:3px 6px}.bad{background:#ffe7dd;color:#9a311b}.lane{grid-template-columns:150px repeat(var(--n),minmax(0,1fr));position:relative;grid-template-rows:repeat(3,minmax(105px,auto));gap:10px}.lane .tile{padding:9px;gap:2px;justify-content:center}.lane .date{margin-bottom:2px}.lane .tile em{font-size:clamp(15px,1.15vw,20px)}.lane .tile small{font-size:clamp(14px,1.06vw,18px)}.date svg,.person svg{margin-right:3px}.stripe{grid-column:1/-1;background:var(--stripe);border-radius:12px}.person{font-weight:700;flex-wrap:nowrap;padding-left:12px;font-size:15px}.lane svg.wire{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.dates{display:grid;grid-template-columns:150px repeat(var(--n),1fr);gap:10px;font-size:14px;font-weight:650;text-align:center;margin-bottom:13px}.dates div:first-child{text-align:left;padding-left:12px}footer{padding:18px 20px;gap:14px}footer div{flex:1;min-width:240px}footer b{font-size:18px;display:block;margin-bottom:5px}footer button{padding:10px 13px}button:disabled{opacity:.4;cursor:default}#num{font-weight:700;color:var(--primary)}#hint{margin:14px 0;text-align:center}#hint small{font-size:14px}@media(max-width:760px){form{margin:0}main{margin:10px auto}.tools{margin:12px 0}.pal,nav{gap:5px}.pal button,nav button{font-size:13px;padding:8px}footer div{min-width:100%;order:2}footer{padding:13px;gap:8px}.tag{display:inline-flex;margin-right:7px}header{font-size:14px}.board{padding:16px}.muted{font-size:14px}#play{margin-left:auto}}\n\n:host{display:block;--head:#15396b;--primary:#1855aa;--panel:#e4efff;--fore:#183f78;--accent:#255cb0;--dots:#183f7824;--stripe:#183f7810}\n[hidden]{display:none!important}header{justify-content:space-between;font-size:20px}header button{background:transparent;color:white;border-color:#ffffff66}\nform{background:white;padding:16px 2.5%;gap:10px;align-items:flex-end}form label{display:grid;gap:5px;font-weight:600;font-size:14px;flex:1;min-width:175px}input{width:100%}#find,#full{color:white;background:var(--primary)}#msg{margin:0;color:#9a311b;text-align:left}\n.busy:disabled{color:white!important;background:#105fb2!important;opacity:1}.busy:before{content:'';display:inline-block;border:2px solid white;border-right-color:transparent;border-radius:50%;height:13px;width:13px;margin-right:8px;animation:sp .8s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}\n.pending{background:#ffefcc;color:#7b4700}.tile,.band,.dates div,h1,footer div,.muted{overflow-wrap:anywhere}.tile{align-self:stretch}.date{white-space:nowrap}.rail:before,.rail:after{left:var(--offset);right:var(--offset)}.lane .person{position:relative;left:0;background:#d6e8fe;z-index:2;border-radius:10px}.lane .who{margin-top:0}.band{align-items:end}#canvas{color:#183f78}.row small{display:block;text-align:right}#stats{font-size:14px}main{margin:16px auto}.tools{margin:12px 0}.lane .tile{min-height:110px}.lane{grid-template-columns:150px repeat(var(--n),minmax(0,1fr))}.dates{grid-template-columns:150px repeat(var(--n),minmax(0,1fr))}#full{margin-left:auto}form button{margin-left:6px}nav button{margin-right:6px}footer button{margin:0 6px}.board{padding:14px}.rail{margin:16px 0}.lane .tile{padding:7px}.lane .date{font-size:13px;gap:2px}.lane .date svg{width:16px}.lane .who{padding-top:2px}#full:disabled{background:#63728a;opacity:.65}\n</style><header>Trazabilidad gráfica de expediente<button id=\"close\" aria-label=\"Cerrar\">✕</button></header>\n<form id=\"search\"><label>Buscar por expediente, boleta, ficha, solicitante, representante, dirección, teléfono o correo<input id=\"number\" placeholder=\"Escribe un número, nombre, dirección o contacto\" maxlength=\"200\" autocomplete=\"off\" required></label><button id=\"find\">Consultar</button><button type=\"button\" id=\"clear\">Limpiar</button><button type=\"button\" id=\"full\" disabled>Consultar detalle</button><div id=\"msg\" role=\"alert\"></div></form><div id=\"matches\" style=\"max-height:55vh;overflow:auto;display:flex;gap:8px;flex-wrap:wrap;margin:0 2.5%\"></div>\n<main hidden id=\"result\"><div class=row><div><div id=code class=eyebrow></div><h1 id=name></h1><div id=address class=muted></div></div><div><div id=state></div><small id=stats></small></div></div>\n<div class=tools><nav><button id=circuit>01　Circuito eléctrico</button><button id=participants>08　Participantes</button></nav><small>Selecciona un evento para ver su información.</small></div><section><div id=canvas></div><footer id=foot><button id=prev aria-label=Anterior>←</button><span id=num></span><button id=next aria-label=Siguiente>→</button><div aria-live=polite><b id=title></b><small id=detail></small></div><button id=play>▶  Reproducir</button></footer></section></main>";
 const form=q('search'),input=q('number'),detail=q('full'),tabs=[q('circuit'),q('participants')];
 let events=[],mode=0,idx=0,timer=null,record=null,loading=false;
 const esc196=x=>String(x??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const join=(...a)=>a.filter(Boolean).join(' · '),fmt=x=>x?x.split('-').reverse().join('/'):'Sin fecha';
 const icon=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="'+d+'"/></svg>';
const icons=['M5 3H19V21L15 19L12 21L9 19L5 21Z M9 8H15M9 12H15','M2 5H22V19H2Z M2 5L12 13L22 5','M3 12H21M14 5L21 12L14 19','M20 20L15 15M17 10A7 7 0 1 1 3 10A7 7 0 0 1 17 10M7 10H13','M5 3H19V21H5Z M9 12H15M12 9V15',null,'M20 20L15 15M17 10A7 7 0 1 1 3 10A7 7 0 0 1 17 10M7 10L9 12L13 8'];icons[5]=icons[2];

 function build(r){
  const list=[], byBill=new Map();
  for(const visit of r.ins){
   if(!byBill.has(visit.billId))byBill.set(visit.billId,[]);
   byBill.get(visit.billId).push(visit)
  }
  const add=(when,b,kind,title,ref,who,info,lane,result,visitId)=>list.push({when,visitId,b,kind,title,ref,who,info,lane,result,n:list.length});
  for(const b of [...r.b].sort((a,b)=>a.seq-b.seq)){
   add(b.received||b.created,b,0,b.seq===1?'Principal':'Adicional','Boleta '+b.num,b.billName||'Sin solicitante',join(b.billName,b.billAddr,b.phone,b.mail,'Emisión '+fmt(b.created),'Recepción '+fmt(b.received),b.note),0);
   if(b.seq===1)for(const a of r.letters||[])add(a.when,b,1,'Carta UIA','N.º '+a.num,'Carta UIA',join(a.file?.name,a.note),0);
   const lane=x=>x.who==='Contratista'?1:x.who==='Hidrandina'?2:3;
   for(const a of b.history||[])add(a.when,b,2,'Derivación',a.who,a.person||a.who,join(a.who,a.person,a.note),lane(a));
   for(const a of (byBill.get(b.id)||[]).sort((x,y)=>x.order-y.order)){
    add(a.when,b,a.result==='Sí'?6:3,label9(a),'Ficha '+a.num,a.person||a.who,join(a.who,a.person,a.phase,a.networkType,a.voltage,a.note),lane(a),a.result==='Sí'?'Factible':a.result==='No'?'No factible':'',a.id);
   }
  }
  (r.atenciones||[]).forEach((a,i)=>{
   add(a.when,null,1,'Atención '+(i+1),a.num?'Carta '+a.num:'Contribución',a.author,join(a.author,a.note),2);
   if(a.reopened)add(a.reopened,null,4,'Reapertura','Atención '+(i+1),'Expediente','Contribución reembolsable',3)
  });
  return list.sort((a,b)=>(a.when||'9999').localeCompare(b.when||'9999')||a.n-b.n)
 }
 function tile(e,i){
  const h=esc196;
  return '<button type="button" class="tile '+(i===idx?'active':'')+'" data-i="'+i+'" aria-pressed="'+(i===idx)+'" style="grid-column:'+(i+1+mode)+';grid-row:'+(mode?e.lane+1:1)+'"><span class=date>'+icon(icons[e.kind])+h(fmt(e.when))+'</span><em>'+h(e.title)+'</em><small>'+h(e.ref)+'</small>'+(e.result?'<span class="badge '+(e.result==='No factible'?'bad':'')+'">'+e.result+'</span>':'')+(!mode||e.kind===0?'<span class=who>'+h(e.who)+'</span>':'')+'</button>'
 }
 function wires(){
  const a=root.querySelector('.lane');if(!a)return;
  const p=[...a.querySelectorAll('.tile')].map(t=>[t.offsetLeft+t.offsetWidth/2,t.offsetTop+t.offsetHeight/2]);
  let path='M'+p[0];for(let i=1;i<p.length;i++)path+='H'+(p[i-1][0]+p[i][0])/2+'V'+p[i][1]+'H'+p[i][0];
  q('lines').setAttribute('d',path)
 }
 let rendered=null;
 function draw(){
  tabs.forEach((b,i)=>{b.className=i===mode?'on':'';b.setAttribute('aria-pressed',i===mode)});
  const n=events.length,box=q('canvas');if(!n){box.textContent='Sin movimientos registrados.';return}
  if(rendered && rendered.mode===mode && rendered.events===events){
   const {tiles,dots,rail,last}=rendered;
   if(last!==idx){
    for(const i of [last,idx]){
     tiles[i].classList.toggle('active',i===idx);
     tiles[i].setAttribute('aria-pressed',i===idx);
     if(rail)dots[i].classList.toggle('current',i===idx)
    }
    if(rail){
     for(let i=Math.min(last,idx)+1;i<=Math.max(last,idx);i++)dots[i].classList.toggle('lit',i<=idx);
     rail.style.setProperty('--pct','calc((100% + 12px) * '+idx+' / '+n+')')
    }
    rendered.last=idx
   }
  }else{
  let s='',cards=events.map(tile).join(''),groups='';
  for(let i=0;i<n;){
   let j=i+1;while(j<n&&events[j].b===events[i].b)j++;
   const b=events[i].b;
   groups+='<div class=band style="grid-column:span '+(j-i)+'">'+(b?(b.seq===1?'Principal':'Adicional')+' · '+esc196(b.num):'Expediente')+'</div>';i=j
  }
  if(!mode){
   s='<div class=grid>'+groups+'</div><div class="grid rail" style="--offset:calc((100% + 12px) / '+(2*n)+' - 6px);--pct:calc((100% + 12px) * '+idx+' / '+n+')">'+events.map((_,i)=>'<button class="bubble '+(i<=idx?'lit ':'')+(i===idx?'current':'')+'" data-i="'+i+'">'+(i+1)+'</button>').join('')+'</div><div class=grid>'+cards+'</div>'
  }else{
   const lanes=['Solicitantes','Contratista','Hidrandina','Expediente'].slice(0,events.some(e=>e.lane===3)?4:3);
   s='<div class=dates><div>Participantes</div>'+events.map((e,i)=>'<div>'+(i+1)+' · '+(e.b?'Boleta '+esc196(e.b.num):'Expediente')+'</div>').join('')+'</div><div class="grid lane" style="grid-template-rows:repeat('+lanes.length+',minmax(108px,auto))">'+lanes.map((l,i)=>'<div class=stripe style="grid-row:'+(i+1)+'"></div><div class=person style="grid-row:'+(i+1)+';grid-column:1">'+l+'</div>').join('')+'<svg class=wire><path id=lines stroke="var(--accent)" fill="none" stroke-width="3"/></svg>'+cards+'</div>'
  }
  box.innerHTML='<div class=board style="--n:'+n+';min-width:'+(n*149+36+mode*154)+'px">'+s+'</div>';wires();
  rendered={events,mode,last:idx,tiles:box.querySelectorAll('.tile'),dots:box.querySelectorAll('.bubble'),rail:box.querySelector('.rail')};
  }
  let g=rendered.tiles[idx];box.scrollLeft+=g.getBoundingClientRect().left-box.getBoundingClientRect().left+(g.offsetWidth-box.clientWidth)/2;
  let e=events[idx];q('title').textContent=join(fmt(e.when),e.title,e.ref,e.result);q('detail').textContent=join(e.b?'Boleta '+e.b.num:record.id,e.info);
  q('num').textContent=(idx+1)+' / '+n;q('prev').disabled=!idx;q('next').disabled=idx===n-1
 }
 const synth=window.speechSynthesis,available=!!(synth&&window.SpeechSynthesisUtterance);
 q('foot').insertAdjacentHTML('afterend',`<style>
 .audio{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 18px;background:#eef6ff;border-top:1px solid #d4e2f2;font-size:14px}
 .audio label{display:flex;align-items:center;gap:7px;min-width:0;font-weight:600}
 .audio select{min-width:0;max-width:260px;padding:9px;background:white;color:#17365c;border:1px solid #bfd1e6;border-radius:8px;font:inherit}
 .audio button{padding:8px 12px;font-size:14px}.audio output{color:#264971}
 </style><div class="audio"><label>Voz<select id="voice"></select></label><label>Velocidad<select id="rate"><option value=".8">0,8×</option><option value="1" selected>1×</option><option value="1.2">1,2×</option><option value="1.5">1,5×</option></select></label><button id="mute">Silenciar</button><button id="again">↻ Repetir</button><output id="say" aria-live="polite"></output></div>`);
 let muted=!available,playing=false,held=false,serial=0,utter=null,voices=[],intro=true;
 const status=t=>q('say').textContent=t;
 function loadVoices(){
  const select=q('voice'),old=select.value;
  voices=synth.getVoices().filter(v=>/^es([-_]|$)/i.test(v.lang)).sort((a,b)=>Number(b.localService)-Number(a.localService)||Number(b.lang==='es-PE')-Number(a.lang==='es-PE'));
  select.options.length=0;select.add(new Option('Español automático',''));
  voices.forEach(v=>select.add(new Option(v.name+' · '+v.lang+(v.localService?'':' · en línea'),v.voiceURI)));
  if(voices.some(v=>v.voiceURI===old))select.value=old
 }
 if(available){loadVoices();synth.addEventListener('voiceschanged',loadVoices)}
 function controls(){
  q('play').textContent=playing?'Ⅱ Pausar':held?'▶ Continuar':muted?'▶ Reproducir':'▶ Narrar';
  q('mute').textContent=muted?'Activar voz':'Silenciar';
  for(const id of ['voice','rate','mute'])q(id).disabled=!available;
 }
 const digits=x=>String(x).replace(/[0-9]+/g,n=>n.split('').join(' '));
 function narration(){
  const e=events[idx],date=e.when?'El '+new Date(e.when+'T12:00:00').toLocaleDateString('es-PE',{day:'numeric',month:'long',year:'numeric'})+', ':'';
  let t=intro?'Expediente '+record.id.replace(/^EXP-0*/i,'')+'. '+record.type+'. Solicitante, '+record.name+'. ':'';
  t+=date;
  if(e.kind===0)t+=(e.b.received?'se recibió':'se emitió')+' la boleta '+e.title.toLowerCase()+' número '+digits(e.b.num)+(e.b.billName&&e.b.billName!==record.name?', de '+e.b.billName:'');
  else if(e.kind===2)t+='se derivó la boleta a '+e.ref+(e.who&&e.who!==e.ref?', a cargo de '+e.who:'');
  else if(e.kind===3||e.kind===6)t+='se realizó la '+e.title+', '+digits(e.ref)+(e.who?', a cargo de '+e.who:'')+(e.result?'. Resultado, '+e.result:'');
  else t+='se registró '+e.title+', '+digits(e.ref);
  return t+'.'+(idx===events.length-1?' El expediente se encuentra '+record.state+'.':'')
 }
 function cancelAudio(){
  serial++;clearTimeout(timer);timer=null;
  if(utter){utter=null;synth.cancel()}
 }
 function pause(){cancelAudio();playing=held=false;controls();status(available?'':'Voz no disponible. Recorrido visual.')}
 function step(){
  cancelAudio();if(!z.open||!record||!events.length)return;
  playing=true;held=false;controls();draw();
  const token=serial;
  function next(){
   if(token!==serial||!playing||!z.open)return;
   utter=null;intro=false;
   if(idx+1===events.length){pause();status('Recorrido finalizado');return}
   idx++;step()
  }
  function visual(){
   status(available?'Recorrido sin voz':'Voz no disponible. Recorrido visual.');
   timer=setTimeout(next,2200/Number(q('rate').value))
  }
  if(muted)return visual();
  function failure(){
   if(token!==serial)return;
   cancelAudio();muted=true;step();status('No se pudo reproducir la voz. Continúa el recorrido visual.')
  }
  try{
   const u=utter=new SpeechSynthesisUtterance(narration());
   const v=voices.find(x=>x.voiceURI===q('voice').value)||voices.find(x=>x.localService);
   if(v)u.voice=v;
   u.lang=v?.lang||'es-PE';u.rate=Number(q('rate').value);
   u.onend=next;u.onerror=failure;
   u.onstart=()=>{if(token===serial)clearTimeout(timer)};
   status('Narrando · '+(idx+1)+' de '+events.length);
   timer=setTimeout(failure,10000);synth.speak(u)
  }catch(err){failure()}
 }
 function replay(){if(!events.length)return;idx=0;intro=true;step()}
 function pick(i){
  if(i<0||i>=events.length)return;
  const active=playing;pause();idx=i;intro=false;held=true;
  if(active)step();else{draw();controls();q('play').textContent=muted?'▶ Desde aquí':'▶ Narrar desde aquí'}
 }
 q('play').onclick=()=>{
  if(!playing)return held?step():replay();
  cancelAudio();playing=false;held=true;controls();status('En pausa · Se retomará desde este evento')
 };
 q('again').onclick=replay;
 q('mute').onclick=()=>{muted=!muted;controls();if(playing)step();else status(muted?'Voz desactivada':'Voz activada')};
 q('voice').onchange=q('rate').onchange=()=>{if(playing)step()};
 window.addEventListener('pagehide',pause);
 controls();
 tabs.forEach((b,i)=>b.onclick=()=>{mode=i;draw()});
 q('canvas').onclick=e=>{const b=e.target.closest('[data-i]');if(b)pick(+b.dataset.i)};
 q('prev').onclick=()=>pick(idx-1);q('next').onclick=()=>pick(idx+1);
 let searched='';
 function reset(){pause();searched='';q('matches').textContent='';rendered=null;record=null;events=[];detail.disabled=true;q('result').hidden=true;q('canvas').textContent='';q('msg').textContent=''}
 input.oninput=reset;
 q('clear').onclick=()=>{reset();input.value='';input.focus()};
 async function run(btn,fn){
  if(loading||busy)return;loading=true;pause();form.inert=true;
  const controls=[...root.querySelectorAll('input:enabled,button:enabled')];controls.forEach(b=>b.disabled=true);
  try{await fn()}catch(err){q('msg').textContent=err.message||'No se pudo consultar el expediente.'}
  finally{form.inert=false;loading=false;controls.forEach(b=>b.disabled=false);detail.disabled=!record}
 }
 form.onsubmit=ev=>{ev.preventDefault();search(null)};
 async function search(choice){
  if(loading||busy)return;
  reset();
  const numero=input.value.trim();input.value=numero;
  if(!numero){q('msg').textContent='Escribe un número de expediente, boleta o ficha, nombre o dirección.';return}
  await run(q('find'),async()=>{
   const session=sesion7,finish=progreso(q('find'));let reply;
   try{reply=await gateway7('list',{filtros17:{traza199:true,numero,choice}})}finally{finish()}
   if(!z.open||session!==sesion7||input.value!==numero)return;
   if(Array.isArray(reply?.matches)){
    q('msg').textContent=reply.matches.length?'Selecciona una coincidencia para ver la trazabilidad.':'Sin coincidencias. Verifica el número, nombre, dirección o contacto.';
    for(const m of reply.matches){
     const btn=document.createElement('button');btn.type='button';
     btn.textContent=join(m.kind===2?null:m.id,m.label+' '+m.num,m.bill?'Boleta '+m.bill:'',m.name,m.addr);
     btn.style.cssText='width:100%;text-align:left;overflow-wrap:anywhere';
     btn.onclick=()=>search({id:m.id,doc:m.doc,kind:m.kind});q('matches').append(btn)
    }
    return
   }
   const r=reply?.record,m=reply?.match;
   if(!m||!r||r.id!==m.id)throw Error('Verifica que Apps Script tenga publicada la versión 18.10.4.');
   events=build(r);
   idx=m.kind===2?Math.max(0,events.length-1):events.findIndex(e=>m.kind===1?e.visitId===m.doc:e.kind===0&&e.b.id===m.doc);
   if(idx<0)throw Error('No se pudo identificar el movimiento. Vuelve a consultar.');
   searched=numero;
   q('code').textContent=join(r.id,r.type);q('name').textContent=r.name;
   q('address').textContent=join(r.addr,r.dist,r.prov,r.dept);
   q('state').textContent=r.state;q('state').className='tag'+(r.state==='Pendiente'?' pending':'');
   q('stats').textContent=join('Boletas '+r.b.length,'Visitas '+r.ins.length,'Registro '+fmt(r.registered));
   q('result').hidden=false;q('foot').hidden=!events.length;q('play').hidden=!events.length;
   record=r;draw()
  })
 };
 detail.onclick=()=>{
  if(!record||input.value!==searched||!z.open||!sesion7||data.role==='Operador')return;
  run(detail,()=>openRow(0,'view',record.id,detail,null,record))
 };
 q('close').onclick=()=>{if(!loading)z.close()};
 z.oncancel=e=>{if(loading)e.preventDefault()};
 z.onclose=()=>{reset();window.removeEventListener('pagehide',pause);if(available)synth.removeEventListener('voiceschanged',loadVoices);window.removeEventListener('resize',wires);z.remove()};
 window.addEventListener('resize',wires);z.showModal();input.focus()
}
