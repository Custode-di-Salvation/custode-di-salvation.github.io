const SLV_SITE_ROOT = new URL('.', document.currentScript.src).pathname;
'use strict';
const byId=id=>document.getElementById(id);
const look={
 slug:'biker-e-jogger',
 title:'Biker e jogger',
 left:['giacca','felpa','top','borsone','jogger','calzini','scarpe'],
 right:['occhiali','pinza','orecchini','collana','orologio','braccialetto','anelli','cavigliera']
};
const garments={
 giacca:{
  name:'Giacca biker',
  model:'AZALEA WANG · Silvina Moto Jacket',
  type:'Capispalla',
  desc:'Giubbotto biker nero cropped in similpelle, con zip asimmetrica e borchie argentate.',
  src:SLV_SITE_ROOT+'assets/dettagli-capi.webp',
  size:[1254,1254],
  crop:[5,5,408,408],
  xy:[[0.382,0.315],null,null]
 },
 felpa:{
  name:'Felpa grigia',
  model:'GAP · VintageSoft Wedge Zip Hoodie · Grigio mélange',
  type:'Felpe',
  desc:'Felpa oversize grigio mélange con cappuccio e cerniera, portata aperta sotto il giubbotto biker.',
  src:SLV_SITE_ROOT+'assets/dettagli-capi.webp',
  size:[1254,1254],
  crop:[423,5,408,408],
  xy:[[0.422,0.235],[0.39,0.31],null]
 },
 top:{
  name:'Baby tee Fox',
  model:'Fox Racing · Racing USA Baby T-Shirt · Blu navy',
  type:'Top',
  desc:'Baby tee aderente in cotone blu navy con grafiche racing Fox sul petto.',
  src:SLV_SITE_ROOT+'assets/jogger-prodotti.webp?v=3',
  size:[1536,1024],
  crop:[4,4,504,504],
  xy:[[0.475,0.315],[0.475,0.315],[0.45,0.315]]
 },
 borsone:{
  name:'Borsone Adidas',
  model:'Adidas · Defender IV Small Duffel · Nero e bianco',
  type:'Borse',
  desc:'Borsone sportivo compatto in tessuto tecnico nero con logo Adidas bianco, portato a spalla.',
  src:SLV_SITE_ROOT+'assets/jogger-prodotti.webp?v=3',
  size:[1536,1024],
  crop:[4,516,504,504],
  xy:[[0.215,0.528],[0.215,0.528],[0.215,0.528]]
 },
 jogger:{
  name:'Jogger neri',
  model:'GAP · VintageSoft Terry Relaxed Joggers · Nero',
  type:'Pantaloni',
  desc:'Jogger neri a vestibilità rilassata in morbido tessuto French terry, con coulisse in vita e polsini elastici alla caviglia.',
  src:SLV_SITE_ROOT+'assets/jogger-prodotti.webp?v=3',
  size:[1536,1024],
  crop:[516,4,504,504],
  xy:[[0.42,0.62],[0.42,0.62],[0.42,0.62]]
 },
 calzini:{
  name:'Calzini a costine',
  model:'Calzini sportivi a costine · Bianco',
  type:'Calze',
  desc:'Calzini sportivi bianchi a costine in cotone, visibili tra il fondo dei jogger e le sneakers.',
  src:SLV_SITE_ROOT+'assets/jogger-prodotti.webp?v=3',
  size:[1536,1024],
  crop:[1028,516,504,504],
  xy:[[0.422,0.886],[0.422,0.886],[0.422,0.886]]
 },
 scarpe:{
  name:'Vans Old Skool',
  model:'Vans · Old Skool · Nero e bianco',
  type:'Calzature',
  desc:'Sneakers basse nere in tela e suede con banda laterale bianca, lacci bianchi e suola in gomma.',
  src:SLV_SITE_ROOT+'assets/jogger-prodotti.webp?v=3',
  size:[1536,1024],
  crop:[1028,4,504,504],
  xy:[[0.415,0.942],[0.415,0.942],[0.415,0.942]]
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
  xy:[[0.53,0.064],[0.53,0.064],[0.53,0.064]]
 },
 pinza:{
  name:'Pinza tartarugata',
  model:'Scünci · No-Slip Grip Claw Clip · Tartarugato',
  type:'Accessori',
  desc:'Pinza per capelli in acetato tartarugato ambrato e bruno, usata per raccogliere i capelli dietro la nuca.',
  src:SLV_SITE_ROOT+'assets/jogger-prodotti.webp?v=3',
  size:[1536,1024],
  crop:[516,516,504,504],
  referencePoint:true,
  xy:[[0.56,0.095],[0.56,0.095],[0.56,0.095]],
  pics:[
   {src:SLV_SITE_ROOT+'assets/jogger-prodotti.webp?v=3',size:[1536,1024],crop:[516,516,504,504],label:'Scünci · No-Slip Grip'},
   {src:SLV_SITE_ROOT+'assets/jogger-capelli-retro.webp?v=3',size:[883,883],crop:[0,0,883,883],label:'Pinza indossata'}
  ]
 },
 orecchini:{
  name:'Orecchini',
  model:'Piccoli cerchi huggie · Oro giallo massiccio 14 kt',
  type:'Gioielli',
  desc:'Un piccolo huggie al primo foro di ciascun lobo, con due punti luce dorati sopra. All’orecchio destro porta anche due cerchietti sottili all’helix.',
  src:SLV_SITE_ROOT+'assets/orecchini-huggie.webp',
  size:[1774,887],
  crop:[40,30,820,820],
  thumb:[340,455,380,380],
  xy:[[0.563,0.156],[0.563,0.156],[0.563,0.156]],
  pics:[
   {crop:[36,30,827,827],label:'Orecchio destro'},
   {crop:[905,30,827,827],label:'Orecchio sinistro'}
  ]
 },
 collana:{
  name:'Collana di Zayn',
  model:'Personalizzata · Oro giallo massiccio 14 kt',
  type:'Gioielli',
  desc:'Catena sottile con un pendente personalizzato che riproduce in arabo il nome di suo figlio Zayn: زين.',
  src:SLV_SITE_ROOT+'assets/collana-zayn.webp',
  size:[1254,1254],
  crop:[0,0,1254,1254],
  thumb:[285,550,680,680],
  xy:[[0.504,0.253],[0.504,0.253],[0.504,0.253]]
 },
 orologio:{
  name:'Orologio digitale',
  model:'Casio · F-91W-1',
  type:'Accessori',
  desc:'Orologio digitale nero con cinturino in resina, portato al polso sinistro.',
  src:SLV_SITE_ROOT+'assets/dettagli-capi.webp',
  size:[1254,1254],
  crop:[423,841,408,408],
  xy:[[0.692,0.518],[0.692,0.518],[0.692,0.518]]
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
  xy:[[0.682,0.531],[0.682,0.531],[0.682,0.531]]
 },
 anelli:{
  name:'ʿAqīq & Fayrūz',
  model:'Oro giallo e cabochon · عقيق · فيروز',
  type:'Anelli',
  desc:'La corniola rosso-bruna della nonna materna è all’anulare destro. Il turchese azzurro venato, comprato a Detroit, è al medio sinistro. Entrambe le pietre sono ovali e montate in oro giallo.',
  src:SLV_SITE_ROOT+'assets/gioielli-yaz.webp',
  size:[1254,1254],
  crop:[4,631,619,619],
  xy:[[0.678,0.58],[0.678,0.58],[0.678,0.58]]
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
  xy:[[0.575,0.885],[0.575,0.885],[0.575,0.885]]
 }
};
const safe=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const picture=(g,thumb=false)=>`<svg viewBox="${(thumb&&g.thumb?g.thumb:g.crop).join(' ')}" aria-hidden="true" preserveAspectRatio="xMidYMid ${thumb?'slice':'meet'}"><image href="${g.src??SLV_SITE_ROOT+'assets/dettagli-capi.webp'}" width="${g.size?.[0]??1254}" height="${g.size?.[1]??1254}"></image></svg>`;
const board=byId('board'),figure=byId('figure'),photo=byId('figure-photo'),leaders=byId('leaders'),dialog=byId('dialog');
const ns='http://www.w3.org/2000/svg';
const frame={main:{src:SLV_SITE_ROOT+'assets/jogger-figurino.webp?v=5',w:1800,h:1024,clip:600}};
const variants=[
 {sheet:'main',x:0,label:'Yaz con giacca biker in pelle nera, felpa grigia con zip, baby tee Fox e jogger neri'},
 {sheet:'main',x:600,label:'Yaz senza giacca biker, con felpa grigia aperta, baby tee Fox, borsone Adidas e jogger neri'},
 {sheet:'main',x:1200,label:'Yaz senza giacca né felpa, in baby tee Fox blu navy, borsone Adidas e jogger neri'}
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
  desc:'Capelli scuri semiraccolti in modo morbido dietro la nuca con una pinza tartarugata Scünci, lasciando ricadere lunghezze mosse e ciocche sciolte ai lati del viso, con gli occhiali ovali appoggiati sulla testa.',
  pics:[
   {src:SLV_SITE_ROOT+'assets/jogger-capelli-fronte.webp?v=2',size:[883,883],crop:[0,0,883,883],label:'Vista frontale'},
   {src:SLV_SITE_ROOT+'assets/jogger-capelli-retro.webp?v=3',size:[883,883],crop:[0,0,883,883],label:'Pinza vista da dietro'}
  ]
 },
 profumo:{
  name:'Profumo',
  desc:'Un tenue odore di cacao, cocco e vaniglia sulla pelle, con dolci note di miele tra i capelli e leggere tracce di sapone e disinfettante per le mani. È il profumo naturale dei prodotti, senza fragranze aggiunte.',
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
  desc:'Trucco ridotto al minimo: sopracciglia pettinate al naturale, un velo appena percettibile di marrone morbido lungo le ciglia superiori, lentiggini a vista e labbra rosa nude idratate.',
  pics:[
   {src:SLV_SITE_ROOT+'assets/jogger-occhio.webp?v=2',size:[883,883],crop:[0,0,883,883],label:'Macro dell’occhio'},
   {src:SLV_SITE_ROOT+'assets/labbra-nude-rosa.webp',size:[883,883],crop:[0,0,883,883],label:'Macro delle labbra'}
  ]
 },
 manicure:{
  name:'Manicure',
  desc:'Unghie corte, pulite e lasciate al naturale senza smalto, con le piccole cicatrici sulle nocche lasciate dagli anni di lavoro sui motori.',
  pics:[
   {src:SLV_SITE_ROOT+'assets/jogger-manicure.webp?v=3',size:[883,883],crop:[0,0,883,883],label:'Unghie al naturale'},
   {src:SLV_SITE_ROOT+'assets/jogger-unghie.webp?v=3',size:[883,883],crop:[0,0,883,883],label:'Macro delle unghie'}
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
