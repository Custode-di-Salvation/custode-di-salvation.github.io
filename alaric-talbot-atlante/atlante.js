'use strict';
const byId=id=>document.getElementById(id);
const poses=['Fronte','Profilo sinistro','Dorso','Profilo destro'];
const x0=[105,495,910,1320], W=340,H=887;
const data=[
['iridi','Iridi','Fisionomia','Occhi','Iridi azzurro-verdi molto chiare. Una lieve eterocromia settoriale si nota nell’iride sinistra: verso l’esterno, una piccola zona è più cerulea.',null,{0:[272,93,-75,-50]}],
['chrismon','Chrismon ☧','Tatuaggi','Interno del polso sinistro','Chi e rho in nero, circa 2 cm. Fatto durante l’ultimo anno a Oxford, dopo una scommessa persa. Nelle occasioni formali, il quadrante dell’orologio lo copre quasi del tutto.',null,{0:[399,436,30,0],1:[638,446,-46,16]}],
['mento','Mento','Cicatrici','Weobley · infanzia','Cicatrice bianca di circa 1 cm. Cadde da un albero a otto anni; la zia Bea gli mise tre punti a casa. Oggi si distingue quasi soltanto in controluce.',[5,5,266,264],{0:[273,148,60,48]}],
['clavicola','Sotto la clavicola','Cicatrici','Clavicola sinistra · Oxford','Cicatrice curva e pallida, di circa 4 cm e un po’ più larga al centro. Risale a una caduta in bicicletta sul ghiaccio, in Broad Street, al primo anno a Oxford.',[276,5,267,264],{0:[314,198,79,32],1:[622,212,-35,-6]}],
['palmo-destro','Taglio al palmo','Cicatrici','Palmo destro · Palermo, 2015','Un taglio obliquo di circa 3 cm alla base del pollice.',[549,5,253,264],{3:[1519,487,40,27]}],
['ustione','Ustione','Cicatrici','Interno dell’avambraccio destro · Hereford, 2016','Piccola cicatrice irregolare e pallida, lasciata da un incidente durante una simulazione del corso HEAT.',[808,5,271,264],{0:[152,368,-20,-22],3:[1486,381,38,-8]}],
['fianco','Segno sul fianco','Cicatrici','Fianco sinistro · Belgrado, 2017','Segno tondeggiante, circa 1 cm, lasciato da una coltellata superficiale. La ferita venne medicata senza sutura.',[5,325,260,264],{0:[335,340,58,8],1:[620,343,-35,-5]}],
['braccio','Lacerazione da vetro','Cicatrici','Retro del braccio destro · Montenegro, 2018','Circa 8 cm. Oggi è biancastra, più larga al centro e accompagnata da piccoli segni vicini. La lasciò il finestrino infranto di un fuoristrada ribaltato.',[271,325,269,264],{2:[1195,275,36,-5],3:[1448,271,-29,0]}],
['sopracciglio','Sopracciglio sinistro','Cicatrici','Portogallo · 2018','Una linea sottile di circa 1,5 cm interrompe appena la crescita del sopracciglio.',[549,325,270,264],{0:[291,84,86,-42],1:[618,89,-72,-23]}],
['coscia-destra','Taglio alla coscia','Cicatrici','Esterno coscia destra · Georgia, 2019','Segno sottile e quasi verticale di circa 10 cm, da vetro rotto. Fu suturato a Tbilisi.',[826,325,254,264],{0:[200,558,-38,0],3:[1490,556,48,3]}],
['ginocchio','Cicatrice a L','Cicatrici','Sopra il ginocchio sinistro · Cappadocia, 2020','Due tratti di circa 5 e 3 cm, irregolari e ruvidi al tatto. Risalgono a una caduta in un sito rupestre.',[7,648,268,249],{0:[324,593,52,15],1:[667,582,-44,0]}],
['avambraccio-sinistro','Tagli quasi paralleli','Cicatrici','Avambraccio sinistro · Sofia, 2021','Tre o quattro linee sottili da tagli difensivi. Le ferite sono state suturate e sono guarite bene.',[284,648,267,249],{0:[391,367,32,-23],1:[663,382,-51,-20]}],
['tibia','Cicatrice alla tibia','Cicatrici','Tibia destra · Peloponneso, 2021','Cicatrice frastagliata di circa 6 cm. Un tratto è leggermente infossato e meno sensibile. Risale al cedimento di un pianerottolo ligneo.',[560,648,244,249],{0:[217,691,-62,0],3:[1491,679,49,12]}],
['guancia','Guancia destra','Cicatrici','Yerevan · 2022','Una scheggia d’intonaco ha lasciato un segno di circa 1 cm sulla parte alta della guancia. È quasi invisibile.',[811,648,269,249],{0:[250,111,-65,11],3:[1520,109,53,0]}],
['coscia-sinistra','Due cicatrici alla coscia','Cicatrici','Esterno coscia sinistra · Yerevan, 2022','Un segno ovale e lievemente depresso di circa 1 cm e un secondo, irregolare, di circa 1,5 cm. Sono le due tracce della stessa ferita trapassante.',[7,957,357,208],{0:[344,549,56,-17],1:[700,554,49,-2]}],
['tempia','Tempia sinistra','Cicatrici','Weobley · aprile 2025','Cicatrice quasi orizzontale, lunga circa 2 cm e ancora appena rosata. Risale a un urto contro lo spigolo di un mobile nella biblioteca di Weobley.',[371,957,351,208],{0:[308,87,91,0],1:[645,97,48,-34]}],
['labbro','Labbro inferiore','Cicatrici','Tur Abdin · settembre 2025','Piccola linea, distinguibile soprattutto da vicino, da una lacerazione del labbro durante una caduta.',[727,957,353,208],{0:[273,133,-54,42],1:[613,130,-45,15],3:[1537,129,50,24]}],
['nocche','Nocche','Cicatrici','Entrambe le mani','Microcicatrici e callosità, più evidenti sulle nocche di indice e medio. Sono legate agli allenamenti e agli scontri.',[7,1221,535,186],{0:[151,479,-25,19],1:[627,500,-46,17],2:[970,460,-27,20],3:[1525,493,41,51]}],
['palmo-sinistro','Abrasioni da corda','Cicatrici','Palmo sinistro · pozzo archeologico','Due tracce sottili, lasciate da una corda scorsa nel palmo. Le callosità da arrampicata interessano entrambe le mani.',[552,1221,527,186],{1:[632,487,76,15]}],
['mandibola','Sotto la mandibola','Cicatrici','Collo, lato sinistro · Herefordshire, ottobre 2026','Linea sottile e netta di circa 3,5 cm sotto l’angolo della mandibola, ancora leggermente rosata. Lasciata da una lama durante un interrogatorio in un’officina abbandonata.',null,{0:[293,152,65,36],1:[652,146,48,22]}],
['cuoio-capelluto','Attaccatura temporale','Cicatrici','Tempia sinistra · Herefordshire, ottobre 2026','Piccola cicatrice irregolare di circa 1,5 cm lungo l’attaccatura dei capelli sopra la tempia, appena rosata e parzialmente nascosta dai capelli.',null,{0:[304,67,86,-24],1:[641,76,46,-22]}],
['polsi','Tagli ai polsi','Cicatrici','Polsi · Herefordshire, ottobre 2026','Piccoli tagli sottili e irregolari, ancora appena rosati, sul lato interno dei polsi. Rimasti nel recidere alla cieca una corda di canapa con un coltello.',null,{0:[154,434,-26,8],3:[1502,444,44,10]}]
];
const shapes=[
[0,'M271 145q2 1 4 0M306 196q9 2 17 1M154 361q-3 1-3 5t6 3M334 337q2 0 2 2t-2 2q-3 0-3-2t3-2M292 83l3 4M200 545q2 10 1 22M321 587l3 9 5-2M388 361l-1 7m4-6-2 8m5-7-2 8M216 684l-2 3 2 4-2 5M249 110l3-1M344 544l2 1m-4 8 2 1M305 85l7-1M274 134l2 1M290 153l8-4M302 68l5-2M152 435l5-2'],
[1,'M621 212l6-1M620 342l2 1M616 88l4 4M644 382l8 3m-9 0 7 3m-8 0 7 3M699 549l3 1m-5 9 2 1M641 95l8-1M664 579l4 10 5-2M611 128l2 1M647 148l10-4M639 77l5-2'],
[2,'M1193 259l3 4-2 6 3 4-3 10m6-11 1 3'],
[3,'M1483 379l5 2m-42-118 2 7-2 6 2 4M1486 552l2 16M1490 675l2 3-2 4 1 4m28-575 3 1m13 16 2 1']
];
const modal=byId('dialog'), mc=byId('modal-content');
let pose=0,filter='Tutti',hidden=false,start=null;
const number=i=>String(i+1).padStart(2,'0');
const viewNum=i=>number(i)+' / '+String(poses.length).padStart(2,'0');
const svgScar=byId('figure');
const scar=document.createElementNS('http://www.w3.org/2000/svg','path');
scar.setAttribute('stroke','#cfae96');scar.setAttribute('stroke-width','1.75');scar.setAttribute('fill','none');scar.setAttribute('opacity','.56');scar.setAttribute('stroke-linecap','round');svgScar.append(scar);
const scarSheets=[
 ['mento','clavicola','palmo-destro','ustione'],
 ['fianco','braccio','coscia-destra','ginocchio'],
 ['avambraccio-sinistro','tibia','guancia','coscia-sinistra'],
 ['tempia','labbro','nocche','palmo-sinistro']
];
const sheetSizes=[[1312,1199],[1086,1448],[1254,1254],[1254,1254]];
const scarsHD=new Map(scarSheets.flatMap((keys,i)=>keys.map((key,j)=>{
 const [w,h]=sheetSizes[i], cutX=Math.floor(w/2),cutY=Math.floor(h/2);
 const x=j%2?cutX:0,y=j>=2?cutY:0;
 const pw=(j%2?w-cutX:cutX)-6,ph=(j>=2?h-cutY:cutY)-6;
 return [key,{src:'cicatrici-hd-'+(i+1)+'.png',w,h,view:[x+3,y+3,pw,ph]}];
})));
const pic=(d)=>{
 const key=d[0], detail=scarsHD.get(key);
 if(detail) return `<svg preserveAspectRatio="xMidYMid slice" role="img" aria-label="Dettaglio: ${d[1]}" viewBox="${detail.view.join(' ')}"><image href="assets/${detail.src}" width="${detail.w}" height="${detail.h}"></image></svg>`;
 const src=key==='sopracciglio'?'sopracciglio-hd.png':key+'.png'+(key==='chrismon'?'?v=2':'');
 return `<img class="thumb" src="assets/${src}" alt="${d[1]}">`;
};
const photo=d=>`<span aria-hidden="true" class="photo">${pic(d)}</span>`;
const row=d=>`<button class="row" data-id="${d[0]}">${photo(d)}<span>${d[1]}<small class="place">${d[3]}</small></span></button>`;
const ns='http://www.w3.org/2000/svg', stage=byId('stage'), body=byId('bodyframe'), pins=byId('pins'),lines=byId('lines'),dots=byId('dots');
function draw(){
 const selection=data.filter(d=>d[6][pose]&&(filter==='Tutti'||d[2]===filter));
 svgScar.setAttribute('viewBox',`${x0[pose]} 0 ${W} ${H}`);
 svgScar.setAttribute('aria-label','Alaric · '+poses[pose]);
 scar.setAttribute('d',shapes[pose][1]);
 byId('viewcount').textContent=viewNum(pose);
 byId('views').value=String(pose);
 for(const b of byId('filters').children)b.setAttribute('aria-pressed',String(b.dataset.filter===filter));
 byId('empty').hidden=hidden||selection.length>0;
 lines.replaceChildren();dots.replaceChildren();pins.replaceChildren();
 const r=body.getBoundingClientRect(),b=stage.getBoundingClientRect(),
  compact=b.width<=550,twoRails=b.width>=680,
  scale=r.height/H,cx=r.left-b.left+r.width/2,
  near=Math.min(b.width*.245,r.width*(compact?.42:.49)+10),
  space=b.width/2-near-10,
  step=Math.min(170,Math.max(72,space*.52));
 pins.style.setProperty('--ring',compact?'32px':twoRails?'40px':'37px');
 if(hidden)return;
 const pair=[-1,1].map(side=>selection.filter(d=>(d[6][pose][0]<x0[pose]+W/2?-1:1)===side).sort((a,z)=>a[6][pose][1]-z[6][pose][1]));
 pair.forEach((list,k)=>{
  const side=k===0?-1:1,multiple=twoRails&&list.length>4;
  const top=compact?62:54,bottom=Math.max(top,b.height-(compact?34:29));
  const spacing=list.length>1?Math.min(multiple?42:66,(bottom-top)/(list.length-1)):0;
  const ys=list.map((d,i)=>{
   const y=r.top-b.top+d[6][pose][1]*scale;
   const band=top+(bottom-top)*i/Math.max(1,list.length-1);
   return Math.min(bottom,Math.max(top,list.length>4?.44*y+.56*band:y));
  });
  for(let i=1;i<ys.length;i++)ys[i]=Math.max(ys[i],ys[i-1]+spacing);
  if(ys.length){ys[ys.length-1]=Math.min(ys[ys.length-1],bottom);for(let i=ys.length-2;i>=0;i--)ys[i]=Math.min(ys[i],ys[i+1]-spacing);}
  list.forEach((d,j)=>{
   const [px,py]=d[6][pose],x=r.left-b.left+(px-x0[pose])*scale,y=r.top-b.top+py*scale;
   const offset=multiple&&j%2?step:0;
   const width=Math.max(42,Math.min(multiple?step-8:144,space-offset));
   const tile=document.createElement('button');tile.type='button';tile.className='tile '+(side<0?'left':'');tile.dataset.id=d[0];tile.innerHTML=photo(d)+'<span>'+d[1]+'</span>';
   tile.style.width=width+'px';
   const mid=(top+bottom)/2;
   const density=1-Math.min(.14,Math.max(0,(b.height-(compact?650:470))/1800));
   tile.style.left=(side<0?cx-near-offset-width:cx+near+offset)+'px';
   tile.style.top=(mid+(ys[j]-mid)*density)+'px';pins.append(tile);
   const img=tile.firstElementChild.getBoundingClientRect(),end=(side<0?img.right:img.left)-b.left,ey=(img.top+img.bottom)/2-b.top,elbow=end-side*(offset+10);
   const line=document.createElementNS(ns,'path');line.setAttribute('class','leader');line.setAttribute('d','M'+x+' '+y+' L'+elbow+' '+ey+' H'+end);lines.append(line);
   const dot=document.createElementNS(ns,'circle');dot.setAttribute('class','dot');dot.setAttribute('cx',x);dot.setAttribute('cy',y);dots.append(dot);
   const focus=on=>{line.classList.toggle('on',on);dot.classList.toggle('on',on);if(on)lines.append(line)};
   tile.addEventListener('pointerenter',()=>focus(true));tile.addEventListener('pointerleave',()=>focus(document.activeElement===tile));tile.addEventListener('focus',()=>focus(true));tile.addEventListener('blur',()=>focus(false));
  })
 });
}
function turn(delta){pose=(pose+delta+poses.length)%poses.length;draw()}
function openDetail(id) {
 const i=data.findIndex(d=>d[0]===id);if(i<0)return;const d=data[i];
 modal.dataset.kind='detail';byId('modal-kicker').textContent=number(i)+' / '+d[2];
 const iris=id==='iridi';
 const photo=iris?`<span class="iris-photo">${pic(d)}<svg id="iris-marker" class="iris-marker" viewBox="0 0 2048 682" aria-hidden="true"><path d="M1900 552h-89l-111-113"/><circle cx="1682" cy="420" r="26"/></svg></span>`:pic(d);
 const marker=iris?'<button class="pill iris-toggle" type="button" aria-controls="iris-marker" aria-pressed="true">Indicatore sull’iride</button>':'';
 mc.innerHTML=`<div class="detail"><button class="zoom" type="button" aria-label="Ingrandisci il dettaglio" aria-pressed="false">${photo}</button><div><h2 id="modal-title">${d[1]}</h2><p class="place">${d[3]}</p><p class="desc">${d[4]}</p>${marker}</div></div>`;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;byId('close').focus();
}
function index(){
 modal.dataset.kind='index';byId('modal-kicker').textContent=data.length+' dettagli';
 mc.innerHTML='<h2 id="modal-title" class="index-title">Indice dei segni</h2>'+data.map(row).join('');
 if(!modal.open)modal.showModal();modal.scrollTop=0;byId('close').focus();
}
byId('views').innerHTML=poses.map((v,i)=>`<option value="${i}">${v}</option>`).join('');
byId('views').onchange=e=>{pose=+e.target.value;draw()};
byId('filters').innerHTML=['Tutti','Cicatrici','Tatuaggi','Fisionomia'].map(f=>`<button type="button" aria-pressed="false" data-filter="${f}">${f}</button>`).join('');
byId('close').onclick=()=>modal.close();
byId('index').onclick=index;
byId('prev').onclick=()=>turn(-1);byId('next').onclick=()=>turn(1);
byId('toggle').onclick=e=>{hidden=!hidden;e.currentTarget.textContent=hidden?'Mostra punti':'Nascondi punti';e.currentTarget.setAttribute('aria-pressed',String(hidden));draw()};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.matches('[data-id]'))openDetail(b.dataset.id);
 if(b.matches('[data-filter]')){filter=b.dataset.filter;if(!data.some(d=>d[2]===filter&&d[6][pose])&&filter!=='Tutti'){const first=poses.findIndex((_,i)=>data.some(d=>d[2]===filter&&d[6][i]));if(first>=0)pose=first;}draw()}
 if(b.matches('.zoom'))b.setAttribute('aria-pressed',String(b.classList.toggle('expanded')));
 if(b.matches('.iris-toggle')){
   const visible=b.getAttribute('aria-pressed')==='true';
   byId('iris-marker').classList.toggle('off',visible);
   b.setAttribute('aria-pressed',String(!visible));
 }
});
document.addEventListener('keydown',e=>{if(modal.open||e.target.matches('select')||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();turn(e.key==='ArrowLeft'?-1:1);});
stage.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))start=[e.clientX,e.clientY]});
stage.addEventListener('pointercancel',()=>start=null);
stage.addEventListener('pointerup',e=>{if(!start)return;const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)turn(dx<0?1:-1);});
let downOutside=false;
function outside(e){const r=modal.getBoundingClientRect();return e.target===modal&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)}
modal.addEventListener('pointerdown',e=>{downOutside=outside(e)});
modal.addEventListener('pointercancel',()=>{downOutside=false});
modal.addEventListener('click',e=>{if(downOutside&&outside(e))modal.close();downOutside=false});
function showHash(){if(location.hash.length>1)openDetail(location.hash.slice(1));}
modal.addEventListener('close',()=>{if(location.hash&&location.protocol!=='file:')history.replaceState(null,'',location.pathname+location.search);});
window.addEventListener('hashchange',showHash);
new ResizeObserver(draw).observe(stage);draw();showHash();
