const SLV_SITE_ROOT = new URL('.', document.currentScript.src).pathname;
'use strict';
const byId=id=>document.getElementById(id);
const look={slug:'carhartt-e-denim',title:'Carhartt e denim',left:['cappellino','carhartt','bordeaux','termica','denim','anfibi','bandana','cintura'],right:['occhiali','orecchini','collana','orologio','braccialetto','anelli','cavigliera','pistola','coltello']};
const garments={
carhartt:{name:'Giacca Carhartt',model:'Carhartt · Iconic Sierra Sherpa-Lined Jacket · Carhartt Brown',type:'Capispalla',desc:'Giacca da lavoro marrone in tela, con imbottitura e fodera sherpa color crema.',src:SLV_SITE_ROOT+'assets/carhartt-capi.webp',crop:[5,5,408,408],xy:[[.357,.300],[.36,.3],null]},
bordeaux:{name:'Felpa bordeaux',model:'GAP · VintageSoft Relaxed Hoodie · Purple Burgundy',type:'Felpe',desc:'Felpa bordeaux a vestibilità rilassata, con cappuccio e tasca a marsupio.',src:SLV_SITE_ROOT+'assets/carhartt-capi.webp',crop:[423,5,408,408],xy:[[.51,.335],[.51,.336],[.51,.35]]},
termica:{name:'Maglia termica',model:'Uniqlo · HEATTECH Cotton Extra Warm Crew Neck · Nero',type:'Strato base',desc:'Maglia termica nera a maniche lunghe e girocollo, sotto la felpa.',src:SLV_SITE_ROOT+'assets/carhartt-capi.webp',crop:[841,5,408,408],anchorless:true},
denim:{name:'Jeans neri',model:'Levi’s · Low Loose · Tech Storm Black',type:'Pantaloni',desc:'Jeans a vita bassa e gamba larga e dritta, in denim nero slavato.',src:SLV_SITE_ROOT+'assets/carhartt-capi.webp',crop:[5,423,408,408],xy:[[.58,.65],[.575,.65],[.58,.65]]},
cappellino:{name:'Cappellino Carhartt',model:'Carhartt · Canvas Cap · Nero',type:'Accessori',desc:'Cappellino nero in tela, con visiera curva e patch Carhartt.',src:SLV_SITE_ROOT+'assets/carhartt-capi.webp',crop:[841,423,408,408],xy:[[.5,.053],[.5,.053],[.5,.053]]},
occhiali:{name:'Occhiali ovali',model:'A New Day · Women’s Oval Sunglasses · Nero',type:'Accessori',desc:'Occhiali da sole ovali neri, con montatura lucida e lenti scure. In questo look compaiono solo insieme alla bandana.',src:SLV_SITE_ROOT+'assets/carhartt-capi.webp',crop:[5,841,408,408],thumb:[49,915,327,327],xy:[[.5,.093],null,null]},

cintura:{name:'Cintura nera',model:'A New Day · Leather Gold Buckle Belt',type:'Accessori',desc:'Cintura sottile in pelle nera con fibbia dorata arrotondata.',src:SLV_SITE_ROOT+'assets/cintura-a-new-day.webp',size:[1254,1254],crop:[0,0,1254,1254],thumb:[420,523,540,540],xy:[[.561,.459],[.545,.46],[.55,.458],[.531,.458]]},
pistola:{name:'Pistola',model:'Smith & Wesson M&P Full Size · Oxblood Custom',type:'Accessori',desc:'Polimero nero opaco e acciaio borgogna satinato, con sottili incisioni argentate ispirate al mārij. Gli spigoli portano piccoli segni d’usura. La fondina è nera.',src:SLV_SITE_ROOT+'assets/pistola-oxblood-grigio.webp',size:[1254,1254],crop:[0,0,1254,1254],xy:[[.606,.452],[.601,.455],[.602,.45],[.595,.452]],scene:true,pics:[{crop:[0,0,1254,1254],label:'Pistola · Oxblood Custom'},{src:SLV_SITE_ROOT+'assets/carhartt-fondina.png',size:[1254,1254],crop:[0,0,1254,1254],label:'Dettaglio della fondina'}]},
coltello:{name:'Coltello',model:'Kershaw Rainbow Leek · 1660VIB',type:'Accessori',desc:'Profilo sottile e finitura all’ossido di titanio, con riflessi dal viola al verde petrolio e piccoli graffi.',src:SLV_SITE_ROOT+'assets/coltello-rainbow-grigio.webp',size:[1254,1254],crop:[250,225,735,735],xy:[[.668,.636],[.66,.636],[.663,.636],[.653,.624]],scene:true,pics:[{crop:[0,0,1254,1254],label:'Coltello intero'},{src:SLV_SITE_ROOT+'assets/carhartt-clip.png',crop:[0,0,1254,1254],label:'Dettaglio della clip'}]},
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
orologio:{name:'Orologio digitale',model:'Casio · F-91W-1',type:'Accessori',desc:'Orologio digitale nero con cinturino in resina.',crop:[423,841,408,408],xy:[[.707,.512],[.702,.512]]},
collana:{name:'Collana di Zayn',model:'Personalizzata · Oro giallo massiccio 14 kt',type:'Gioielli',desc:'Catena sottile con un pendente personalizzato che riproduce in arabo il nome di suo figlio Zayn: زين.',src:SLV_SITE_ROOT+'assets/collana-zayn.webp',crop:[0,0,1254,1254],thumb:[285,550,680,680],xy:[[.547,.247],[.541,.247]]},
};
const safe=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const picture=(g,thumb=false)=>`<svg viewBox="${(thumb&&g.thumb?g.thumb:g.crop).join(' ')}" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><image href="${g.src??SLV_SITE_ROOT+'assets/dettagli-capi.webp'}" width="${g.size?.[0]??1254}" height="${g.size?.[1]??1254}"></image></svg>`;
const board=byId('board'),figure=byId('figure'),photo=byId('figure-photo'),leaders=byId('leaders'),dialog=byId('dialog');
const ns='http://www.w3.org/2000/svg';
const frame={main:{src:SLV_SITE_ROOT+'assets/carhartt-figurino.webp',w:1774,h:887,clip:552}};
const variants=[
 {sheet:'main',x:94,label:'Yaz con giacca Carhartt, occhiali e bandana alzata'},
 {sheet:'main',x:612,label:'Yaz con giacca Carhartt, senza occhiali né bandana'},
 {sheet:'main',x:1127,label:'Yaz senza giacca, in felpa bordeaux, senza occhiali né bandana'}
];
Object.assign(garments.bandana,{desc:'Bandana rossa in cotone con motivi paisley bianchi. In questa variante è alzata sul viso e abbinata agli occhiali ovali.',xy:[[.5,.152],null,null]});
Object.assign(garments.anfibi,{xy:[[.62,.955],[.618,.955],[.621,.955]]});
Object.assign(garments.orecchini,{xy:[[.562,.137],[.562,.137],[.562,.137]]});
Object.assign(garments.collana,{xy:[null,[.5,.206],[.5,.205]],anchorless:true});
Object.assign(garments.cintura,{xy:[[.495,.489],[.501,.488],[.501,.501]]});
// Pistola e coltello mantengono gli ancoraggi del figurino per disegnare le linee.
garments.pistola.pics[1].label='Dettaglio della fondina';
Object.assign(garments.orologio,{xy:[[.718,.535],[.718,.535],[.716,.535]]});
Object.assign(garments.braccialetto,{xy:[[.735,.553],[.735,.553],[.733,.553]]});
Object.assign(garments.anelli,{xy:[[.282,.562],[.284,.562],[.283,.562]]});
// Khamsa mantiene gli ancoraggi della caviglia per disegnare la linea.
let variant=1,active=null,lastControl=null;
function selectVariant(i){
 variant=i;
 const v=variants[i],f=frame[v.sheet];
 photo.setAttribute('href',f.src);photo.setAttribute('width',f.w);photo.setAttribute('height',f.h);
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
  desc:'Capelli scuri legati in una coda bassa, con qualche ciocca sciolta ai lati del viso. La stessa acconciatura, con e senza il cappellino Carhartt.',
  src:SLV_SITE_ROOT+'assets/carhartt-acconciatura-yaz.webp',size:[1774,887],
  pics:[{crop:[0,0,887,887],label:'Con cappello'},{crop:[887,0,887,887],label:'Senza cappello'}]
 },
 profumo:{
  name:'Profumo',
  desc:'Sulla pelle resta una scia calda e cremosa di cacao, cocco e vaniglia. Tra i capelli si sente una nota più dolce di miele. È il profumo dei due prodotti, non di una fragranza aggiunta.',
  cutouts:true, src:SLV_SITE_ROOT+'assets/flaconi-scontornati.webp', size:[1536,1024],
  pics:[{crop:[172,18,530,994],label:'Suave · Cocoa Butter + Shea'},{crop:[817,18,530,994],label:'Garnier · Whole Blends Honey Treasures'}]
 },
 trucco:{
  name:'Trucco',
  desc:'Ombretto tortora caldo sfumato, con un riflesso beige satinato sulla palpebra. Una linea marrone sottile definisce le ciglia; sulle guance un velo rosato e sulle labbra un rosa nude.',
  src:SLV_SITE_ROOT+'assets/carhartt-trucco-yaz.webp',size:[1774,887],
  pics:[{crop:[887,0,887,887],label:'Macro dell’occhio'},{src:SLV_SITE_ROOT+'assets/labbra-nude-rosa.webp',size:[883,883],crop:[0,0,883,883],label:'Macro delle labbra'}]
 },
 manicure:{
  name:'Manicure',
  desc:'Unghie corte, appena squadrate, con smalto nero lucido. I riflessi verde petrolio emergono solo quando prendono la luce.',
  src:SLV_SITE_ROOT+'assets/carhartt-manicure.webp',size:[1774,887],
  pics:[{crop:[0,0,887,887],label:'Manicure'},{crop:[887,0,887,887],label:'Macro dello smalto'}]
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
selectVariant(1);
