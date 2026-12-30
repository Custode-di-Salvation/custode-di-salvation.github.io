const SLV_SITE_ROOT = new URL('.', document.currentScript.src).pathname;
'use strict';
const byId=id=>document.getElementById(id);
const look={
 slug:'palestra',
 title:'Palestra',
 left:['giacca','tshirt','top','leggings','calzini','scarpe','guantoni'],
 right:['borsone','borraccia','orecchini','collana','orologio','braccialetto','anelli','cavigliera']
};
const garments={
 giacca:{
  name:'Giacca Firebird',
  model:'Adidas · Firebird Classic Track Top · Nero e bianco',
  type:'Capispalla',
  desc:'Giacca sportiva nera in tricot con collo alto, zip frontale aperta, logo Trifoglio bianco sul petto e tre strisce bianche lungo le maniche.',
  src:SLV_SITE_ROOT+'assets/firebird-prodotti.webp?v=1',
  size:[1254,1254],
  crop:[4,4,619,619],
  xy:[[0.34,0.31],null,null,null]
 },
 tshirt:{
  name:'T-shirt Ford',
  model:'Ford × PacSun · American Muscle Oversized T-Shirt · Avorio',
  type:'Top',
  desc:'Maglietta oversize avorio in cotone slavato con grafica automobilistica vintage Ford blu e scritta rossa American Muscle.',
  src:SLV_SITE_ROOT+'assets/tuta-prodotti.webp?v=1',
  size:[1536,768],
  crop:[4,4,760,760],
  xy:[[0.465,0.315],[0.45,0.315],null,null]
 },
 top:{
  name:'Top sportivo',
  model:'Venum · Essential X Women’s Sports Bra · Nero',
  type:'Top',
  desc:'Top sportivo nero a sostegno medio con spalline incrociate regolabili sulla schiena, logo Venum bianco sul petto e fascia elastica logata.',
  src:SLV_SITE_ROOT+'assets/palestra-prodotti.webp?v=1',
  size:[1536,1024],
  crop:[4,4,504,504],
  xy:[null,null,[0.48,0.29],[0.48,0.29]]
 },
 leggings:{
  name:'Leggings 7/8',
  model:'Nike · Pro Sculpt 7/8 Leggings · Nero',
  type:'Pantaloni',
  desc:'Leggings tecnici neri a vita alta in tessuto compressivo opaco con piccolo Swoosh bianco sulla coscia sinistra.',
  src:SLV_SITE_ROOT+'assets/palestra-prodotti.webp?v=1',
  size:[1536,1024],
  crop:[516,4,504,504],
  xy:[[0.43,0.63],[0.43,0.63],[0.43,0.63],[0.43,0.63]]
 },
 calzini:{
  name:'Calzini a costine',
  model:'Calzini sportivi a costine · Bianco',
  type:'Calze',
  desc:'Calzini sportivi bianchi a costine in cotone, tirati su sopra l’orlo dei leggings 7/8.',
  src:SLV_SITE_ROOT+'assets/jogger-prodotti.webp?v=3',
  size:[1536,1024],
  crop:[1028,516,504,504],
  xy:[[0.425,0.855],[0.425,0.855],[0.425,0.855],[0.425,0.855]]
 },
 scarpe:{
  name:'Reebok Nano X4',
  model:'Reebok · Nano X4 · Nero e bianco',
  type:'Calzature',
  desc:'Scarpe da allenamento nere in mesh traspirante con dettagli bianchi e suola stabile per pesi e boxe.',
  src:SLV_SITE_ROOT+'assets/palestra-prodotti.webp?v=1',
  size:[1536,1024],
  crop:[1028,4,504,504],
  xy:[[0.405,0.942],[0.405,0.942],[0.405,0.942],[0.405,0.942]]
 },
 guantoni:{
  name:'Guantoni Venum',
  model:'Venum · Challenger / Elite Boxing Gloves · Nero e bianco',
  type:'Attrezzatura',
  desc:'Guantoni da boxe neri opachi con chiusura a velcro sul polso e logo Venum bianco sul dorso.',
  src:SLV_SITE_ROOT+'assets/palestra-prodotti.webp?v=1',
  size:[1536,1024],
  crop:[516,516,504,504],
  xy:[null,null,null,[0.33,0.52]]
 },
 borsone:{
  name:'Borsone Adidas',
  model:'Adidas · Defender IV Small Duffel · Nero e bianco',
  type:'Borse',
  desc:'Borsone sportivo compatto in tessuto tecnico nero con logo Adidas bianco, portato a spalla.',
  src:SLV_SITE_ROOT+'assets/jogger-prodotti.webp?v=3',
  size:[1536,1024],
  crop:[4,516,504,504],
  xy:[[0.23,0.52],[0.23,0.52],[0.23,0.52],null]
 },
 borraccia:{
  name:'Borraccia termica',
  model:'Acciaio inossidabile · Nero opaco',
  type:'Accessori',
  desc:'Borraccia sportiva riutilizzabile in acciaio inossidabile nero opaco con tappo a vite.',
  src:SLV_SITE_ROOT+'assets/palestra-prodotti.webp?v=1',
  size:[1536,1024],
  crop:[4,516,504,504],
  anchorless:true,
  xy:[null,null,null,null]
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
  xy:[[0.562,0.148],[0.562,0.148],[0.562,0.148],[0.562,0.148]],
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
  xy:[[0.504,0.228],[0.504,0.228],[0.504,0.228],[0.504,0.228]]
 },
 orologio:{
  name:'Orologio digitale',
  model:'Casio · F-91W-1',
  type:'Accessori',
  desc:'Orologio digitale nero con cinturino in resina, portato al polso sinistro.',
  src:SLV_SITE_ROOT+'assets/dettagli-capi.webp',
  size:[1254,1254],
  crop:[423,841,408,408],
  xy:[[0.688,0.51],[0.688,0.51],[0.688,0.51],null]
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
  xy:[[0.682,0.526],[0.682,0.526],[0.682,0.526],null]
 },
 anelli:{
  name:'ʿAqīq & Fayrūz',
  model:'Oro giallo e cabochon · عقيق · فيروز',
  type:'Anelli',
  desc:'La corniola rosso-bruna della nonna materna è all’anulare destro. Il turchese azzurro venato, comprato a Detroit, è al medio sinistro. Entrambe le pietre sono ovali e montate in oro giallo.',
  src:SLV_SITE_ROOT+'assets/gioielli-yaz.webp',
  size:[1254,1254],
  crop:[4,631,619,619],
  xy:[[0.678,0.575],[0.678,0.575],[0.678,0.575],null]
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
  xy:[[0.568,0.885],[0.568,0.885],[0.568,0.885],[0.568,0.885]]
 }
};
const safe=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const picture=(g,thumb=false)=>`<svg viewBox="${(thumb&&g.thumb?g.thumb:g.crop).join(' ')}" aria-hidden="true" preserveAspectRatio="xMidYMid ${thumb?'slice':'meet'}"><image href="${g.src??SLV_SITE_ROOT+'assets/dettagli-capi.webp'}" width="${g.size?.[0]??1254}" height="${g.size?.[1]??1254}"></image></svg>`;
const board=byId('board'),figure=byId('figure'),photo=byId('figure-photo'),leaders=byId('leaders'),dialog=byId('dialog');
const ns='http://www.w3.org/2000/svg';
const frame={main:{src:SLV_SITE_ROOT+'assets/palestra-figurino.webp?v=1',w:2400,h:1024,clip:600}};
const variants=[
 {sheet:'main',x:0,label:'Yaz con giacca Adidas Firebird nera aperta, t-shirt Ford American Muscle, leggings Nike Pro Sculpt, calzini bianchi e Reebok Nano X4'},
 {sheet:'main',x:600,label:'Yaz senza giacca, con t-shirt oversize Ford American Muscle, leggings Nike Pro Sculpt, borsone Adidas e Reebok Nano X4'},
 {sheet:'main',x:1200,label:'Yaz in top sportivo Venum Essential X nero, leggings Nike Pro Sculpt, borsone Adidas e Reebok Nano X4'},
 {sheet:'main',x:1800,label:'Yaz in top sportivo Venum Essential X nero e leggings Nike Pro Sculpt, con i guantoni da boxe Venum neri e bianchi'}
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
  desc:'Due trecce olandesi (boxer braids) ben strette dalla radice per tenere i capelli fermi durante l’allenamento e i guantoni.',
  pics:[
   {src:SLV_SITE_ROOT+'assets/palestra-capelli-fronte.webp?v=1',size:[883,883],crop:[0,0,883,883],label:'Vista frontale'},
   {src:SLV_SITE_ROOT+'assets/palestra-capelli-retro.webp?v=1',size:[883,883],crop:[0,0,883,883],label:'Boxer braids da dietro'}
  ]
 },
 profumo:{
  name:'Profumo',
  desc:'Tenui note di cacao, cocco e vaniglia sulla pelle calda, accompagnate dalla dolcezza del miele tra i capelli. Nessuna fragranza aggiunta.',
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
  desc:'Viso al naturale da allenamento: pelle pulita con lentiggini a vista, sopracciglia pettinate e un velo trasparente idratante sulle labbra.',
  pics:[
   {src:SLV_SITE_ROOT+'assets/jogger-occhio.webp?v=2',size:[883,883],crop:[0,0,883,883],label:'Macro dell’occhio'},
   {src:SLV_SITE_ROOT+'assets/labbra-nude-rosa.webp',size:[883,883],crop:[0,0,883,883],label:'Macro delle labbra'}
  ]
 },
 manicure:{
  name:'Manicure',
  desc:'Unghie corte con smalto nero lucido, abbinate alle piccole cicatrici sulle nocche lasciate dal lavoro sui motori e dagli allenamenti al sacco.',
  pics:[
   {src:SLV_SITE_ROOT+'assets/palestra-manicure.webp?v=1',size:[883,883],crop:[0,0,883,883],label:'Smalto nero lucido'},
   {src:SLV_SITE_ROOT+'assets/flare-unghie.webp?v=1',size:[883,883],crop:[0,0,883,883],label:'Macro delle unghie'}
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
