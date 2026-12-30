const SLV_SITE_ROOT = new URL('.', document.currentScript.src).pathname;
'use strict';
const byId=id=>document.getElementById(id);
const look={slug:'biker-e-cargo',title:'Biker e cargo',left:['felpa','giacca','top','bandana','cargo','anfibi','borsa','cintura'],right:['orecchini','collana','orologio','braccialetto','anelli','cavigliera','pistola','coltello']};
const garments={
cintura:{name:'Cintura nera',model:'A New Day · Leather Gold Buckle Belt',type:'Accessori',desc:'Cintura sottile in pelle nera con fibbia dorata arrotondata.',src:SLV_SITE_ROOT+'assets/cintura-a-new-day.webp',size:[1254,1254],crop:[0,0,1254,1254],thumb:[420,523,540,540],xy:[[.561,.459],[.545,.46],[.55,.458],[.531,.458]]},
pistola:{name:'Pistola',model:'Smith & Wesson M&P Full Size · Oxblood Custom',type:'Accessori',desc:'Polimero nero opaco e acciaio borgogna satinato, con sottili incisioni argentate ispirate al mārij. Gli spigoli portano piccoli segni d’usura. La fondina è nera.',src:SLV_SITE_ROOT+'assets/pistola-oxblood-grigio.webp',size:[1254,1254],crop:[0,0,1254,1254],xy:[[.606,.452],[.601,.455],[.602,.45],[.595,.452]],scene:true,pics:[{crop:[0,0,1254,1254],label:'Pistola · Oxblood Custom'},{src:SLV_SITE_ROOT+'assets/fondina-yaz-fianco.png',size:[424,428],crop:[0,2,424,424],label:'Dettaglio della fondina'}]},
coltello:{name:'Coltello',model:'Kershaw Rainbow Leek · 1660VIB',type:'Accessori',desc:'Profilo sottile e finitura all’ossido di titanio, con riflessi dal viola al verde petrolio e piccoli graffi.',src:SLV_SITE_ROOT+'assets/coltello-rainbow-grigio.webp',size:[1254,1254],crop:[250,225,735,735],xy:[[.668,.636],[.66,.636],[.663,.636],[.653,.624]],scene:true,pics:[{crop:[0,0,1254,1254],label:'Coltello intero'},{src:SLV_SITE_ROOT+'assets/clip-tasca-sinistra.webp',crop:[0,0,1254,1254],label:'Clip visibile sulla tasca sinistra dei cargo'}]},
braccialetto:{name:"Kharze zar'a",model:'Oro giallo e vetro blu cobalto · خرزة زرقا',type:'Braccialetto',desc:'Braccialetto a maglia forzatina con una perlina a occhio in vetro blu cobalto. Yaz lo porta al polso sinistro come amuleto contro il malocchio.',src:SLV_SITE_ROOT+'assets/gioielli-yaz.webp',crop:[4,4,619,619],thumb:[208,298,220,220],xy:[[.704,.516],[.699,.517],[.700,.518],[.692,.510]]},
cavigliera:{name:'Khamsa',model:'Oro giallo · خمسة',type:'Cavigliera',desc:'Catena sottile con un pendente a forma di mano aperta, senza pietre. Gliel’ha regalata sua madre; Yaz la porta alla caviglia sinistra.',src:SLV_SITE_ROOT+'assets/gioielli-yaz.webp',crop:[631,4,619,619],thumb:[805,345,250,250],xy:[[.585,.899],[.579,.894],[.585,.897],[.587,.895]]},
anelli:{name:'ʿAqīq & Fayrūz',model:'Oro giallo e cabochon · عقيق · فيروز',type:'Anelli',desc:'La corniola rosso-bruna della nonna materna è all’anulare destro. Il turchese azzurro venato, comprato a Detroit, è al medio sinistro. Entrambe le pietre sono ovali e montate in oro giallo.',src:SLV_SITE_ROOT+'assets/gioielli-yaz.webp',crop:[4,631,619,619],xy:[[.300,.567],[.306,.573],[.293,.578],[.285,.571]]},
orecchini:{name:'Orecchini',model:'Piccoli cerchi huggie · Oro giallo massiccio 14 kt',type:'Gioielli',desc:'Un piccolo huggie al primo foro di ciascun lobo, con due punti luce dorati sopra. All’orecchio destro porta anche due cerchietti sottili all’helix.',src:SLV_SITE_ROOT+'assets/orecchini-huggie.webp',size:[1774,887],crop:[40,30,820,820],thumb:[340,455,380,380],xy:[[.595,.117],[.602,.119],[.598,.120],[.601,.118]],pics:[{crop:[36,30,827,827],label:'Orecchio destro'},{crop:[905,30,827,827],label:'Orecchio sinistro'}]},
giacca:{name:'Giacca biker',model:'AZALEA WANG · Silvina Moto Jacket',type:'Capispalla',desc:'Giubbotto biker nero cropped in similpelle, con zip asimmetrica e borchie argentate.',crop:[5,5,408,408],xy:[[.388,.296],null]},
felpa:{name:'Felpa grigia',model:'GAP · VintageSoft Wedge Zip Hoodie',type:'Felpe',desc:'Felpa grigio mélange con cappuccio e cerniera, portata aperta.',crop:[423,5,408,408],xy:[[.642,.226],[.635,.30]]},
top:{name:'Maglia nera',model:'GAP · Modern Rib Cropped Boatneck T-Shirt',type:'Top',desc:'Maglia cropped nera a costine, a manica lunga e con scollo a barchetta.',crop:[841,5,408,408],xy:[[.554,.332],[.552,.332]]},
cargo:{name:'Cargo verde oliva',model:'American Eagle · Low-Rise Baggy Straight Cargo',type:'Pantaloni',desc:'Pantaloni cargo a vita bassa e gamba larga e dritta, in verde oliva.',crop:[5,423,408,408],xy:[[.638,.657],[.630,.657]]},
anfibi:{name:'Anfibi neri',model:'Dr. Martens · 1460 Wintergrip',type:'Calzature',desc:'Anfibi neri stringati con suola invernale.',crop:[423,423,408,408],xy:[[.330,.942],[.325,.942]]},
bandana:{name:'Bandana paisley',model:'Cotone · Rosso e bianco',type:'Accessori',desc:'Bandana rossa in cotone con motivi paisley bianchi. Qui è annodata al collo.',crop:[841,423,408,408],xy:[[.529,.209],[.527,.209]]},
borsa:{name:'Borsa a mezzaluna',model:'BAGGU · Small Nylon Crescent Bag',type:'Borse',desc:'Borsa a mezzaluna in nylon riciclato nero, portata a tracolla.',crop:[5,841,408,408],xy:[[.367,.469],[.370,.469]]},
orologio:{name:'Orologio digitale',model:'Casio · F-91W-1',type:'Accessori',desc:'Orologio digitale nero con cinturino in resina.',crop:[423,841,408,408],xy:[[.707,.512],[.702,.512]]},
collana:{name:'Collana di Zayn',model:'Personalizzata · Oro giallo massiccio 14 kt',type:'Gioielli',desc:'Catena sottile con un pendente personalizzato che riproduce in arabo il nome di suo figlio Zayn: زين.',src:SLV_SITE_ROOT+'assets/collana-zayn.webp',crop:[0,0,1254,1254],thumb:[285,550,680,680],xy:[[.547,.247],[.541,.247]]},
};
const safe=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const picture=(g,thumb=false)=>`<svg viewBox="${(thumb&&g.thumb?g.thumb:g.crop).join(' ')}" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><image href="${g.src??SLV_SITE_ROOT+'assets/dettagli-capi.webp'}" width="${g.size?.[0]??1254}" height="${g.size?.[1]??1254}"></image></svg>`;
const board=byId('board'),figure=byId('figure'),photo=byId('figure-photo'),leaders=byId('leaders'),dialog=byId('dialog');
const ns='http://www.w3.org/2000/svg';
// Original photographs remain the base in every view. Only these narrow belt regions can show the retouch.
const beltPatch=byId('figure-belt'),beltMask=byId('figure-belt-mask');
const beltRegions=[
 'M409 453 Q452 465 503 442 L516 473 Q470 488 404 479 Z',
 'M1081 452 Q1131 465 1194 443 L1210 474 Q1142 491 1072 480 Z',
 'M358 442 Q439 466 514 437 L523 468 Q455 491 352 476 Z',
 'M1101 453 Q1150 464 1188 443 L1204 470 Q1152 489 1094 480 Z'
];
// Each pose occupies one half of the same photograph; coordinates refer to that half.
const frame={
 original:{src:SLV_SITE_ROOT+'assets/figurino.webp',w:1536,h:1024,clip:700},
 nuovo:{src:SLV_SITE_ROOT+'assets/figurino-varianti.webp?v=proporzioni',w:1536,h:1024,clip:700}
};
const variants=[
 {sheet:'original',x:60,label:'Yaz con giacca biker e felpa, bandana al collo'},
 {sheet:'original',x:758,label:'Yaz senza giacca, con felpa grigia e bandana al collo'},
 {sheet:'nuovo',x:60,label:'Yaz senza giacca né felpa, con bandana al collo'},
 {sheet:'nuovo',x:770,label:'Yaz con giacca e felpa, bandana alzata sul viso'}
];
const anchors={
 giacca:[null,[.36,.286]],felpa:[null,[.59,.20]],top:[[.54,.34],[.53,.355]],cargo:[[.63,.66],[.62,.64]],
 anfibi:[[.33,.94],[.28,.945]],bandana:[[.53,.21],[.49,.152]],borsa:[[.37,.47],[.34,.457]],
 orologio:[[.70,.51],[.695,.503]],collana:[[.54,.25],[.52,.25]]
};
Object.entries(anchors).forEach(([id,xy])=>garments[id].xy.push(...xy));
let variant=0,active=null,lastControl=null;
function selectVariant(i){
 variant=i;
 const v=variants[i],f=frame[v.sheet];
 photo.setAttribute('href',f.src);photo.setAttribute('width',f.w);photo.setAttribute('height',f.h);
 beltMask.setAttribute('d',beltRegions[i]);
 beltPatch.setAttribute('href',v.sheet==='original'?SLV_SITE_ROOT+'assets/figurino-cintura.webp':SLV_SITE_ROOT+'assets/figurino-varianti-cintura.webp');
 beltPatch.setAttribute('width',f.w);beltPatch.setAttribute('height',f.h);
 figure.setAttribute('viewBox',`${v.x} 0 ${f.clip} ${f.h}`);
 figure.setAttribute('aria-label',v.label);
 document.querySelectorAll('[data-variant]').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.variant)===i)));
 ['left','right'].forEach(side=>{const rail=byId(side);rail.replaceChildren();for(const id of look[side]){
  const g=garments[id];if(!g.anchorless&&!g.xy[i])continue;
  const btn=document.createElement('button');btn.className='pin';btn.dataset.item=id;btn.type='button';
  btn.innerHTML=`<span class="thumb">${picture(g,true)}</span><span class="label">${safe(g.name)}</span>`;
  btn.addEventListener('pointerenter',()=>highlight(id));btn.addEventListener('pointerleave',()=>highlight(document.activeElement===btn?id:null));
  btn.addEventListener('focus',()=>highlight(id));btn.addEventListener('blur',()=>highlight(null));rail.append(btn);
 }});
 drawLeaders();
}
function highlight(id){active=id;leaders.querySelectorAll('[data-for]').forEach(x=>x.classList.toggle('on',x.dataset.for===id))}
function drawLeaders(){
 const b=board.getBoundingClientRect(),f=figure.getBoundingClientRect(),w=b.width-2,h=b.height-2;
 leaders.setAttribute('viewBox',`0 0 ${w} ${h}`);leaders.replaceChildren();
 const {clip,h:height}=frame[variants[variant].sheet];
 const scale=Math.min(f.width/clip,f.height/height),fw=clip*scale,fh=height*scale;
 const left=f.left-b.left-1+(f.width-fw)/2,top=f.top-b.top-1+(f.height-fh)/2;
 for(const btn of board.querySelectorAll('.pin')){
  const id=btn.dataset.item,g=garments[id],anchor=g.xy?.[variant];if(!anchor)continue;
  const r=btn.querySelector('.thumb').getBoundingClientRect();
  const x=left+fw*anchor[0],y=top+fh*anchor[1];
  const cx=r.left-b.left-1+r.width/2,cy=r.top-b.top-1+r.height/2;
  const dx=x-cx,dy=y-cy, len=Math.hypot(dx,dy)||1;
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
 byId('detail').innerHTML=g.pics?`<div class="styling-sheet"><h2 id="detail-title">${safe(g.name)}</h2><p class="model">${safe(g.model)}</p><p class="desc">${safe(g.desc)}</p><div class="styling-pics${g.scene?' scene-photos'+(id==='pistola'?' scene-square':''):''}">${lookPhotos(g)}</div></div>`:`<div class="sheet"><div class="product" role="img" aria-label="Dettaglio: ${safe(g.name)}">${picture(g)}</div><div><h2 id="detail-title">${safe(g.name)}</h2><p class="model">${safe(g.model)}</p><p class="desc">${safe(g.desc)}</p></div></div>`;
 if(!dialog.open)dialog.showModal();dialog.querySelector('.close').focus();
}
const styling={
 galaxy:{
  name:'Samsung Galaxy S23', model:'Lavender · 256 GB',
  desc:'Galaxy color lavanda in una Spigen Ultra Hybrid Crystal Clear, un po’ ingiallita ai bordi. Sotto la custodia Yaz tiene adesivi da auto e una foto di Sunny; sul telefono conserva anche manuali e foto delle riparazioni.',
  link:{label:'Foto della famiglia sulla schermata di blocco',url:'https://i.imgur.com/9CJtiaR.png'},
  src:SLV_SITE_ROOT+'assets/oggetti-yaz.webp',pics:[{crop:[4,4,619,619],label:'Dorso del telefono e custodia'}]
 },
 zippo:{
  name:'Zippo', model:'Classic Black Ice 150',
  desc:'Accendino in metallo cromato nero, con spigoli consumati. Le fiamme argentate e rosso Oxblood seguono la geometria del mārij e continuano dalla cassa al coperchio.',
  src:SLV_SITE_ROOT+'assets/oggetti-yaz.webp',pics:[{crop:[631,4,619,619],label:'Incisione sul fronte'}]
 },
 leatherman:{
  name:'Leatherman Charge+', model:'Red G10 · Edizione speciale',
  desc:'Multiutensile a 19 funzioni in acciaio e G10 rosso, con fodero in nylon e inserti. Yaz lo usa per piccoli lavori meccanici; sulle impugnature sono rimaste tracce di grasso.',
  src:SLV_SITE_ROOT+'assets/oggetti-yaz.webp',pics:[{crop:[4,631,619,619],label:'Multiutensile, fodero e inserti'}]
 },
 acconciatura:{
  name:'Acconciatura',
  desc:'Capelli scuri raccolti in alto, con uno chignon morbido e un po’ spettinato. La riga è appena accennata e due ciocche mosse scendono ai lati del viso.',
  pics:[{crop:[4,4,619,619],label:'Vista frontale'},{crop:[631,4,619,619],label:'Vista di profilo'}]
 },
 profumo:{
  name:'Profumo',
  desc:'Sulla pelle resta una scia calda e cremosa di cacao, cocco e vaniglia. Tra i capelli si sente una nota più dolce di miele. È il profumo dei due prodotti, non di una fragranza aggiunta.',
  cutouts:true, src:SLV_SITE_ROOT+'assets/flaconi-scontornati.webp', size:[1536,1024],
  pics:[{crop:[172,18,530,994],label:'Suave · Cocoa Butter + Shea'},{crop:[817,18,530,994],label:'Garnier · Whole Blends Honey Treasures'}]
 },
 trucco:{
  name:'Trucco',
  desc:'Ombretto bronzo sfumato, più scuro all’angolo esterno, e una linea sottile lungo le ciglia superiori. Sopracciglia definite e labbra rosa spento.',
  pics:[{src:SLV_SITE_ROOT+'assets/trucco-occhio.webp',crop:[0,0,1254,1254],label:'Macro dell’occhio'},{src:SLV_SITE_ROOT+'assets/labbra-nude-rosa.webp',size:[883,883],crop:[0,0,883,883],label:'Macro delle labbra'}]
 },
 manicure:{
  name:'Manicure',
  desc:'Unghie corte, appena squadrate agli angoli, con smalto grigio canna di fucile e un riflesso metallizzato discreto.',
  pics:[{src:SLV_SITE_ROOT+'assets/manicure.webp',crop:[0,0,1254,1254],label:'Manicure grigio canna di fucile'},{src:SLV_SITE_ROOT+'assets/manicure-macro.webp',crop:[0,0,1254,1254],label:'Macro dello smalto'}]
 }
};
function lookPhotos(d){
 return d.pics.map((p,i)=>{
  const [x,y,w,h]=p.crop, clip='look-photo-clip-'+i, [iw,ih]=p.size??d.size??[1254,1254];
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
