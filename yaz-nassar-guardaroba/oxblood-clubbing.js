const SLV_SITE_ROOT = new URL('.', document.currentScript.src).pathname;
'use strict';
const byId=id=>document.getElementById(id);
const look={"slug": "oxblood-clubbing", "title": "Oxblood clubbing", "left": ["giacca", "corsetto", "borsa", "gonna", "sandali"], "right": ["orecchini", "collane", "anelli", "pietre", "figaro", "kharze", "khamsa"]};
const garments={"giacca": {"name": "Giacca biker", "model": "AZALEA WANG · Silvina Moto Jacket", "type": "Capispalla", "desc": "Giubbotto biker nero cropped in similpelle, con zip asimmetrica e borchie argentate.", "xy": [[0.36, 0.282], null], "src": SLV_SITE_ROOT+"assets/dettagli-capi.webp", "size": [1254, 1254], "crop": [5, 5, 408, 408]}, "corsetto": {"name": "Corsetto", "model": "Edikted · Moss Faux Leather Lace Up Corset · Bordeaux", "type": "Top", "desc": "Corsetto strapless in similpelle borgogna, con cuciture strutturate sul davanti e allacciatura sul retro.", "xy": [[0.54, 0.338], [0.54, 0.338]], "src": SLV_SITE_ROOT+"assets/club-prodotti.webp", "size": [1536, 1024], "crop": [4, 4, 504, 504]}, "borsa": {"name": "Borsa Coach", "model": "Coach · Teri Shoulder Bag · Gold/Black", "type": "Borse", "desc": "Piccola borsa a spalla in pelle nera con finiture in metallo dorato.", "xy": [[0.34, 0.392], [0.34, 0.392]], "src": SLV_SITE_ROOT+"assets/club-prodotti.webp", "size": [1536, 1024], "crop": [4, 516, 504, 504]}, "gonna": {"name": "Gonna in raso", "model": "Beverly and Beck · Satin Lace Up Mini Skirt", "type": "Gonne", "desc": "Minigonna nera in tessuto satinato, vita media e spacco laterale con lacci.", "xy": [[0.49, 0.491], [0.49, 0.491]], "src": SLV_SITE_ROOT+"assets/club-prodotti.webp", "size": [1536, 1024], "crop": [516, 4, 504, 504]}, "sandali": {"name": "Sandali neri", "model": "A New Day · Haley Flare Heels", "type": "Calzature", "desc": "Sandali neri con fascia singola, punta quadrata, cinturino alla caviglia e tacco largo svasato.", "xy": [[0.28, 0.97], [0.28, 0.97]], "src": SLV_SITE_ROOT+"assets/club-prodotti.webp", "size": [1536, 1024], "crop": [1028, 4, 504, 504]}, "orecchini": {"name": "Cerchi dorati", "model": "Cerchi dorati grandi e sottili · Acciaio inox PVD", "type": "Gioielli", "desc": "Grandi cerchi dorati sottili ai lobi e piccoli gioielli dorati nei piercing auricolari.", "xy": [[0.58, 0.133], [0.58, 0.133]], "src": SLV_SITE_ROOT+"assets/club-prodotti.webp", "size": [1536, 1024], "crop": [516, 516, 504, 504], "pics": [{"src": SLV_SITE_ROOT+"assets/club-prodotti.webp", "size": [1536, 1024], "crop": [516, 516, 504, 504], "label": "Cerchi dorati"}, {"src": SLV_SITE_ROOT+"assets/club-capelli.webp?v=2", "size": [1000, 1000], "crop": [0, 0, 1000, 1000], "label": "Orecchini indossati"}]}, "collane": {"name": "Collane dorate", "model": "Zayn · Figaro · Herringbone", "type": "Gioielli", "desc": "La collana più lunga porta il nome di suo figlio Zayn (زين), in oro giallo massiccio 14 kt. La Figaro è gold-filled e la Herringbone in argento sterling placcato oro 18 kt.", "xy": [[0.54, 0.23], [0.54, 0.23]], "src": SLV_SITE_ROOT+"assets/collana-zayn.webp", "size": [1254, 1254], "crop": [0, 0, 1254, 1254], "thumb": [285, 550, 680, 680], "trio": true, "pics": [{"crop": [0, 0, 1254, 1254], "label": "Zayn · زين"}, {"src": SLV_SITE_ROOT+"assets/detroit-figaro-herringbone.webp", "size": [1774, 887], "crop": [0, 0, 887, 887], "label": "Figaro"}, {"src": SLV_SITE_ROOT+"assets/detroit-figaro-herringbone.webp", "size": [1774, 887], "crop": [887, 0, 887, 887], "label": "Herringbone"}]}, "anelli": {"name": "Anello e fedine", "model": "Anello bombato · Fedine sottili", "type": "Gioielli", "desc": "Anello bombato e fedine sottili dorate in ottone rivestito in oro 14 kt (gold-filled).", "xy": [[0.284, 0.542], [0.284, 0.542]], "src": SLV_SITE_ROOT+"assets/detroit-anelli.webp", "size": [621, 621], "crop": [0, 0, 621, 621]}, "pietre": {"name": "ʿAqīq & Fayrūz", "model": "Oro giallo e cabochon · عقيق · فيروز", "type": "Anelli", "desc": "La corniola rosso-bruna della nonna materna all’anulare destro; il turchese azzurro venato al medio sinistro.", "xy": [[0.73, 0.555], [0.73, 0.555]], "src": SLV_SITE_ROOT+"assets/gioielli-yaz.webp", "size": [1254, 1254], "crop": [4, 631, 619, 619]}, "figaro": {"name": "Bracciale Figaro", "model": "Ottone gold-filled · Oro giallo 14 kt", "type": "Braccialetto", "desc": "Bracciale a maglia Figaro dorata, con alternanza di maglie corte e allungate.", "xy": [[0.726, 0.506], [0.726, 0.506]], "src": SLV_SITE_ROOT+"assets/club-prodotti.webp", "size": [1536, 1024], "crop": [1028, 516, 504, 504]}, "kharze": {"name": "Kharze zar’a", "model": "Oro giallo e vetro blu cobalto · خرزة زرقا", "type": "Braccialetto", "desc": "Braccialetto a maglia forzatina con perlina a occhio in vetro blu cobalto, portato al polso sinistro come amuleto.", "xy": [[0.736, 0.515], [0.736, 0.515]], "src": SLV_SITE_ROOT+"assets/gioielli-yaz.webp", "size": [1254, 1254], "crop": [4, 4, 619, 619], "thumb": [208, 298, 220, 220]}, "khamsa": {"name": "Khamsa", "model": "Oro giallo · خمسة", "type": "Cavigliera", "desc": "Catena sottile con pendente a mano aperta, donata da sua madre. Yaz la indossa alla caviglia sinistra.", "xy": [[0.58, 0.883], [0.58, 0.883]], "src": SLV_SITE_ROOT+"assets/gioielli-yaz.webp", "size": [1254, 1254], "crop": [631, 4, 619, 619], "thumb": [805, 345, 250, 250]}};
const safe=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const picture=(g,thumb=false)=>`<svg viewBox="${(thumb&&g.thumb?g.thumb:g.crop).join(' ')}" aria-hidden="true" preserveAspectRatio="xMidYMid ${thumb?'slice':'meet'}"><image href="${g.src??SLV_SITE_ROOT+'assets/dettagli-capi.webp'}" width="${g.size?.[0]??1254}" height="${g.size?.[1]??1254}"></image></svg>`;
const board=byId('board'),figure=byId('figure'),photo=byId('figure-photo'),leaders=byId('leaders'),dialog=byId('dialog');
const ns='http://www.w3.org/2000/svg';
const frame={main:{src:SLV_SITE_ROOT+'assets/club-figurino.webp',w:1536,h:1024,clip:570}};
const variants=[{sheet:'main',x:125,label:'Yaz con giacca biker, corsetto bordeaux e minigonna nera'},{sheet:'main',x:825,label:'Yaz senza giacca, corsetto bordeaux e minigonna nera'}];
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
 byId('detail').innerHTML=g.pics?`<div class="styling-sheet"><h2 id="detail-title">${safe(g.name)}</h2><p class="model">${safe(g.model)}</p><p class="desc">${safe(g.desc)}</p><div class="styling-pics${g.trio?' necklace-photos':''}">${lookPhotos(g)}</div></div>`:`<div class="sheet"><div class="product"${g.frame?' style="aspect-ratio:'+g.frame.join('/')+'"':''} role="img" aria-label="Dettaglio: ${safe(g.name)}">${picture(g)}</div><div><h2 id="detail-title">${safe(g.name)}</h2><p class="model">${safe(g.model)}</p><p class="desc">${safe(g.desc)}</p></div></div>`;
 if(!dialog.open)dialog.showModal();dialog.querySelector('.close').focus();
}
const styling={"acconciatura": {"name": "Acconciatura", "desc": "Coda alta voluminosa con attaccatura pettinata, lunghezze mosse fino alle spalle o poco oltre, e una ciocca avvolta attorno alla base. Due ciocche più sottili incorniciano il viso.", "pics": [{"src": SLV_SITE_ROOT+"assets/club-capelli.webp?v=2", "size": [1000, 1000], "crop": [0, 0, 1000, 1000], "label": "Profilo"}, {"src": SLV_SITE_ROOT+"assets/club-capelli-macro.webp", "size": [1000, 1000], "crop": [0, 0, 1000, 1000], "label": "Dettaglio della coda"}]}, "profumo": {"name": "Profumo", "desc": "Teriaq (Lattafa, Eau de Parfum), acquistato di recente. Caramello, mandorla amara, albicocca e pepe rosa aprono su miele, rabarbaro e fiori, con un fondo di vaniglia, cuoio, muschio e resine. Su Yaz si mescola alle note di cacao, cocco e miele dei prodotti per corpo e capelli. Lascia una scia calda e riconoscibile al suo passaggio, soprattutto nelle prime ore; poi resta più vicino alla pelle, persistendo a lungo sui vestiti.", "cutouts": true, "src": SLV_SITE_ROOT+"assets/flaconi-scontornati.webp", "size": [1536, 1024], "pics": [{"src": SLV_SITE_ROOT+"assets/club-teriaq.svg", "size": [223, 639], "crop": [0, 0, 223, 639], "label": "Lattafa · Teriaq"}, {"crop": [172, 18, 530, 994], "label": "Suave · Cocoa Butter + Shea"}, {"crop": [817, 18, 530, 994], "label": "Garnier · Whole Blends Honey Treasures"}], "threeCutouts": true}, "trucco": {"name": "Trucco", "desc": "Dark glam: smoky eye cioccolato e antracite, kajal nero, eyeliner allungato e labbra nude rosato-brune con un finish satinato.", "pics": [{"src": SLV_SITE_ROOT+"assets/club-occhio.webp", "size": [1000, 1000], "crop": [0, 0, 1000, 1000], "label": "Macro dell’occhio"}, {"src": SLV_SITE_ROOT+"assets/club-labbra.webp", "size": [1000, 1000], "crop": [0, 0, 1000, 1000], "label": "Macro delle labbra"}]}, "manicure": {"name": "Manicure", "desc": "Unghie a mandorla arrotondata, smalto nero lucido con riflessi bordeaux scuro visibili sotto la luce.", "pics": [{"src": SLV_SITE_ROOT+"assets/club-manicure.webp", "size": [1000, 1000], "crop": [0, 0, 1000, 1000], "label": "Manicure"}, {"src": SLV_SITE_ROOT+"assets/club-unghie.webp", "size": [1000, 1000], "crop": [0, 0, 1000, 1000], "label": "Macro dello smalto"}]}, "galaxy": {"name": "Samsung Galaxy S23", "model": "Lavender · 256 GB", "desc": "Galaxy color lavanda in una Spigen Ultra Hybrid Crystal Clear, un po’ ingiallita ai bordi. Sotto la custodia Yaz tiene adesivi da auto e una foto di Sunny.", "link": {"label": "Foto della famiglia sulla schermata di blocco", "url": "https://i.imgur.com/9CJtiaR.png"}, "src": SLV_SITE_ROOT+"assets/oggetti-yaz.webp", "pics": [{"crop": [4, 4, 619, 619], "label": "Dorso del telefono e custodia"}]}, "zippo": {"name": "Zippo", "model": "Classic Black Ice 150", "desc": "Accendino in metallo cromato nero, con spigoli consumati. Le fiamme argentate e rosso Oxblood seguono la geometria del mārij.", "src": SLV_SITE_ROOT+"assets/oggetti-yaz.webp", "pics": [{"crop": [631, 4, 619, 619], "label": "Incisione sul fronte"}]}};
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
 byId('detail').innerHTML=`<div class="styling-sheet"><h2 id="detail-title" class="visually-hidden">${safe(d.name)}</h2><p class="desc">${safe(d.desc)}</p><div class="styling-pics${d.cutouts?(d.threeCutouts?' cutouts perfume-trio':' cutouts'):d.trio?' necklace-photos':''}">${pics}</div>${link}</div>`;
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
