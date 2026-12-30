const SLV_SITE_ROOT = new URL('.', document.currentScript.src).pathname;
'use strict';
const byId=id=>document.getElementById(id);
const look={
 slug:'firebird-e-cargo',
 title:'Firebird e cargo',
 left:['giacca','firebird','top','borsa','cintura','cargo','scarpe'],
 right:['occhiali','orecchini','collane','orologio','braccialetto','anelli','cavigliera']
};
const garments={
 giacca:{
  name:'Giacca biker',
  model:'AZALEA WANG · Silvina Moto Jacket',
  type:'Capispalla',
  desc:'Giubbotto biker nero cropped in similpelle, con zip asimmetrica e borchie argentate, portato sopra la giacca sportiva Firebird.',
  src:SLV_SITE_ROOT+'assets/dettagli-capi.webp',
  size:[1254,1254],
  crop:[5,5,408,408],
  xy:[[0.355,0.315],null,null]
 },
 firebird:{
  name:'Giacca Firebird',
  model:'Adidas · Firebird Classic Track Top · Nero e bianco',
  type:'Felpe',
  desc:'Giacca sportiva nera in tricot con collo alto, zip frontale aperta, logo Trifoglio bianco sul petto e tre strisce bianche lungo le maniche.',
  src:SLV_SITE_ROOT+'assets/firebird-prodotti.webp?v=1',
  size:[1254,1254],
  crop:[4,4,619,619],
  xy:[[0.415,0.235],[0.355,0.315],null]
 },
 top:{
  name:'Baby tee Fox',
  model:'Fox Racing · Racing USA Baby T-Shirt · Blu navy',
  type:'Top',
  desc:'Baby tee aderente in cotone blu navy con grafiche racing Fox sul petto.',
  src:SLV_SITE_ROOT+'assets/jogger-prodotti.webp?v=3',
  size:[1536,1024],
  crop:[4,4,504,504],
  xy:[[0.472,0.305],[0.472,0.305],[0.45,0.305]]
 },
 borsa:{
  name:'Borsa a mezzaluna',
  model:'BAGGU · Small Nylon Crescent Bag · Nero',
  type:'Borse',
  desc:'Borsa a mezzaluna in nylon riciclato nero, portata a tracolla.',
  src:SLV_SITE_ROOT+'assets/dettagli-capi.webp',
  size:[1254,1254],
  crop:[5,841,408,408],
  xy:[[0.365,0.44],[0.365,0.44],[0.365,0.44]]
 },
 cintura:{
  name:'Cintura nera',
  model:'A New Day · Leather Gold Buckle Belt · Nero e oro',
  type:'Accessori',
  desc:'Cintura sottile in pelle nera con fibbia dorata arrotondata.',
  src:SLV_SITE_ROOT+'assets/cintura-a-new-day.webp',
  size:[1254,1254],
  crop:[0,0,1254,1254],
  thumb:[420,523,540,540],
  xy:[[0.485,0.472],[0.485,0.472],[0.485,0.472]]
 },
 cargo:{
  name:'Cargo verde oliva',
  model:'American Eagle · Low-Rise Baggy Straight Cargo Pant',
  type:'Pantaloni',
  desc:'Pantaloni cargo a vita bassa e gamba larga e dritta, in cotone verde oliva con tasconi laterali.',
  src:SLV_SITE_ROOT+'assets/dettagli-capi.webp',
  size:[1254,1254],
  crop:[5,423,408,408],
  xy:[[0.415,0.65],[0.415,0.65],[0.415,0.65]]
 },
 scarpe:{
  name:'Vans Old Skool',
  model:'Vans · Old Skool · Nero e bianco',
  type:'Calzature',
  desc:'Sneakers basse nere in tela e suede con banda laterale bianca, lacci bianchi e suola in gomma.',
  src:SLV_SITE_ROOT+'assets/jogger-prodotti.webp?v=3',
  size:[1536,1024],
  crop:[1028,4,504,504],
  xy:[[0.395,0.942],[0.395,0.942],[0.395,0.942]]
 },
 occhiali:{
  name:'Occhiali ovali',
  model:'A New Day · Women’s Oval Sunglasses · Nero',
  type:'Accessori',
  desc:'Occhiali da sole ovali neri con montatura lucida e lenti scure, portati sollevati sulla testa.',
  src:SLV_SITE_ROOT+'assets/carhartt-capi.webp',
  size:[1254,1254],
  crop:[5,841,408,408],
  thumb:[49,915,327,327],
  xy:[[0.525,0.068],[0.525,0.068],[0.525,0.068]]
 },
 orecchini:{
  name:'Cerchi medi',
  model:'Cerchi dorati medi · Acciaio inox PVD',
  type:'Gioielli',
  desc:'Cerchi dorati di media grandezza al primo foro dei lobi, abbinati a piccoli punti luce e cerchietti sottili lungo la cartilagine.',
  src:SLV_SITE_ROOT+'assets/racer-prodotti.webp',
  size:[1536,1024],
  crop:[1028,516,504,504],
  xy:[[0.562,0.148],[0.562,0.148],[0.562,0.148]],
  pics:[
   {src:SLV_SITE_ROOT+'assets/racer-prodotti.webp',size:[1536,1024],crop:[1028,516,504,504],label:'Cerchi dorati medi'},
   {src:SLV_SITE_ROOT+'assets/racer-orecchini-indossati.webp?v=3',size:[1000,1000],crop:[0,0,1000,1000],label:'Orecchini indossati'}
  ]
 },
 collane:{
  name:'Collane dorate',
  model:'Figaro · Zayn (زين)',
  type:'Gioielli',
  desc:'Catena Figaro in ottone gold-filled sovrapposta alla collana personalizzata in oro giallo 14 kt con il nome di suo figlio Zayn in arabo: زين.',
  src:SLV_SITE_ROOT+'assets/collana-zayn.webp',
  size:[1254,1254],
  crop:[0,0,1254,1254],
  thumb:[285,550,680,680],
  xy:[[0.505,0.232],[0.505,0.232],[0.505,0.232]],
  pics:[
   {crop:[0,0,1254,1254],label:'Zayn · زين'},
   {src:SLV_SITE_ROOT+'assets/detroit-figaro-herringbone.webp',size:[1774,887],crop:[0,0,887,887],label:'Figaro'}
  ]
 },
 orologio:{
  name:'Orologio digitale',
  model:'Casio · F-91W-1',
  type:'Accessori',
  desc:'Orologio digitale nero con cinturino in resina, portato al polso sinistro.',
  src:SLV_SITE_ROOT+'assets/dettagli-capi.webp',
  size:[1254,1254],
  crop:[423,841,408,408],
  xy:[[0.688,0.512],[0.688,0.512],[0.688,0.512]]
 },
 braccialetto:{
  name:'Kharze zar’a',
  model:'Oro giallo e vetro blu cobalto · خرزة زرقا',
  type:'Braccialetto',
  desc:'Braccialetto a maglia forzatina con una perlina a occhio in vetro blu cobalto. Yaz lo porta al polso sinistro come amuleto contro il malocchio.',
  src:SLV_SITE_ROOT+'assets/gioielli-yaz.webp',
  size:[1254,1254],
  crop:[4,4,619,619],
  thumb:[208,298,220,220],
  xy:[[0.682,0.528],[0.682,0.528],[0.682,0.528]]
 },
 anelli:{
  name:'ʿAqīq & Fayrūz',
  model:'Oro giallo e cabochon · عقيق · فيروز',
  type:'Anelli',
  desc:'La corniola rosso-bruna della nonna materna è all’anulare destro. Il turchese azzurro venato, comprato a Detroit, è al medio sinistro. Entrambe le pietre sono ovali e montate in oro giallo.',
  src:SLV_SITE_ROOT+'assets/gioielli-yaz.webp',
  size:[1254,1254],
  crop:[4,631,619,619],
  xy:[[0.678,0.578],[0.678,0.578],[0.678,0.578]]
 },
 cavigliera:{
  name:'Khamsa',
  model:'Oro giallo · خمسة',
  type:'Cavigliera',
  desc:'Catena sottile con un pendente a forma di mano aperta, senza pietre. Gliel’ha regalata sua madre; Yaz la porta abitualmente alla caviglia sinistra.',
  src:SLV_SITE_ROOT+'assets/gioielli-yaz.webp',
  size:[1254,1254],
  crop:[631,4,619,619],
  thumb:[805,345,250,250],
  referencePoint:true,
  xy:[[0.568,0.89],[0.568,0.89],[0.568,0.89]]
 }
};
const safe=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const picture=(g,thumb=false)=>`<svg viewBox="${(thumb&&g.thumb?g.thumb:g.crop).join(' ')}" aria-hidden="true" preserveAspectRatio="xMidYMid ${thumb?'slice':'meet'}"><image href="${g.src??SLV_SITE_ROOT+'assets/dettagli-capi.webp'}" width="${g.size?.[0]??1254}" height="${g.size?.[1]??1254}"></image></svg>`;
const board=byId('board'),figure=byId('figure'),photo=byId('figure-photo'),leaders=byId('leaders'),dialog=byId('dialog');
const ns='http://www.w3.org/2000/svg';
const frame={main:{src:SLV_SITE_ROOT+'assets/fcargo-figurino.webp?v=1',w:1800,h:1024,clip:600}};
const variants=[
 {sheet:'main',x:0,label:'Yaz con giacca biker in pelle nera sopra la giacca Adidas Firebird, baby tee Fox, cargo verde oliva e Vans Old Skool'},
 {sheet:'main',x:600,label:'Yaz senza giacca biker, con giacca Adidas Firebird aperta, baby tee Fox, borsa BAGGU, cargo verde oliva e Vans Old Skool'},
 {sheet:'main',x:1200,label:'Yaz senza giacca né Firebird, in baby tee Fox blu navy, borsa BAGGU, cargo verde oliva e Vans Old Skool'}
];
let variant=0,active=null,lastControl=null;
function selectVariant(i){
 variant=i;active=null;
 const v=variants[i],f=frame[v.sheet];
 photo.setAttribute('href',f.src);photo.setAttribute('width',f.w);photo.setAttribute('height',f.h);
 figure.setAttribute('viewBox',`${v.x} 0 ${f.clip} ${f.h}`);
 figure.setAttribute('aria-label',v.label);
 document.querySelectorAll('[data-variant]').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.variant)===i)));
 ['left','right'].forEach(side=>{const rail=byId(side);rail.replaceChildren();for(const id of look[side]){
  const g=garments[id];if(!g.anchorless&&!g.xy[i])continue;
  const btn=document.createElement('button');btn.className='pin';btn.dataset.item=id;btn.type='button';
  btn.innerHTML=`<span class="thumb">${picture(g,true)}</span><span class="label">${safe(g.name)}</span>`;
  btn.addEventListener('pointerenter',()=>highlight(id));btn.addEventListener('pointerleave',()=>highlight(null));
  btn.addEventListener('focus',()=>{if(btn.matches(':focus-visible'))highlight(id)});btn.addEventListener('blur',()=>highlight(null));rail.append(btn);
 }});
 drawLeaders();
}
function highlight(id){active=id;leaders.querySelectorAll('[data-for]').forEach(x=>{const show=x.dataset.for===id;x.classList.toggle('on',show);x.style.opacity=show?(x.classList.contains('point')?'1':'.98'):'0'})}
function drawLeaders(){
 const b=board.getBoundingClientRect(),f=figure.getBoundingClientRect(),w=b.width-2,h=b.height-2;
 leaders.setAttribute('viewBox',`0 0 ${w} ${h}`);leaders.replaceChildren();
 const {clip,h:height}=frame[variants[variant].sheet];
 const scale=Math.min(f.width/clip,f.height/height),fw=clip*scale,fh=height*scale;
 const left=f.left-b.left-1+(f.width-fw)/2,top=f.top-b.top-1+(f.height-fh)/2;
 for(const btn of board.querySelectorAll('.pin')){
  const id=btn.dataset.item,g=garments[id],anchor=g.xy?.[variant],edge=g.edge;if(!anchor&&edge===undefined)continue;
  const r=btn.querySelector('.thumb').getBoundingClientRect();
  const cx=r.left-b.left-1+r.width/2,cy=r.top-b.top-1+r.height/2;
  const x=edge===undefined?left+fw*anchor[0]:Math.min(left+fw-4,cx-r.width/2-9)-9*edge;
  const y=edge===undefined?top+fh*anchor[1]:cy+(edge===0?-8:8);
  const dx=x-cx,dy=y-cy,len=Math.hypot(dx,dy)||1;
  const radius=Math.min(r.width,r.height)/2;
  const end=cx+dx*radius/len,ey=cy+dy*radius/len;
  const leader=document.createElementNS(ns,'path');leader.setAttribute('class','trace');leader.dataset.for=id;
  leader.setAttribute('d',`M${x} ${y} L${end} ${ey}`);
  const point=document.createElementNS(ns,'circle');point.setAttribute('class',g.referencePoint?'point reference-point':'point');point.dataset.for=id;point.setAttribute('r','2.3');point.setAttribute('cx',x);point.setAttribute('cy',y);leaders.append(leader,point);
 }
 highlight(active);
}
function details(id,button){
 const g=garments[id];if(!g)return;
 lastControl=button;byId('category').textContent=g.type;
 byId('detail').innerHTML=g.pics?`<div class="styling-sheet"><h2 id="detail-title">${safe(g.name)}</h2><p class="model">${safe(g.model)}</p><p class="desc">${safe(g.desc)}</p><div class="styling-pics${g.trio?' necklace-photos':''}">${lookPhotos(g)}</div></div>`:`<div class="sheet"><div class="product"${g.frame?' style="aspect-ratio:'+g.frame.join('/')+'"':''} role="img" aria-label="Dettaglio: ${safe(g.name)}">${picture(g)}</div><div><h2 id="detail-title">${safe(g.name)}</h2><p class="model">${safe(g.model)}</p><p class="desc">${safe(g.desc)}</p></div></div>`;
 if(!dialog.open)dialog.showModal();dialog.querySelector('.close').focus();
}
const styling={
 acconciatura:{
  name:'Acconciatura',
  desc:'Capelli scuri lasciati sciolti e mossi sulle spalle, con due treccine sottili ai lati del viso e gli occhiali ovali neri appoggiati sulla testa.',
  pics:[
   {src:SLV_SITE_ROOT+'assets/fcargo-capelli-fronte.webp?v=1',size:[883,883],crop:[0,0,883,883],label:'Vista frontale'},
   {src:SLV_SITE_ROOT+'assets/fcargo-capelli-lato.webp?v=1',size:[883,883],crop:[0,0,883,883],label:'Treccine e profilo'}
  ]
 },
 profumo:{
  name:'Profumo',
  desc:'Un lieve odore di cacao, cocco e vaniglia sulla pelle, con dolci note di miele tra i capelli. Caldo e delicatamente cremoso, senza fragranze aggiunte.',
  cutouts:true,
  src:SLV_SITE_ROOT+'assets/flaconi-scontornati.webp',
  size:[1536,1024],
  pics:[
   {crop:[172,18,530,994],label:'Suave · Cocoa Butter + Shea'},
   {crop:[817,18,530,994],label:'Garnier · Whole Blends Honey Treasures'}
  ]
 },
 trucco:{
  name:'Trucco',
  desc:'Trucco naturale e caldo: sopracciglia morbide, un filo sottile lungo le ciglia, lentiggini a vista e labbra nude rosate.',
  pics:[
   {src:SLV_SITE_ROOT+'assets/jogger-occhio.webp?v=2',size:[883,883],crop:[0,0,883,883],label:'Macro dell’occhio'},
   {src:SLV_SITE_ROOT+'assets/labbra-nude-rosa.webp',size:[883,883],crop:[0,0,883,883],label:'Macro delle labbra'}
  ]
 },
 manicure:{
  name:'Manicure',
  desc:'Unghie corte con smalto rosso ciliegia scuro (#8B2438), abbinate alle piccole cicatrici sulle nocche lasciate dal lavoro sui motori.',
  pics:[
   {src:SLV_SITE_ROOT+'assets/fcargo-manicure.webp?v=1',size:[883,883],crop:[0,0,883,883],label:'Smalto rosso ciliegia'},
   {src:SLV_SITE_ROOT+'assets/fcargo-unghie.webp?v=1',size:[883,883],crop:[0,0,883,883],label:'Macro delle unghie'}
  ]
 },
 galaxy:{
  name:'Samsung Galaxy S23',
  model:'Lavender · 256 GB',
  desc:'Galaxy color lavanda in una Spigen Ultra Hybrid Crystal Clear, un po’ ingiallita ai bordi. Sotto la custodia Yaz tiene adesivi da auto e una foto di Sunny; sul telefono conserva anche manuali e foto delle riparazioni.',
  link:{label:'Foto della famiglia sulla schermata di blocco',url:'https://i.imgur.com/9CJtiaR.png'},
  src:SLV_SITE_ROOT+'assets/oggetti-yaz.webp',
  pics:[{crop:[4,4,619,619],label:'Dorso del telefono e custodia'}]
 },
 zippo:{
  name:'Zippo',
  model:'Classic Black Ice 150',
  desc:'Accendino in metallo cromato nero, con spigoli consumati. Le fiamme argentate e rosso Oxblood seguono la geometria del mārij e continuano dalla cassa al coperchio.',
  src:SLV_SITE_ROOT+'assets/oggetti-yaz.webp',
  pics:[{crop:[631,4,619,619],label:'Incisione sul fronte'}]
 },
 leatherman:{
  name:'Leatherman Charge+',
  model:'Red G10 · Edizione speciale',
  desc:'Multiutensile a 19 funzioni in acciaio e G10 rosso, con fodero in nylon e inserti. Yaz lo usa per piccoli lavori meccanici; sulle impugnature sono rimaste tracce di grasso.',
  src:SLV_SITE_ROOT+'assets/oggetti-yaz.webp',
  pics:[{crop:[4,631,619,619],label:'Multiutensile, fodero e inserti'}]
 }
};
function lookPhotos(d){
 return d.pics.map((p,i)=>{
  const [x,y,w,h]=p.crop,clip='look-photo-clip-'+i,[iw,ih]=p.size??d.size??[1254,1254];
  return `<figure><svg role="img" aria-label="${safe(p.label)}" viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="xMidYMid ${d.scene?'meet':'slice'}"><defs><clipPath id="${clip}" clipPathUnits="userSpaceOnUse"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs><image clip-path="url(#${clip})" href="${safe(p.src??d.src??SLV_SITE_ROOT+'assets/dettagli-beauty.webp')}" width="${iw}" height="${ih}"></image></svg><figcaption>${safe(p.label)}</figcaption></figure>`;
 }).join('');
}
function stylingDetails(id,button){
 const d=styling[id];if(!d)return;
 lastControl=button;byId('category').textContent='Dettagli del look';
 const pics=lookPhotos(d);
 const link=d.link?`<a class="detail-link" href="${safe(d.link.url)}" target="_blank" rel="noopener noreferrer">${safe(d.link.label)}</a>`:'';
 byId('detail').innerHTML=`<div class="styling-sheet"><h2 id="detail-title" class="visually-hidden">${safe(d.name)}</h2><p class="desc">${safe(d.desc)}</p><div class="styling-pics${d.cutouts?' cutouts':''}">${pics}</div>${link}</div>`;
 if(!dialog.open)dialog.showModal();dialog.querySelector('.close').focus();
}
function archive(){
 lastControl=byId('index');byId('category').textContent='Guardaroba';
 byId('detail').innerHTML=`<h2 id="detail-title">Archivio look</h2><a class="archive-link" href="${SLV_SITE_ROOT}look/biker-e-cargo/">Biker e cargo</a><a class="archive-link" href="${SLV_SITE_ROOT}look/biker-e-jogger/">Biker e jogger</a><a class="archive-link" href="${SLV_SITE_ROOT}look/biker-e-minigonna/">Biker e minigonna</a><a class="archive-link" href="${SLV_SITE_ROOT}look/carhartt-e-denim/">Carhartt e denim</a><a class="archive-link" href="${SLV_SITE_ROOT}look/detroit-e-denim-blu/">Sierra e denim blu</a><a class="archive-link" href="${SLV_SITE_ROOT}look/felpa-e-flare/">Felpa e flare</a><a class="archive-link" href="${SLV_SITE_ROOT}look/firebird-e-baby-tee/">Firebird e baby tee</a><a class="archive-link" href="${SLV_SITE_ROOT}look/firebird-e-cargo/">Firebird e cargo</a><a class="archive-link" href="${SLV_SITE_ROOT}look/firebird-e-tuta-grigia/">Firebird e tuta grigia</a><a class="archive-link" href="${SLV_SITE_ROOT}look/oxblood-clubbing/">Oxblood clubbing</a><a class="archive-link" href="${SLV_SITE_ROOT}look/palestra/">Palestra</a><a class="archive-link" href="${SLV_SITE_ROOT}look/racer-e-minigonna/">Racer e minigonna</a><a class="archive-link" href="${SLV_SITE_ROOT}look/ufc-e-minigonna/">UFC e minigonna</a>`;
 if(!dialog.open)dialog.showModal();dialog.querySelector('.close').focus();
}
document.addEventListener('click',e=>{
 const style=e.target.closest('[data-styling]');if(style){stylingDetails(style.dataset.styling,style);return}
 const item=e.target.closest('[data-item]');if(item){details(item.dataset.item,item);return}
 const btn=e.target.closest('[data-variant]');if(btn){selectVariant(Number(btn.dataset.variant));return}
});
byId('index').onclick=archive;
dialog.querySelector('.close').onclick=()=>dialog.close();
let outside=false;
function onBackdrop(e){const r=dialog.getBoundingClientRect();return e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)}
dialog.addEventListener('pointerdown',e=>{outside=onBackdrop(e)});
dialog.addEventListener('click',e=>{if(outside&&onBackdrop(e))dialog.close();outside=false});
dialog.addEventListener('close',()=>lastControl?.focus());
new ResizeObserver(drawLeaders).observe(board);
selectVariant(0);
