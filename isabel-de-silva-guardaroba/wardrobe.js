const SLV_SITE_ROOT = new URL('.', document.currentScript.src).pathname;
'use strict';
const catalog={
top:['Top','Saint Laurent · Cassandre V-neck','Top nero a maniche lunghe in seta a coste semitrasparente, con scollo a V rifinito da un bordo ondulato.','top',[[.46,.325],[.43,.335]]],
trousers:['Pantaloni','Saint Laurent · Wide-Leg Tuxedo Pants','Pantaloni da smoking a vita alta e gamba larga, in lana nera grain de poudre con pieghe sul davanti.','trousers',[[.46,.655],[.51,.66]]],
shoes:['Sandali','Jimmy Choo · Saeda Sandal 100','Sandali in suede nero con tacco da 100 mm, catenina di cristalli alla caviglia e pendente a goccia.','shoes',[[.447,.977],[.465,.977]]],
shawl:['Mantón','Collezione privata · Inizi del Novecento','Mantón de Manila in seta nera con rose e motivi floreali ricamati a mano. La frangia di seta è annodata a mano.','shawl',[[.322,.399],null]],
earrings:['Orecchini','Saint Laurent · Small Cassandre','Cerchi in metallo dorato dalla finitura antica, con il monogramma Cassandre.','earrings',[[.572,.115],[.549,.117]]],
ring:['Anello','Collezione privata · Madrid, 1806','Piccolo anello in argento acquistato a El Rastro nel 1806. Fascia liscia e sottile, senza incisioni, con turchese azzurro-verdastra a cabochon in un castone chiuso.','ring',[[.685,.543],[.71,.557]]],
bracelet:['Bracciale','La Main de Velours · Francia, seconda metà dell’Ottocento','Bracciale rigido in oro giallo a 18 carati, con cerniera a scomparsa e un cabochon ovale di onice nero. L’oro conserva una lieve patina d’uso.','bracelet',[[.656,.503],[.682,.516]]],
bag:['Borsa','Bottega Veneta · Mini Jodie','Mini Jodie in pelle d’agnello Intrecciato, color Deep Mahogany, con manico annodato.','bag',[[.703,.625],[.713,.65]]],
cigaretteCase:['Portasigarette','Art Déco · Parigi, circa 1926','Portasigarette francese da tasca in argento sterling, rivestito in smalto nero lucido su lavorazione guilloché. È sottile e rettangolare, con angoli smussati.','cigarette-case'],
hair:['Capelli','Acconciatura','Capelli scuri sciolti, con riga quasi centrale e onde morbide sulle spalle.',['hair-front','hair-back']],
perfume:['Azahar','Profumo personale · Firenze','Composizione privata: limone e petitgrain in apertura, neroli al cuore, sandalo e benzoino del Siam sul fondo. Morbido e discreto, resta vicino alla pelle.','perfume-clear'],
makeup:['Trucco','Victoria Beckham Beauty · Charlotte Tilbury','Occhi sfumati con la Satin Kajal Liner nella tonalità Ash. Sulle labbra, Matte Revolution Pillow Talk Original.',['makeup-lips','makeup-eye']]
};
const asset=n=>SLV_SITE_ROOT+'assets/'+n+'.webp'+((/^(hair|makeup)-/.test(n)||n==='ring')?'?v=volto-isabel':''), $=id=>document.getElementById(id);
const fig=$('figure'), backdrop=$('threads'), portrait=fig.parentElement, detail=$('detail');
let view=0, active=null;
const renderLine=(button,key)=>{
  backdrop.replaceChildren();if(!button||!catalog[key]?.[4]?.[view]||!fig.naturalWidth)return;
  const r=portrait.getBoundingClientRect(), br=button.firstElementChild.getBoundingClientRect();
  const scale=Math.min(r.width/fig.naturalWidth,r.height/fig.naturalHeight);
  const w=fig.naturalWidth*scale,h=fig.naturalHeight*scale,[x,y]=catalog[key][4][view],left=br.x<r.x;
  const endX=(r.width-w)/2+w*x,endY=(r.height-h)/2+h*y;
  const props=[['line',{x1:(left?br.right:br.left)-r.x,y1:br.y+br.height*.5-r.y,x2:endX,y2:endY}],['circle',{cx:endX,cy:endY,r:3}]];
  for(const [tag,attrs] of props){const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);backdrop.append(e);}
};
function open(key){
  const [name,brand,copy,images]=catalog[key], gallery=$('detail-gallery');
  $('detail-title').textContent=name;$('detail-brand').textContent=brand;$('detail-copy').textContent=copy;
  const shots=[images].flat(), captions={hair:['Di tre quarti','Da dietro'],makeup:['Labbra','Occhio']};
  gallery.className=shots.length===2?'pair':(key==='perfume'?'cutout':'single');
  gallery.replaceChildren(...shots.map((src,i)=>{
    const figure=document.createElement('figure'), image=document.createElement('img'), label=captions[key]?.[i];
    image.src=asset(src);image.alt=label?name+' · '+label:name+' · '+brand;figure.append(image);
    if(label){const caption=document.createElement('figcaption');caption.textContent=label;figure.append(caption);}
    return figure;
  }));
  detail.showModal();
}
function mount(container,keys,isRail){
  for(const key of keys){
    const [name,brand,,img]=catalog[key],button=document.createElement('button'),pic=document.createElement('img'),label=document.createElement('span');
    button.type='button';button.className=isRail?'pin':'vanity-item';button.dataset.item=key;pic.alt='';pic.src=asset(key==='perfume'?'perfume':[img].flat()[0]);label.textContent=name;button.append(pic,label);
    if(!isRail){const note=document.createElement('small');note.textContent=key==='perfume'?'Profumo personale':key==='makeup'?'Occhi e labbra':key==='cigaretteCase'?'Argento e smalto':'Onde sciolte';label.append(note);}
    button.addEventListener('click',()=>open(key));
    if(isRail){
      const on=()=>{active={button,key};renderLine(button,key);};const off=()=>{active=null;renderLine();};
      button.addEventListener('pointerenter',on);button.addEventListener('pointerleave',off);button.addEventListener('focus',on);button.addEventListener('blur',off);
    }
    $(container).append(button);
  }
}
mount('clothes',['top','shawl','trousers','shoes'],true);
mount('accessories',['earrings','bracelet','ring','bag'],true);
mount('vanity',['hair','makeup','perfume','cigaretteCase'],false);
function setView(i){
  view=i;const views=['con-manton','senza-manton'];fig.src=asset(views[i]);fig.alt=i?'Isabel in completo nero senza mantón':'Isabel in completo nero con mantón ricamato';
  for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',String(Number(b.dataset.view)===i));
  const shawl=document.querySelector('[data-item="shawl"]');shawl.disabled=!!i;shawl.title=i?'Il mantón è visibile nella prima variante':'';
  renderLine();
}
for(const button of document.querySelectorAll('[data-view]'))button.addEventListener('click',()=>setView(Number(button.dataset.view)));
fig.addEventListener('load',()=>{if(active)renderLine(active.button,active.key);});
window.addEventListener('resize',()=>{if(active)renderLine(active.button,active.key);});
$('close').addEventListener('click',()=>detail.close());
detail.addEventListener('click',e=>{if(e.target===detail)detail.close();});
document.addEventListener('click',e=>{const a=document.querySelector('.archive');if(a.open&&!a.contains(e.target))a.open=false;});
