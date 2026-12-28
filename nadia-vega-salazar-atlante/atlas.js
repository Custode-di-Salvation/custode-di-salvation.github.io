const $=s=>document.querySelector(s),board=$('#board'),figure=$('#figure'),marks=$('#marks'),svg=$('#leaders'),dialog=$('dialog'),section=$('dialog section')
const angles=['Fronte','Profilo sinistro','Dorso','Profilo destro'],centers=[222,570,960,1344],categories=['Tutti','Tatuaggi','Piercing','Tracce','Gorgone']
const signs=[
 ['tribale','Tribale lombare',1,'Zona lombare',0,'Un piccolo tribale scuro fatto a sedici anni, a Hialeah. A Nadia non piace più.',{2:[960,441,-1]}],
 ['data','Data in bianco',1,'Interno del polso sinistro',1,'XVI · X · MMXV. Le cifre romane sono tatuate in bianco, quasi indistinguibili dalla pelle.',{0:[344,539,1],1:[554,540,-1]}],
 ['iniziale','Iniziale L',1,'Dietro l’orecchio destro',2,'Una piccola L in corsivo nero, fatta tatuare da Lazaro.',{3:[1321,147,-1]}],
 ['orecchio-destro','Piercing all’orecchio destro',2,'Orecchio destro',2,'Un cerchietto dorato e due piccoli punti luce.',{3:[1338,140,1]}],
 ['orecchio-sinistro','Piercing all’orecchio sinistro',2,'Orecchio sinistro',3,'Un cerchietto dorato, più fori al lobo e un punto luce all’helix.',{1:[585,133,1]}],
 ['segno-rotondo','Segno circolare',3,'Avambraccio',4,'Una piccola traccia rotonda, leggermente più scura della pelle.',{0:[111,461,-1]}],
 ['cicatrice','Cicatrice sottile',3,'Fianco',5,'Una traccia chiara e obliqua, poco rilevata.',{3:[1374,427,1]}],
 ['setto-nasale','Lieve deviazione del setto',3,'Naso',-2,'Un vecchio pugno le ha lasciato il setto appena storto. Da fuori si nota soltanto una lieve asimmetria, guardandola di fronte.',{0:[226,143,1]}],
 ['occhi','Occhi di Gorgone',4,'Iride e pupilla',6,'Occhi scuri. Quando perde il controllo, le pupille si stringono in fessure verticali.',{0:[238,122,-1],1:[518,115,-1],3:[1391,113,1]}],
 ['smagliature','Smagliature',3,'Basso ventre',7,'Sottili smagliature più chiare della pelle, visibili soprattutto con la luce di taglio.',{0:[192,443,-1],1:[530,431,-1]}],
 ['ombelico','Piercing all’ombelico',2,'Ombelico',8,'Una barretta sottile con una pietra chiara più grande in basso.',{0:[225,435,1]}],
 ['fossette','Back dimple piercing',2,'Fossette di Venere',-1,'Due piccoli diamanti incastonati in microdermal, uno per fossetta, ai lati del tribale lombare.',{2:[1020,436,1,909,436]}]
]
let angle=0,filter=0,hairDown=false
function photo(s){let k=s[4];if(s[0]==='occhi')return '<span aria-hidden="true" class="photo ocular"></span>';return '<span aria-hidden="true" class="photo'+(k===-2?' nasal':k===-1?' special':'')+'" style="--x:'+(k%3*50)+'%;--y:'+(Math.floor(k/3)*50)+'%"></span>'}
function render(){
 $('nav').innerHTML=categories.map((s,i)=>'<button data-category="'+i+'" aria-pressed="'+(i===filter)+'">'+s+'</button>').join('')
 $('#view').innerHTML=angles[angle]+'<small>0'+(angle+1)+' / 04</small>';figure.ariaLabel='Nadia, '+angles[angle].toLowerCase()
 if(angle!==2)hairDown=false
 const hair=$('#hair'), isBack=angle===2
 hair.hidden=!isBack
 hair.textContent=hairDown?'Capelli raccolti':'Capelli sciolti'
 hair.setAttribute('aria-pressed',String(hairDown))
 board.classList.toggle('hair-down',hairDown)
 document.body.classList.toggle('back-view',isBack)
 $('#hide').hidden=hairDown
 if(hairDown){
  figure.ariaLabel='Nadia di schiena, con i capelli neri sciolti fino al bordo inferiore dei glutei'
  svg.replaceChildren();marks.replaceChildren()
  return
 }

 const q=figure.getBoundingClientRect(),b=board.getBoundingClientRect(),scale=q.height/1024,cx=q.left-b.left+q.width/2
 figure.style.backgroundPosition='calc(50% + '+(768-centers[angle])*scale+'px) center'
 svg.replaceChildren();marks.replaceChildren()
 const small=b.width<520,gap=Math.min(b.width*.25,q.width*.47+19),outer=b.width>1000?30:0,cap=Math.min(168,b.width/2-gap-outer-9)
 marks.style.setProperty('--tile-w',Math.max(58,cap)+'px');marks.style.setProperty('--ring',small?'30px':'48px')
 let visible=signs.filter(s=>s[6][angle]&&(!filter||s[2]===filter))
 for(const side of [-1,1]){
  const list=visible.filter(s=>s[6][angle][2]===side).sort((a,z)=>a[6][angle][1]-z[6][angle][1])
  list.forEach((s,j)=>{
   const [px,py,_,otherX,otherY]=s[6][angle],x=cx+(px-centers[angle])*scale,y=q.top-b.top+py*scale
   const tile=document.createElement('button');tile.className='tile '+(side<0?'left':'');tile.dataset.id=s[0];tile.innerHTML=photo(s)+'<span>'+s[1]+'</span>'
   const near=gap+(j%2)*outer
   tile.style.left=(side<0?cx-near-Math.max(58,cap):cx+near)+'px';tile.style.top=b.height*(list.length===1?.46:.24+.50*j/(list.length-1))+'px';marks.append(tile)
   const image=tile.firstElementChild.getBoundingClientRect(),end=(side<0?image.right:image.left)-b.left,ey=(image.top+image.bottom)/2-b.top,elbow=end-side*9
   const line=document.createElementNS('http://www.w3.org/2000/svg','path');line.setAttribute('class','leader');line.setAttribute('d','M'+x+' '+y+' L'+elbow+' '+ey+' H'+end);svg.append(line)
   const elements=[line];function dot(x,y){const dot=document.createElementNS('http://www.w3.org/2000/svg','circle');dot.setAttribute('class','dot');dot.setAttribute('cx',x);dot.setAttribute('cy',y);svg.append(dot);elements.push(dot)}dot(x,y);if(otherX)dot(cx+(otherX-centers[angle])*scale,q.top-b.top+otherY*scale)
   function highlight(value){elements.forEach(n=>n.classList.toggle('on',value))}
   tile.addEventListener('pointerenter',()=>highlight(true));tile.addEventListener('pointerleave',()=>highlight(tile===document.activeElement));tile.addEventListener('focus',()=>highlight(true));tile.addEventListener('blur',()=>highlight(false))
  })
 }
}
function open(){if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
function detail(id){const s=signs.find(s=>s[0]===id);if(!s)return;dialog.dataset.kind='detail';$('#label').textContent=categories[s[2]];section.innerHTML='<div class="detail'+(id==='occhi'?' eye-detail':'')+'">'+(id==='occhi'?'<img class="eye-photo" src="occhi-gorgone.png" alt="Entrambi gli occhi castani di Nadia, con eyeliner nero e pupille verticali">':photo(s))+'<div><h2 id="modal-heading">'+s[1]+'</h2><span class="place">'+s[3]+'</span><p>'+s[5]+'</p></div></div>';open()}
function showIndex(category=0){dialog.dataset.kind='index';$('#label').textContent='Atlante dei segni';section.innerHTML='<h2 class="index-title" id="modal-heading">'+(category?categories[category]:'Indice')+'</h2>'+signs.filter(s=>!category||s[2]===category).map(s=>'<button class="row" data-id="'+s[0]+'">'+photo(s)+'<span>'+s[1]+'<small class="place">'+s[3]+'</small></span></button>').join('');open()}
$('#index').onclick=()=>showIndex()
$('#close').onclick=()=>dialog.close();let startedOutside=false
function outside(e){let r=dialog.getBoundingClientRect();return e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)}
dialog.addEventListener('pointerdown',e=>startedOutside=outside(e))
dialog.addEventListener('click',e=>{if(startedOutside&&outside(e))dialog.close();startedOutside=false})
dialog.addEventListener('pointercancel',()=>startedOutside=false)
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.id)detail(b.dataset.id);if(b.dataset.category){const chosen=+b.dataset.category;if(chosen&&!signs.some(s=>s[2]===chosen&&Object.keys(s[6]).length)){showIndex(chosen);return}filter=chosen;if(filter&&!signs.some(s=>s[2]===filter&&s[6][angle])){const ix=angles.findIndex((_,i)=>signs.some(s=>s[2]===filter&&s[6][i]));if(ix>=0)angle=ix}render();$('nav [data-category="'+filter+'"]').focus()}})
function turn(i){for(let j=0;j<4;j++){angle=(angle+i+4)%4;if(!filter||signs.some(s=>s[2]===filter&&s[6][angle]))break}render()}
$('#prev').onclick=()=>turn(-1);$('#next').onclick=()=>turn(1)
$('#hair').onclick=()=>{if(angle===2){hairDown=!hairDown;render()}}
$('#hide').onclick=()=>{const hide=board.classList.toggle('clean');$('#hide').textContent=hide?'Mostra segni':'Nascondi segni';$('#hide').ariaPressed=String(hide)}
document.addEventListener('keydown',e=>{if(!dialog.open&&['ArrowLeft','ArrowRight'].includes(e.key))turn(e.key==='ArrowRight'?1:-1)})
let down=null;board.addEventListener('pointerdown',e=>{down=e.target.closest('button')?null:e.clientX});board.addEventListener('pointerup',e=>{if(down!==null&&Math.abs(down-e.clientX)>36)turn(e.clientX<down?1:-1);down=null})
new ResizeObserver(render).observe(board);render()
function hash(){if(location.hash==='#occhi'){angle=0;filter=4;render();detail('occhi')}else if(location.hash==='#fossette'){angle=2;render();detail('fossette')}else if(location.hash==='#setto-nasale'){angle=0;filter=3;render();detail('setto-nasale')}}
window.addEventListener('hashchange',hash)
dialog.addEventListener('close',()=>{if(['#fossette','#setto-nasale','#occhi'].includes(location.hash))history.replaceState(null,'',location.pathname+location.search)})
hash()
