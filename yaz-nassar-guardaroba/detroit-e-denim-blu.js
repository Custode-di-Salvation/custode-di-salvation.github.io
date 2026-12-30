const SLV_SITE_ROOT = new URL('.', document.currentScript.src).pathname;
'use strict';
const byId=id=>document.getElementById(id);
const look={"slug": "detroit-e-denim-blu", "title": "Sierra e denim blu", "left": ["giacca", "top", "borsa", "cintura", "jeans", "scarpe"], "right": [ "orecchini", "collane", "anelli", "pietre", "orologio", "kharze", "khamsa", "pistola", "coltello"]};
const garments={
pistola:{name:'Pistola',model:'Oxblood Custom',type:'Accessori',desc:'Finitura borgogna satinata e incisioni argentate ispirate al mārij.',src:SLV_SITE_ROOT+'assets/pistola-oxblood-grigio.webp',size:[1254,1254],crop:[0,0,1254,1254],xy:[[0.615,0.465],[0.615,0.465]],scene:true,pics:[{crop:[0,0,1254,1254],label:'Pistola intera'},{src:SLV_SITE_ROOT+'assets/detroit-fondina.png',size:[1254,1254],crop:[0,0,1254,1254],label:'Dettaglio della fondina'}]},
coltello:{name:'Coltello',model:'Rainbow Leek',type:'Accessori',desc:'Finitura iridescente con riflessi viola, blu e verde petrolio.',src:SLV_SITE_ROOT+'assets/coltello-rainbow-grigio.webp',size:[1254,1254],crop:[250,225,735,735],xy:[[0.665,0.610],[0.665,0.610]],scene:true,pics:[{crop:[0,0,1254,1254],label:'Coltello intero'},{src:SLV_SITE_ROOT+'assets/carhartt-clip.png',size:[1254,1254],crop:[0,0,1254,1254],label:'Dettaglio della clip'}]},
orologio:{name:'Orologio digitale',model:'Casio · F-91W-1',type:'Accessori',desc:'Orologio digitale nero con cinturino in resina.',crop:[423,841,408,408],xy:[[0.7065,0.5333],[0.7205,0.5000]]},
kharze:{name:"Kharze zar'a",model:'Oro giallo e vetro blu cobalto · خرزة زرقا',type:'Braccialetto',desc:'Braccialetto a maglia forzatina con una perlina a occhio in vetro blu cobalto. Yaz lo porta al polso sinistro come amuleto contro il malocchio.',src:SLV_SITE_ROOT+'assets/gioielli-yaz.webp',crop:[4,4,619,619],thumb:[208,298,220,220],xy:[[0.7192,0.5366],[0.7228,0.5242]]},
khamsa:{name:'Khamsa',model:'Oro giallo · خمسة',type:'Cavigliera',desc:'Catena sottile con un pendente a forma di mano aperta, senza pietre. Gliel’ha regalata sua madre; Yaz la porta alla caviglia sinistra.',src:SLV_SITE_ROOT+'assets/gioielli-yaz.webp',crop:[631,4,619,619],thumb:[805,345,250,250],xy:[[0.5652,0.9324],[0.5779,0.9324]]},
pietre:{name:'ʿAqīq & Fayrūz',model:'Oro giallo e cabochon · عقيق · فيروز',type:'Anelli',desc:'La corniola rosso-bruna della nonna materna è all’anulare destro. Il turchese azzurro venato, comprato a Detroit, è al medio sinistro. Entrambe le pietre sono ovali e montate in oro giallo.',src:SLV_SITE_ROOT+'assets/gioielli-yaz.webp',crop:[4,631,619,619],xy:[[0.7174,0.575],[0.7228,0.5772]]},
giacca:{"name": "Giacca Carhartt", "model": "Carhartt · Iconic Sierra Sherpa-Lined Jacket · Carhartt Brown", "type": "Capispalla", "desc": "Giacca da lavoro marrone in tela, con imbottitura e fodera sherpa color crema.", "xy": [[0.6232,0.3157],null], "src": SLV_SITE_ROOT+"assets/carhartt-capi.webp", "size": [1254, 1254], "crop": [5, 5, 408, 408]},
top:{"name": "Canotta bianca", "model": "GAP · Cropped Rib Tank · Bianco", "type": "Top", "desc": "Canotta cropped bianca a costine, in misto cotone elasticizzato.", "xy": [[0.5054,0.3337],[0.5,0.3236]], "src": SLV_SITE_ROOT+"assets/detroit-top.webp?v=sierra", "size": [621, 621], "crop": [0, 0, 621, 621]},
jeans:{"name": "Jeans blu", "model": "Levi’s · Low Loose · Medium Wash", "type": "Pantaloni", "desc": "Denim blu lavaggio medio, in cotone, con vita bassa e gamba larga.", "xy": [[0.3623,0.6967],[0.3533,0.6933]], "src": SLV_SITE_ROOT+"assets/detroit-jeans.webp?v=sierra", "size": [621, 621], "crop": [0, 0, 621, 621]},
scarpe:{"name": "Sneakers bianche", "model": "Nike · Air Force 1 ’07 · Bianco", "type": "Calzature", "desc": "Sneakers in pelle bianca con suola in gomma.", "xy": [[0.3424,0.956],[0.3533,0.956]], "src": SLV_SITE_ROOT+"assets/detroit-scarpe.webp?v=sierra", "size": [621, 621], "crop": [0, 0, 621, 621]},
collane:{"name": "Collane dorate", "model": "Zayn · Figaro · Herringbone", "type": "Gioielli", "desc": "La collana più lunga è quella di suo figlio Zayn (زين), in oro giallo massiccio 14 kt. La Figaro è in ottone rivestito in oro 14 kt (gold-filled); la Herringbone, piatta a spina di pesce, è in argento sterling 925 placcato oro 18 kt.", "xy": [[0.5163,0.2514],[0.5217,0.2514]], "src": SLV_SITE_ROOT+"assets/collana-zayn.webp", "size": [1254, 1254], "crop": [0, 0, 1254, 1254], "thumb": [285, 550, 680, 680], "trio": true, "pics": [{"crop": [0, 0, 1254, 1254], "label": "Zayn · زين"}, {"src": SLV_SITE_ROOT+"assets/detroit-figaro-herringbone.webp", "size": [1774, 887], "crop": [0, 0, 887, 887], "label": "Figaro"}, {"src": SLV_SITE_ROOT+"assets/detroit-figaro-herringbone.webp", "size": [1774, 887], "crop": [887, 0, 887, 887], "label": "Herringbone"}]},
orecchini:{"name": "Orecchini", "model": "Piccoli cerchi huggie · Oro giallo 14 kt", "type": "Gioielli", "desc": "Piccoli cerchi dorati ai lobi e gioielli sottili lungo il padiglione.", "xy": [[0.5815,0.1398],[0.5707,0.1398]], "src": SLV_SITE_ROOT+"assets/orecchini-huggie.webp", "size": [1774, 887], "crop": [40, 30, 820, 820], "thumb": [340, 455, 380, 380], "pics": [{"crop": [36, 30, 827, 827], "label": "Orecchio destro"}, {"crop": [905, 30, 827, 827], "label": "Orecchio sinistro"}]},
anelli:{"name": "Anello bombato e fedine", "model": "Anello bombato · Fedine sottili", "type": "Gioielli", "desc": "L’anello bombato e le fedine sottili sono in ottone rivestito in oro 14 kt (gold-filled).", "xy": [[0.2627,0.5592],[0.2663,0.5603]], "src": SLV_SITE_ROOT+"assets/detroit-anelli.webp?v=sierra", "size": [621, 621], "crop": [0, 0, 621, 621]},
cintura:{name:'Cintura nera',model:'A New Day · Leather Gold Buckle Belt · Nero e oro',type:'Accessori',desc:'Cintura sottile in pelle nera con fibbia dorata arrotondata.',src:SLV_SITE_ROOT+'assets/cintura-a-new-day.webp',size:[1254,1254],crop:[0,0,1254,1254],thumb:[420,523,540,540],xy:[[0.4928,0.4735],[0.5054,0.4735]]},
borsa:{name:'Borsa a mezzaluna',model:'BAGGU · Small Nylon Crescent Bag · Nero',type:'Borse',desc:'Borsa a mezzaluna in nylon riciclato nero, portata a spalla.',crop:[5,841,408,408],xy:[[0.3243,0.434],[0.3478,0.4352]]},
};
const safe=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const picture=(g,thumb=false)=>`<svg viewBox="${(thumb&&g.thumb?g.thumb:g.crop).join(' ')}" aria-hidden="true" preserveAspectRatio="xMidYMid ${thumb?'slice':'meet'}"><image href="${g.src??SLV_SITE_ROOT+'assets/dettagli-capi.webp'}" width="${g.size?.[0]??1254}" height="${g.size?.[1]??1254}"></image></svg>`;
const board=byId('board'),figure=byId('figure'),photo=byId('figure-photo'),leaders=byId('leaders'),dialog=byId('dialog');
const ns='http://www.w3.org/2000/svg';
const frame={main:{src:SLV_SITE_ROOT+"assets/detroit-figurino.webp?v=polso",w:1774,h:887,clip:552}};
const variants=[{sheet:"main",x:196,label:"Yaz con giacca Sierra, canotta bianca e jeans blu"},{sheet:"main",x:1010,label:"Yaz senza giacca, con canotta bianca e jeans blu"}];
let variant=0,active=null,lastControl=null;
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
  const id=btn.dataset.item,g=garments[id],anchor=g.xy?.[variant],edge=g.edge;if(!anchor&&edge===undefined)continue;
  const r=btn.querySelector('.thumb').getBoundingClientRect();
  const cx=r.left-b.left-1+r.width/2,cy=r.top-b.top-1+r.height/2;
  const x=edge===undefined?left+fw*anchor[0]:Math.min(left+fw-4,cx-r.width/2-9)-9*edge;
  const y=edge===undefined?top+fh*anchor[1]:cy+(edge===0?-8:8);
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
 byId('detail').innerHTML=g.pics?`<div class="styling-sheet"><h2 id="detail-title">${safe(g.name)}</h2><p class="model">${safe(g.model)}</p><p class="desc">${safe(g.desc)}</p><div class="styling-pics${g.trio?' necklace-photos':''}${g.scene?' scene-photos'+(id==='pistola'?' scene-square':''):''}">${lookPhotos(g)}</div></div>`:`<div class="sheet"><div class="product"${g.frame?' style="aspect-ratio:'+g.frame.join('/')+'"':''} role="img" aria-label="Dettaglio: ${safe(g.name)}">${picture(g)}</div><div><h2 id="detail-title">${safe(g.name)}</h2><p class="model">${safe(g.model)}</p><p class="desc">${safe(g.desc)}</p></div></div>`;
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
 acconciatura:{"name": "Acconciatura", "desc": "Mezza coda alta: solo la sezione superiore è legata vicino alla sommità, mentre il resto dei capelli ricade sciolto sulla schiena. Due ciocche incorniciano il viso.", "src": SLV_SITE_ROOT+"assets/detroit-capelli.webp?v=sierra", "size": [883, 883], "pics": [{"crop": [0, 0, 883, 883], "label": "Vista di tre quarti"}, {"crop": [0, 0, 883, 883], "label": "Vista da dietro", "src": SLV_SITE_ROOT+"assets/detroit-capelli-retro.webp?v=sierra", "size": [883, 883]}]},
 profumo:{
  name:'Profumo',
  desc:'Sulla pelle resta una scia calda e cremosa di cacao, cocco e vaniglia. Tra i capelli si sente una nota più dolce di miele. È il profumo dei due prodotti, non di una fragranza aggiunta.',
  cutouts:true, src:SLV_SITE_ROOT+'assets/flaconi-scontornati.webp', size:[1536,1024],
  pics:[{crop:[172,18,530,994],label:'Suave · Cocoa Butter + Shea'},{crop:[817,18,530,994],label:'Garnier · Whole Blends Honey Treasures'}]
 },
 trucco:{"name": "Trucco", "desc": "Ombretto marrone caldo sfumato sulle palpebre, ciglia definite e labbra color rosa bruno.", "src": SLV_SITE_ROOT+"assets/detroit-capelli.webp?v=sierra", "size": [883, 883], "pics": [{"crop": [0, 0, 883, 883], "label": "Macro dell’occhio", "src": SLV_SITE_ROOT+"assets/detroit-occhio.webp?v=macro", "size": [883, 883]}, {"crop": [0, 0, 883, 883], "label": "Macro delle labbra", "src": SLV_SITE_ROOT+"assets/labbra-mattone.webp", "size": [883, 883]}]},
 manicure:{"name": "Manicure", "desc": "Unghie corte e arrotondate, con smalto lucido marrone cioccolato.", "src": SLV_SITE_ROOT+"assets/detroit-manicure.webp?v=studio", "size": [414, 507], "pics": [{"crop": [0, 0, 414, 507], "label": "Manicure"}, {"crop": [0, 0, 883, 883], "label": "Macro dello smalto", "src": SLV_SITE_ROOT+"assets/detroit-unghie.webp?v=macro", "size": [883, 883]}]}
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
