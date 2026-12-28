const $=s=>document.querySelector(s), cats=['Tutti','Tatuaggi','Piercing','Tracce','Mārij'], data=[
[1,'Serpente e rose','Coscia destra · lato esterno','Le spire del serpente nero si intrecciano a due rose rosso carminio, tra foglie e boccioli. È il tatuaggio più esteso di Yaz.'],
[1,'Gelsomino','Braccio sinistro · interno','Il ramo fiorito, disegnato a tratto sottile, richiama il significato del nome Yasmeen.'],
[1,'Zayn · زين','Braccio destro','Yaz ha scritto di suo pugno il nome del figlio in arabo. Sotto, la data di nascita di Sunny Zayn, 8 settembre 2020.'],
[1,'Scorpione','Basso ventre · sinistra','La pelle si è distesa durante la gravidanza, modificando il disegno dello scorpione.'],
[1,'Cedro del Libano','Caviglia destra','Un piccolo cedro stilizzato sul lato esterno della caviglia, appena sopra il malleolo destro.'],
[1,'Dylan','Coscia sinistra · interno','In alto, nella parte interna della coscia, Yaz porta la data del primo incontro con Dylan in cifre arabe orientali. Si sono conosciuti il 23 settembre 2015.'],
[1,'Munaẓẓim','Dalla nuca alla zona lombare','Il tatuaggio segue la colonna vertebrale e si apre sulle scapole. I nodi e le linee angolari affiancano le ramificazioni naturali del mārij. Durante l’accumulo, il pigmento nero acquista riflessi violetti e ramati senza emettere luce propria.'],
[2,'Nostril','Narice sinistra','Un sottile cerchietto dorato segue il profilo della narice.'],
[2,'Doppio helix','Orecchio destro','Due helix sulla cartilagine e tre fori al lobo. Yaz alterna piccoli cerchi e punti luce dorati.'],
[2,'Tre lobi','Orecchio sinistro','Tre fori lungo il lobo, con piccoli cerchi o punti luce dorati.'],
[2,'Ombelico','Addome','Una barretta curva con una piccola pietra trasparente.'],
[2,'Lingua','Centro della lingua','Una barretta verticale in titanio color argento.'],
[3,'Nocche','Dorso delle mani','Le piccole cicatrici lasciano traccia di colluttazioni e anni di lavoro sui motori. Le unghie sono corte.'],
[3,'Calli','Palmi','Le mani sono forti, con alcuni calli sui palmi.'],
[3,'Ustione','Avambraccio destro','Una piccola area di pelle più chiara resta visibile dove Yaz si è ustionata anni fa.'],
[3,'Cicatrice','Labbro inferiore','Una linea appena visibile, ricordo di una colluttazione con un ragazzo che si era rifiutato di pagarla.'],
[3,'Smagliature','Addome, fianchi e lati del seno','Dopo la gravidanza sono rimaste striature madreperlacee e una lieve lassità della pelle sotto l’ombelico.'],
[3,'Lentiggini','Spalle e dorso del naso','Durante l’estate le lentiggini diventano più evidenti.'],
[4,'Iridi','Occhi','Il verde nocciola si mescola a sfumature ambrate intorno alla pupilla. Durante la manifestazione del mārij, riflessi violetti e aranciati si sovrappongono al verde nocciola senza coprirlo.'],
[4,'Arabeschi','Clavicole e sterno','A riposo, sotto le clavicole si distinguono sottili volute color nocciola. Quando il mārij si attiva, la luce scorre verso lo sterno in sfumature di ametista, rosa e rame. Sono i punti in cui il mārij si avvicina alla superficie dell’Ha.'],
[4,'Ramificazioni','Dita, mani e avambracci','Sul dorso delle mani le linee si dividono in filamenti che raggiungono le dita. Fra polso e avambraccio, il violetto sfuma nel rame e nell’arancio caldo, con punte d’ambra.',null,12],
[4,'Nervature','Costato','Le ramificazioni lungo i fianchi ricordano nervature vegetali. Il disegno è diverso sui due lati. La luce può concentrarsi su pochi tratti, lasciando gli altri color nocciola.',null,16],
[4,'Asse dorsale','Scapole, colonna e nuca','Il tracciato naturale risale fino alla nuca e si apre verso le scapole. Il pigmento nero del Munaẓẓim riflette i colori del mārij. Le ramificazioni naturali che si estendono sulle scapole restano fioche come quelle sulle braccia.',null,6],
[3,'Neo','Guancia','Un piccolo neo sulla guancia.',null,7],
[1,'Baṣar','Davanti a entrambe le orecchie','Due tatuaggi speculari si aprono a ventaglio verso le tempie e gli zigomi. Da un punto nero partono sottili forme lanceolate, con piccoli nodi alle estremità. Nel pigmento è infusa l’energia che alimenta la stregoneria.'],
[1,'Due cuori','Polso destro · interno','Due cuori rosso carminio si sovrappongono sul lato interno del polso destro. Una Y e una D sono tatuate in nero, una per cuore, entro bordi punteggiati e piccoli riccioli.'],
[1,'Ibischi','Spalla destra · lato esterno','Una corolla di ibisco dai contorni rosso spento si apre sulla spalla destra. Fiori più piccoli, tra il rosso e il grigio, scendono lungo il lato esterno del braccio.'],
[1,'Monogramma Y · S · Z','Caviglia sinistra · lato esterno','Le iniziali Y, S e Z si intrecciano in un monogramma a inchiostro nero. In alto, un piccolo gruppo di fiori interrompe le volute.'],
[1,'Lotan','Gamba sinistra · coscia e polpaccio','Sette teste emergono all’esterno della coscia. Un unico corpo squamato si avvolge attorno alla gamba, passando davanti e dietro fino al polpaccio. Una linea sottile e piccoli rombi in rosso mattone segnano le spire.'],
[1,'You need a man to go to hell with','Clavicola destra · sotto l’osso','La scritta in corsivo sottile segue la curva della clavicola. Solo «man» e «hell» sono in rosso mattone. Intorno, le ramificazioni color nocciola del mārij a riposo.','Frase attribuita a Tuesday Weld, in epigrafe a <em>Wild at Heart</em> di Barry Gifford, da cui David Lynch ha tratto <em>Cuore selvaggio</em>.'],
[2,'Sternum / Cleavage Dermal','Centro dello sterno','Un piccolo punto luce incastonato nell’oro, tra le ramificazioni del mārij.'],
[2,'Nape Dermal','Nuca · ai lati della linea mediana','Due piccole sfere dorate, una a destra e una a sinistra del Munaẓẓim. Il disegno centrale resta libero.'],
[2,'Hip Surface','Fianco destro · sopra la linea dei pantaloni','Della barretta si vedono solo le due sfere dorate, disposte in diagonale lungo il fianco.']]
data[9][1]='Triplo foro'
const views=['Fronte','Lato sinistro','Dorso','Lato destro'],centers=[240,580,946,1305],
points=[
[[19,241,231],[2,147,306],[14,120,420],[7,250,112],[3,290,425],[20,374,516],[1,330,303],[5,256,536],[8,195,108],[9,283,108],[10,242,400],[11,240,129],[12,98,537],[13,361,551],[15,240,136],[16,226,434],[17,310,210],[18,220,95],[21,195,365],[23,266,114],[25,98,500],[26,155,223],[28,295,624],[29,211,219],[30,243,270],[32,184,433]],
[[7,528,112],[21,551,359],[12,552,545],[24,584,108],[1,603,303],[20,579,436],[9,602,108],[18,544,91],[17,618,222],[16,532,424],[15,530,134],[23,549,110],[27,596,891],[28,605,571]],
[[9,904,105],[6,947,290],[20,801,506],[22,957,184],[17,1031,208],[14,1065,409],[8,987,110],[12,1086,528],[28,900,678],[31,952,177]],
[[24,1306,108],[2,1285,314],[4,1275,891],[15,1360,135],[14,1300,426],[0,1310,608],[8,1290,108],[20,1332,535],[18,1347,90],[21,1342,362],[12,1330,546],[17,1269,217],[23,1341,109],[25,1322,498],[26,1271,226]]]
let v=0,f=0,mode=0
const dialog=$('dialog'),stage=$('#stage'),marks=$('#marks'),num=i=>String(i+1).padStart(2,'0')
function photo(i,big=false){
 if(i>=30&&i<=32)return '<span class="photo dermal dermal-'+(i-30)+'" role="img" aria-label="'+data[i][1]+' · '+data[i][2]+'"></span>'
 if(i===29)return '<span class="photo clavicle" role="img" aria-label="You need a man to go to hell with: corsivo sotto la clavicola destra, con man e hell in rosso tra i segni del mārij a riposo"></span>'
 if(i===28)return '<span class="photo lotan" role="img" aria-label="Lotan: sette teste e spire rosso mattone, viste frontale, laterale e posteriore della gamba sinistra"></span>'
 if(i===27)return '<span class="photo monogram" role="img" aria-label="Monogramma con le iniziali Y, S e Z sulla caviglia sinistra"></span>'
 if(i===26)return '<span class="photo hibiscus" role="img" aria-label="Tatuaggio di ibischi rossi e grigi sulla spalla destra"></span>'
 if(i===25)return '<span class="photo hearts" role="img" aria-label="Due cuori rossi con le iniziali Y e D"></span>'
 if(i===24)return '<span class="photo basar" role="img" aria-label="Baṣar, tatuaggio a ventaglio davanti all’orecchio"></span>'
 if(i===0)return '<span class="photo roses" role="img" aria-label="Serpente nero e due rose rosso carminio"></span>'
 let n=data[i][5]??i,x=n%4,y=Math.floor(n/4);if(i===6||data[i][0]===4)return marijPhoto(i);if(i===5)return '<span class="photo date" role="img" aria-label="٢٠١٥ · ٠٩ · ٢٣"></span>';return '<span class="photo" style="background-position:'+((x*102.5+1.25)/3.1)+'% '+((y*102.5+1.25)/4.125)+'%;'+'"></span>'}
function compare(){
 return '<div class="compare" role="group" aria-label="Manifestazione del mārij">'+['Quiescenza','Rifrazioni','Munaẓẓim'].map((name,i)=>'<button data-state="'+i+'" aria-pressed="'+(mode===i)+'">'+name+'</button>').join('')+'</div>'
}
function setMode(n){
 mode=n
 document.body.classList.toggle('lit',n>0)
 document.body.classList.toggle('soft',n===2)
 for(const b of document.querySelectorAll('[data-state]')) b.setAttribute('aria-pressed', Number(b.dataset.state)===mode)
}
function marijPhoto(i){
  const row=i===6?4:i-18
  return '<span class="photo refraction ' +(row===4?'spine':row===0?'iris':'')+ '" style="--row:'+row+'"></span>'
}
function render(){
$('nav').innerHTML=cats.map((c,i)=>'<button data-f="'+i+'" class="'+(f===i?'on':'')+'" aria-pressed="'+(f===i)+'">'+c+'</button>').join('')
$('#figure').dataset.view=v;$('#view').innerHTML=views[v]+'<small>'+num(v)+' / 04</small>'
$('#model').style.backgroundPosition='calc(50% + '+(768-centers[v])*stage.clientHeight/1024+'px) center'
const all=points[v].filter(([i])=>!f||data[i][0]===f)
marks.innerHTML='<svg aria-hidden="true"><g class="map-lines"></g><g class="map-dots"></g></svg>'
const w=stage.clientWidth,h=stage.clientHeight,width=stage.parentElement.clientWidth
if(h<110)return
const compact=width<640, roomy=width>=1050
const gap=Math.min(h*.218,width*.215),gutter=roomy?26:9
const available=width/2-gap-gutter
const tileWidth=Math.min(roomy?166:130,available)
const ring=Math.max(22,Math.min(roomy?51:41,h/8,tileWidth*.44))
const offset=roomy?Math.max(0,Math.min(64,available-tileWidth)):0
const limit=Math.min(compact?3:f?5:4,Math.max(1,Math.floor((h-24)/(Math.max(ring,32)+18))))
marks.style.setProperty('--ring',ring+'px')
marks.style.setProperty('--tile-w',Math.max(26,tileWidth)+'px')
const lines=marks.querySelector('.map-lines'),dots=marks.querySelector('.map-dots')
const preferred=[[29,18,26,30,3,32,28,25,2,9],[24,18,1,17,28,27,9,21],[31,6,22,17,28,14,20,9],[24,26,0,4,2,25,17,14]][v]
const priority=i=>preferred.includes(i)?preferred.indexOf(i):preferred.length
const ordered=f?all:[...all].sort((a,b)=>priority(a[0])-priority(b[0]))
const sides=[[],[]]
for(const p of ordered){
 const k=p[1]<centers[v]?0:1, j=(v%2===1&&sides[k].length>=limit)?1-k:k
 if(sides[j].length<limit)sides[j].push(p)
}
let active
function clear(){
 active?.forEach(el=>el.classList.remove('linked'))
 active=null
}
sides.forEach((items,k)=>{
 const side=k===0?-1:1
 items.sort((a,b)=>a[2]-b[2]).forEach(([i,c,d],j)=>{
  const x=w/2+(c-centers[v])*h/1024,y=d*h/1024
  const t=h*(items.length===1?.49:.19+.62*j/(items.length-1))
  const near=gap+(j%2)*offset
  const tile=document.createElement('button')
  tile.className='tile '+(side>0?'r':'')
  tile.setAttribute('aria-label',data[i][1])
  tile.dataset.id=i
  tile.innerHTML=photo(i)+'<span>'+data[i][1]+'</span>'
  tile.style.cssText=(side<0?'left':'right')+':'+(w/2-near-tileWidth)+'px;top:'+t+'px'
  marks.append(tile)
  const pin=document.createElementNS('http://www.w3.org/2000/svg','circle')
  pin.setAttribute('class','map-dot')
  pin.setAttribute('cx',x)
  pin.setAttribute('cy',y)
  pin.setAttribute('r','2.7')
  dots.append(pin)
  const pic=tile.querySelector('.photo').getBoundingClientRect(), box=marks.getBoundingClientRect()
  const end=(side<0?pic.right:pic.left)-box.left, ty=(pic.top+pic.height/2)-box.top
  const elbow=end-side*9
  const leader=document.createElementNS('http://www.w3.org/2000/svg','path')
  leader.setAttribute('class','leader')
  leader.setAttribute('fill','none')
  leader.setAttribute('d','M'+x+' '+y+' L'+elbow+' '+ty+' H'+end)
  lines.append(leader)
  const link=()=>{
   clear()
   active=[tile,pin,leader]
   active.forEach(el=>el.classList.add('linked'))
   lines.append(leader)
  }
  tile.addEventListener('pointerenter',link)
  tile.addEventListener('pointerleave',()=>{if(document.activeElement!==tile)clear()})
  tile.addEventListener('focus',link)
  tile.addEventListener('blur',clear)
  tile.addEventListener('click',clear)
 })
})
}
function turn(n){do{v=(v+n+4)%4}while(f&&!points[v].some(([i])=>data[i][0]==f));render()}
function show(i){
let [cat,name,place,desc,more]=data[i];$('#label').textContent=num(i)+' / '+cats[cat]
dialog.dataset.panel='detail'
dialog.setAttribute('aria-labelledby','detail-name')
$('section').innerHTML='<div class="detail-visual">'+photo(i)+'</div><div class="detail-copy"><h2 id="detail-name"'+(i===29?' class="detail-title-long"':'')+'>'+name+'</h2><small>'+place+'</small><p>'+desc+'</p>'+(more?'<p>'+more+'</p>':'')+((cat===4||i===6)?compare()+'<div class="note">Solo le linee del tatuaggio conservano riflessi intensi. Sulla pelle circostante e nelle iridi il mārij è appena visibile.</div>':'')+'</div>'
let z=$('section .photo');z.classList.add('zoom');{z.tabIndex=0;z.role='button';z.ariaLabel='Ingrandisci dettaglio';z.onclick=()=>{let big=z.classList.toggle('big'),n=data[i][5]??i;if(i===0||i===5||i===6||i===24||i===25||i===26||i===27||i===28||i===29||(i>=30&&i<=32)||cat===4)return;z.style.backgroundPosition=big&&i===23?'99.8% 22.55%':big?((n%4*205+52.5)/7.2)+'% '+((Math.floor(n/4)*205+52.5)/9.25)+'%':photoPos(n)};z.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')z.click()}}

dialog.showModal();dialog.scrollTop=0}
function photoPos(n){return ((n%4*102.5+1.25)/3.1)+'% '+((Math.floor(n/4)*102.5+1.25)/4.125)+'%'}
function index(){dialog.dataset.panel='index';dialog.setAttribute('aria-labelledby','label');$('#label').textContent='Indice / '+data.length+' dettagli';$('section').innerHTML=data.map(([c,n,p],i)=>'<button class="row" data-id="'+i+'">'+photo(i)+'<span><small>'+num(i)+' · '+p+'</small>'+n+'</span></button>').join('');dialog.showModal();dialog.scrollTop=0}
$('#list').onclick=index;$('#close').onclick=()=>dialog.close()
let downOutside=false
function outside(e){
 const r=dialog.getBoundingClientRect()
 return e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)
}
dialog.addEventListener('pointerdown',e=>{downOutside=e.isPrimary&&outside(e)})
dialog.addEventListener('pointercancel',()=>{downOutside=false})
dialog.addEventListener('click',e=>{if(downOutside&&outside(e))dialog.close();downOutside=false})
let start,ignore=0
stage.onpointerdown=e=>{start=e.clientX}
stage.onpointerup=e=>{if(start!=null&&Math.abs(e.clientX-start)>35){turn(e.clientX<start?1:-1);ignore=Date.now()+350}start=null}
document.onclick=e=>{let b=e.target.closest('button');if(!b||Date.now()<ignore)return;if(b.dataset.state!=null){setMode(+b.dataset.state);return}if(b.dataset.id!=null)show(+b.dataset.id);if(b.dataset.f!=null){f=+b.dataset.f;if(stage.classList.contains('clean'))$('#hide').click();if(f&&!points[v].some(([i])=>data[i][0]==f))turn(1);else render()}}
$('#next').onclick=()=>turn(1);$('#prev').onclick=()=>turn(-1)
$('#hide').onclick=e=>e.target.textContent=stage.classList.toggle('clean')?'Mostra segni　◎':'Nascondi segni　◉'
$('#modes').innerHTML=compare()
onkeydown=e=>{if(!dialog.open&&['ArrowLeft','ArrowRight'].includes(e.key))turn(e.key==='ArrowLeft'?-1:1)}
onresize=render;render()
if(typeof window!=='undefined'){
 const openDetail=()=>{if(location.hash==='#basar'){v=3;f=1;render();show(24)}else if(location.hash==='#due-cuori'){v=0;f=1;render();show(25)}else if(location.hash==='#ibischi'){v=3;f=1;render();show(26)}else if(location.hash==='#monogramma'){v=1;f=1;render();show(27)}else if(location.hash==='#lotan'){v=1;f=1;render();show(28)}else if(location.hash==='#clavicola'){v=0;f=1;render();show(29)}else if(location.hash==='#sternum-dermal'){v=0;f=2;render();show(30)}else if(location.hash==='#nape-dermal'){v=2;f=2;render();show(31)}else if(location.hash==='#hip-surface'){v=0;f=2;render();show(32)}}
 window.addEventListener('hashchange',openDetail)
 dialog.addEventListener('close',()=>{
  if(['#basar','#due-cuori','#ibischi','#monogramma','#lotan','#clavicola','#sternum-dermal','#nape-dermal','#hip-surface'].includes(location.hash)&&location.protocol!=='file:')history.replaceState(null,'',location.pathname+location.search)
 })
 openDetail()
}
