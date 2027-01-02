const SLV_SITE_ROOT = new URL('.', document.currentScript.src).pathname;
'use strict';
const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>Array.from(r.querySelectorAll(s));
const atlas=SLV_SITE_ROOT+'../alaric-talbot-atlante/';
const catalog={
 pouch:{name:'Portatabacco',model:'Swaine London',type:'Accessori',desc:'Portatabacco in pelle marrone scuro, con cuciture a contrasto e chiusura a scatto color ottone. All’interno, uno scomparto con zip e una taschina per le cartine. Le iniziali A.H.T. sono impresse nella pelle.',photos:[['pouch','Portatabacco chiuso'],['pouch-open','Portatabacco aperto']]},

 coat:{name:'Cappotto',model:'Officine Générale',type:'Capispalla',desc:'Cappotto monopetto in lana vergine color carbone, portato aperto sopra il girocollo.',point:[[.405,.285],null]},
 knit:{name:'Girocollo Lundy',model:'John Smedley',type:'Maglieria',desc:'Girocollo in merino extrafine blu navy. Dal collo sporge appena la T-shirt grigia.',point:[[.495,.342],[.495,.338]]},
 tee:{name:'T-shirt grigia',model:'Sunspel · Classic T-Shirt',type:'Strato base',desc:'T-shirt a girocollo in cotone Supima grigio mélange, sotto il maglione.',point:[[.485,.183],[.488,.173]]},
 jeans:{name:'Jeans neri',model:'AGOLDE · 90’s Straight',type:'Pantaloni',desc:'Jeans a gamba dritta in denim nero lavato.',point:[[.437,.695],[.431,.656]]},
 boots:{name:'Chelsea 8',model:'Crockett & Jones',type:'Calzature',desc:'Stivaletti Chelsea in vitello nero liscio, con elastico laterale e suola City.',point:[[.42,.959],[.42,.959]]},
 scarf:{name:'Sciarpa in cashmere',model:'Johnstons of Elgin',type:'Accessori',desc:'Sciarpa in puro cashmere grigio medio con frange, lasciata ricadere aperta lungo i revers.',point:[[.42,.28],null]},
 ring:{name:'Anello Talbot',model:'Stemma di famiglia',type:'Accessori',desc:'Anello a sigillo d’oro con lo stemma dei Talbot inciso sulla faccia.',point:[[.672,.553],[.681,.552]]},
 watch:{name:'Orologio Sinn',model:'Sinn · 104 St Sa I',type:'Accessori',desc:'Orologio con quadrante nero, indici chiari e cinturino in cordovan color tabacco.',point:[[.686,.499],[.696,.495]]},
 hair:{name:'Capelli',model:'Corti ai lati · Mossi sopra',type:'Cura personale',desc:'Capelli castano scuro, corti alle tempie e alla nuca, un po’ più lunghi sopra. Le ciocche mosse sono pettinate alla buona, con un leggero volume sul davanti.'},
 beard:{name:'Barba',model:'Rasatura pulita',type:'Cura personale',desc:'Guance e collo rasati. Resta appena un’ombra naturale lungo la mandibola e sopra il labbro.'},
 iphone:{name:'iPhone 18 Pro',model:'Apple · 512 GB',type:'Oggetti personali',desc:'Telefono protetto da una custodia in shell cordovan marrone scuro.'},
 hermes:{name:'Terre d’Hermès',model:'Hermès · Eau de toilette · 50 ml',type:'Profumo',desc:'Una fragranza agrumata e legnosa, con l’apertura amara del pompelmo e dell’arancia e il fondo asciutto di cedro.'}
};
const lookSlug=location.pathname.match(/\/look\/([^/]+)/)?.[1]||'chesterfield-e-denim';
const secondLook=lookSlug==='barbour-e-chino',thirdLook=lookSlug==='cappotto-navy-e-chukka',fourthLook=lookSlug==='barbour-e-denim-indaco',fifthLook=lookSlug==='bomber-e-denim-nero',sixthLook=lookSlug==='velluto-e-flanella',seventhLook=lookSlug==='cammello-e-blu-notte',eighthLook=lookSlug==='suede-e-velluto-muschio',ninthLook=lookSlug==='spigato-e-flanella',tenthLook=lookSlug==='spigato-grigio-e-bordeaux',eleventhLook=lookSlug==='blu-inchiostro-e-taupe',twelfthLook=lookSlug==='mogano-e-blu-inchiostro',thirteenthLook=lookSlug==='velluto-blu-notte-e-nero',fourteenthLook=lookSlug==='verde-bosco-e-seta-argento',fifteenthLook=lookSlug==='avorio-pietra-e-antracite';
Object.assign(catalog,{
 ivoryjacket:{name:'Giacca sartoriale',model:'Anderson & Sheppard',type:'Capispalla',desc:'Giacca sartoriale in lana, seta e lino color avorio pietra.',point:[[.362,.330],null]},
 espressoderby:{name:'Derby',model:'Crockett & Jones',type:'Calzature',desc:'Derby stringate in vitello brunito color marrone espresso.',point:[[.389,.948],[.423,.949]]},
 forestjacket:{name:'Giacca doppiopetto',model:'Edward Sexton · Su misura',type:'Capispalla',desc:'Giacca doppiopetto su misura in lana e seta opaca verde bosco, con revers a lancia.',point:[[.363,.329],null]},
 silversilk:{name:'Camicia argento',model:'Turnbull & Asser · Chelsea',type:'Camiceria',desc:'Camicia Chelsea su misura in crêpe di seta sandwashed, grigio argento opaco.',point:[[.490,.312],[.500,.314]]},
 foresttrousers:{name:'Pantaloni sartoriali',model:'Edward Sexton',type:'Pantaloni',desc:'Pantaloni in lana e seta opaca verde bosco, con pince e regolatori laterali.',point:[[.394,.637],[.395,.614]]},
 cavendish:{name:'Mocassini Cavendish',model:'Crockett & Jones',type:'Calzature',desc:'Mocassini con nappine in vitello nero.',point:[[.385,.951],[.329,.951]]},
 shelton:{name:'Giacca da smoking',model:'Tom Ford · Shelton',type:'Capispalla',desc:'Giacca monopetto da smoking in velluto blu notte, con revers a lancia.',point:[[.358,.330],null]},
 sergeshirt:{name:'Camicia nera',model:'Tom Ford · Serge Cotton & Silk',type:'Camiceria',desc:'Camicia in cotone e seta nero opaco, portata con il collo aperto.',point:[[.495,.317],[.501,.310]]},
 husbands:{name:'Pantaloni a vita alta',model:'Husbands Paris',type:'Pantaloni',desc:'Pantaloni sartoriali a vita alta in twill di lana nero, con piega stirata.',point:[[.386,.652],[.415,.637]]},
 hallam:{name:'Oxford Hallam',model:'Crockett & Jones',type:'Calzature',desc:'Oxford stringate a punta dritta in vitello nero lucido.',point:[[.386,.963],[.401,.959]]},
 mahogany:{name:'Cappotto',model:'Anderson & Sheppard',type:'Capispalla',desc:'Cappotto sartoriale monopetto in lana e cashmere color mogano scuro.',point:[[.333,.318],null]},
 navychelseashirt:{name:'Camicia blu',model:'Turnbull & Asser · Navy Twill Chelsea',type:'Camiceria',desc:'Camicia in twill di cotone opaco blu inchiostro, con colletto aperto.',point:[[.495,.308],[.501,.302]]},
 rotagrey:{name:'Pantaloni Rota',model:'Rota Sartorial',type:'Pantaloni',desc:'Pantaloni sartoriali in flanella di lana grigio medio, con pince e piega stirata.',point:[[.459,.632],[.421,.623]]},
 inkcoat:{name:'Cappotto',model:'Anderson & Sheppard',type:'Capispalla',desc:'Cappotto sartoriale monopetto in lana e cashmere blu inchiostro.',point:[[.605,.306],null]},
 claret:{name:'Girocollo',model:'John Smedley',type:'Maglieria',desc:'Girocollo in merino extrafine bordeaux claret.',point:[[.485,.298],[.492,.279]]},
 rotataupe:{name:'Pantaloni Rota',model:'Rota · Flanella taupe',type:'Pantaloni',desc:'Pantaloni sartoriali in flanella di lana color taupe pietra, con piega stirata.',point:[[.435,.630],[.414,.624]]},
 espressochelsea:{name:'Chelsea 8',model:'Crockett & Jones',type:'Calzature',desc:'Stivaletti Chelsea in vitello brunito color espresso, con elastico laterale.',point:[[.456,.953],[.398,.953]]},
 greyherringbone:{name:'Cappotto',model:'Drake’s · Grey Herringbone Raglan Coat',type:'Capispalla',desc:'Cappotto raglan in lana spigata grigia, con ampi revers.',point:[[.363,.333],null]},
 burgundylundy:{name:'Girocollo Lundy',model:'John Smedley',type:'Maglieria',desc:'Girocollo in merino extrafine bordeaux profondo.',point:[[.487,.296],[.504,.296]]},
 incotex:{name:'Pantaloni sartoriali',model:'Incotex',type:'Pantaloni',desc:'Pantaloni sartoriali in flanella di lana antracite, con pince e piega stirata.',point:[[.431,.621],[.394,.618]]},
 northcote:{name:'Stivaletti Northcote',model:'Crockett & Jones',type:'Calzature',desc:'Stivaletti Derby stringati in vitello nero.',point:[[.428,.952],[.320,.955]]},
 dunhill:{name:'Cappotto',model:'Dunhill',type:'Capispalla',desc:'Cappotto monopetto in lana vergine spigata, marrone scuro, con revers e tasche con pattina.',point:[[.605,.303],null]},
 navysmedley:{name:'Girocollo',model:'John Smedley',type:'Maglieria',desc:'Maglione a girocollo in merino extrafine blu notte.',point:[[.485,.287],[.494,.321]]},
 james:{name:'Pantaloni sartoriali',model:'Richard James',type:'Pantaloni',desc:'Pantaloni sartoriali in flanella di lana grigio antracite, con piega stirata.',point:[[.415,.607],[.427,.587]]},
 brownchelsea:{name:'Chelsea',model:'Crockett & Jones',type:'Calzature',desc:'Stivaletti Chelsea in vitello brunito testa di moro, con elastico laterale.',point:[[.389,.949],[.419,.955]]},
 suedebomber:{name:'Bomber in suede',model:'Brunello Cucinelli',type:'Capispalla',desc:'Bomber con cappuccio e zip, in suede e cashmere color marrone tabacco.',point:[[.352,.301],null]},
 sergio:{name:'Girocollo Sergio',model:'Loro Piana',type:'Maglieria',desc:'Maglione a girocollo in puro cashmere color crema toffee.',point:[[.474,.320],[.506,.325]]},
 moss:{name:'Pantaloni Rota',model:'Rota · Corduroy Sport',type:'Pantaloni',desc:'Pantaloni in velluto a coste verde muschio.',point:[[.392,.610],[.416,.610]]},
 newmarket:{name:'Chelsea Newmarket',model:'Edward Green',type:'Calzature',desc:'Stivaletti Chelsea in suede marrone visone, con elastico laterale.',point:[[.390,.958],[.420,.958]]},
 camel:{name:'Cappotto',model:'Edward Sexton · Camel Raglan',type:'Capispalla',desc:'Cappotto cammello in lana e cashmere, con maniche raglan e cintura in tessuto.',point:[[.339,.304],null]},
 windsor:{name:'Camicia blu notte',model:'Turnbull & Asser · Dark Navy Windsor',type:'Camiceria',desc:'Camicia in cotone opaco blu notte, con colletto Windsor portato aperto.',point:[[.519,.310],[.493,.320]]},
 rota:{name:'Pantaloni Rota',model:'Rota · Dark Grey Flannel',type:'Pantaloni',desc:'Pantaloni sartoriali in flanella antracite con pince e regolatori laterali.',point:[[.430,.583],[.422,.583]]},
 islay:{name:'Stivaletti Islay',model:'Crockett & Jones',type:'Calzature',desc:'Stivaletti brogue stringati in pelle marrone scuro.',point:[[.394,.948],[.409,.948]]},
 velvet:{name:'Blazer in velluto',model:'Drake’s · Field Games Blazer',type:'Capispalla',desc:'Blazer in velluto a coste di cotone verde oliva, con revers e tasche applicate.',point:[[.330,.302],null]},
 polo:{name:'Polo prugna',model:'Zegna · Su misura',type:'Maglieria',desc:'Polo a maniche lunghe su misura in cashmere spazzolato color prugna scuro.',point:[[.477,.301],[.561,.302]]},
 flannel:{name:'Pantaloni in flanella',model:'Drake’s · Single Pleat Trouser',type:'Pantaloni',desc:'Pantaloni in flanella di lana grigio carbone, con una pince per gamba e regolatori laterali.',point:[[.403,.594],[.478,.594]]},
 conistonleather:{name:'Stivaletti Coniston',model:'Crockett & Jones',type:'Calzature',desc:'Stivaletti Derby stringati in pelle Scotch Grain testa di moro.',point:[[.385,.951],[.462,.951]]},
 bomber:{name:'Bomber',model:'Private White V.C.',type:'Capispalla',desc:'Bomber in nylon tecnico nero fumo, con bordi in maglia e tasca con zip sulla manica.',point:[[.337,.295],null]},
 apcblack:{name:'Jeans neri',model:'A.P.C. · New Standard',type:'Pantaloni',desc:'Jeans a gamba dritta in denim nero lavato.',point:[[.443,.690],[.474,.690]]},
 crown:{name:'Sneakers',model:'Crown Northampton',type:'Calzature',desc:'Sneakers basse in suede grigio antracite, con suola tono su tono.',point:[[.390,.949],[.474,.949]]},
 anderson:{name:'Cintura',model:'Anderson’s',type:'Accessori',desc:'Cintura in vitello marrone scuro con fibbia rettangolare in metallo.',point:[[.502,.442],[.576,.442]]},
 agv:{name:'Casco',model:'AGV · K6 S White',type:'Accessori',desc:'Casco integrale bianco con visiera fotocromatica.',point:[[.250,.631],[.326,.631]]},
 whitetee:{name:'T-shirt bianca',model:'Sunspel · Classic T-Shirt',type:'Strato base',desc:'T-shirt in cotone Supima bianco naturale, appena visibile sotto il girocollo.',point:[[.487,.184],[.496,.184]]},
 indigo:{name:'Jeans indaco',model:'A.P.C. · New Standard',type:'Pantaloni',desc:'Jeans dritti in denim giapponese indaco scuro, con cuciture a contrasto.',point:[[.425,.664],[.440,.664]]},
 coniston:{name:'Stivaletti Coniston',model:'Crockett & Jones',type:'Calzature',desc:'Stivaletti stringati in rough-out suede marrone scuro.',point:[[.395,.943],[.429,.943]]},
 navycoat:{name:'Cappotto',model:'Officine Générale',type:'Capispalla',desc:'Cappotto monopetto in lana blu navy profondo, portato aperto sopra il girocollo.',point:[[.405,.285],null]},
 charcoal:{name:'Girocollo Lundy',model:'John Smedley',type:'Maglieria',desc:'Girocollo in merino extrafine color antracite. Dal collo sporge appena la T-shirt grigia.',point:[[.481,.324],[.495,.338]]},
 chukka:{name:'Chukka Chiltern',model:'Crockett & Jones',type:'Calzature',desc:'Chukka stringate in suede color tabacco scuro.',point:[[.42,.959],[.42,.959]]},
 barbour:{name:'Giacca Barbour',model:'Barbour · Classic Bedale',type:'Capispalla',desc:'Giacca in cotone cerato verde oliva, con colletto in velluto a coste marrone e tasche a soffietto.',point:[[.318,.331],null]},
 howlin:{name:'Maglione Shetland',model:'Howlin’ · Birth of the Cool',type:'Maglieria',desc:'Girocollo in lana Shetland spazzolata, grigio mélange.',point:[[.475,.292],[.495,.337]]},
 chino:{name:'Chino oliva',model:'Private White V.C.',type:'Pantaloni',desc:'Pantaloni a gamba dritta in twill di cotone color oliva grigio.',point:[[.431,.663],[.431,.663]]},
 stow:{name:'Stow Country Boots',model:'Tricker’s',type:'Calzature',desc:'Stivaletti stringati in vitello brunito color espresso, con dettagli brogue.',point:[[.415,.957],[.420,.957]]},
 navyscarf:{name:'Sciarpa in lambswool',model:'Johnstons of Elgin',type:'Accessori',desc:'Sciarpa in lana d’agnello blu navy, con frange, lasciata ricadere aperta sulla giacca.',point:[[.545,.413],null]}
});
if(secondLook||fourthLook){
 catalog.ring.point=[[.667,.559],[.688,.559]];
 catalog.watch.point=[[.677,.497],[.707,.497]];
}
if(fifthLook){
 catalog.tee.desc='T-shirt a girocollo in cotone Supima grigio mélange.';
 catalog.tee.point=[[.492,.307],[.570,.313]];
 catalog.ring.point=[[.685,.555],[.757,.555]];
 catalog.watch.point=[[.688,.496],[.747,.496]];
}
if(sixthLook){
 catalog.ring.point=[[.675,.557],[.739,.557]];
 catalog.watch.point=[[.691,.496],[.752,.496]];
}
if(seventhLook){
 catalog.ring.point=null;
 catalog.watch.point=[[.645,.445],[.688,.447]];
}
if(eighthLook){
 catalog.ring.point=[[.653,.559],[.689,.560]];
 catalog.watch.point=[[.662,.499],[.690,.499]];
}
if(ninthLook){
 catalog.ring.point=[[.693,.562],[.680,.558]];
 catalog.watch.point=[[.691,.501],[.700,.498]];
}
if(tenthLook){
 catalog.ring.point=[[.667,.552],[.591,.540]];
 catalog.watch.point=[[.679,.494],[.614,.476]];
}
if(eleventhLook){
 catalog.ring.point=[[.693,.558],[.344,.386]];
 catalog.watch.point=[[.694,.498],[.457,.373]];
}
if(twelfthLook){
 catalog.espressochelsea.point=[[.384,.952],[.426,.952]];
 catalog.anderson.point=[[.497,.429],[.505,.432]];
 catalog.ring.point=[[.565,.451],[.688,.556]];
 catalog.watch.point=[[.632,.420],[.699,.499]];
}
if(thirteenthLook){
 catalog.ring.point=[[.677,.566],[.487,.487]];
 catalog.watch.point=[[.697,.505],[.582,.447]];
}
if(fourteenthLook){
 catalog.ring.point=[[.544,.476],[.700,.559]];
 catalog.watch.point=[[.619,.439],[.704,.500]];
}
if(fifteenthLook){
 catalog.sergeshirt.point=[[.477,.293],[.497,.256]];
 catalog.rota.point=[[.397,.628],[.419,.624]];
 catalog.ring.point=[[.666,.553],[.454,.333]];
 catalog.watch.point=[[.679,.501],[.554,.347]];
}
const nye=lookSlug==='ivory-dinner-jacket';
const eveningPics=['giacca-aperta-oro.jpg','giacca-chiusa-oro.jpg'].map(file=>SLV_SITE_ROOT+'look/ivory-dinner-jacket/'+file);
if(nye){
 catalog.ring.point=[[.65,.56],[.65,.56]];
 catalog.watch.point=[[.635,.499],[.638,.500]];
 for(const [id,name,model,desc,point] of [
 ['indy','Giacca doppiopetto avorio','Henry Poole & Co. · Bespoke','Dinner jacket commissionata su misura a Henry Poole & Co., 15 Savile Row. Lana merino Super 150’s color avorio caldo, tessuta su commissione da Scabal secondo la tecnica Treasure Box: sottilissimi filamenti d’oro a 24 carati, intrecciati nella trama in micro-righe, affiorano in riflessi discreti quando la luce incide obliquamente sul tessuto. Doppiopetto 6×2, ampi revers a lancia nello stesso tessuto, bottoni in madreperla naturale tono su tono, tasche a doppio filetto e taschino a barchetta. Costruzione intelata, rifiniture a mano e fodera di seta champagne.',[[.39,.31],[.39,.31]]],
 ['marcella','Camicia da sera','Turnbull & Asser · Bespoke','Camicia su misura in popeline finissimo di cotone, bianco caldo tendente all’ecru, più chiaro della giacca. Davanti liscio, senza sparato né plissé, colletto semiaperto adatto al papillon, abbottonatura francese con piccoli bottoni in madreperla naturale avorio e polsini doppi per gemelli.',[[.47,.27],[.47,.27]]],
 ['tayton','Pantaloni da sera','Henry Poole & Co. · Bespoke','Pantaloni da sera su misura, della stessa commissione Henry Poole & Co. della giacca. Lana barathea nero profondo, vita alta, davanti liscio e regolatori laterali senza passanti. Gamba dritta leggermente affusolata, piega stirata, fondo senza risvolto. Lungo ciascuna cucitura esterna corre una singola banda di gros-grain nero, nella cui trama è intrecciato un sottilissimo filo d’oro a 24 carati, richiamo discreto al tessuto della giacca.',[[.4,.65],[.4,.65]]],
 ['alexny','Oxford Cap','John Lobb · Bespoke','Oxford realizzate su misura da John Lobb a St James’s Street, Londra. Vitello nero liscio, puntale diritto e allacciatura chiusa a cinque occhielli. Forma personale leggermente affusolata, lucidatura a specchio su punta e tallone, suola sottile in cuoio con guardolo cucito a mano e tacco basso.',[[.37,.93],[.37,.93]]],
 ['bowtie','Papillon','Turnbull & Asser · Black Barathea','Papillon classico a farfalla in pura seta barathea nera, dalla grana finissima e sobria. Seta tessuta nel Suffolk, confezione a mano nel Kent. Da annodare a mano, con fascia regolabile e pieghe naturalmente irregolari.',[[.49,.21],[.49,.21]]],
 ['silkny','Pochette','Rampley & Co. · Saint George & the Dragon','Fazzoletto da taschino in pura seta di gelso, 42 × 42 cm, stampato a Macclesfield con bordi arrotolati a mano. Riproduce San Giorgio e il drago di Pieter Paul Rubens (1606–1608, Museo del Prado), con il mantello rosso del santo, i toni dorati del cavallo e una cornice rosso-arancio. Ripiegato morbidamente nel taschino per lasciare emergere i colori caldi della stampa.',[[.58,.27],[.58,.27]]],
 ['linksny','Gemelli','Deakin & Francis · 18 ct','Gemelli a cuscino in oro giallo 18 carati, con inserto quadrangolare di madreperla bianca lavorata a piccoli rilievi geometrici a punta di diamante. Cornice bombata e lucidata, chiusura posteriore a bilanciere con meccanismo a molla. Indossati sui doppi polsini della camicia bespoke.',null]
 ]) catalog[id]={name,model,desc,point,type:['bowtie','silkny','linksny'].includes(id)?'Accessori':'Capi e strati'};
}
const shots=nye?eveningPics.map((src,i)=>({src,alt:i?'Alaric con la giacca avorio chiusa':'Alaric con la giacca avorio aperta'})):fifteenthLook?[
 {src:SLV_SITE_ROOT+'assets/con-giacca-avorio.webp?v=volto-alaric-dic19',alt:'Alaric con giacca avorio pietra, camicia nera, pantaloni antracite e Derby espresso'},
 {src:SLV_SITE_ROOT+'assets/senza-giacca-avorio.webp?v=volto-alaric-dic19',alt:'Alaric senza giacca, con camicia nera, pantaloni antracite e Derby espresso'}
]:fourteenthLook?[
 {src:SLV_SITE_ROOT+'assets/con-giacca-bosco.webp?v=volto-alaric-dic19',alt:'Alaric con completo doppiopetto verde bosco, camicia argento e mocassini Cavendish neri'},
 {src:SLV_SITE_ROOT+'assets/senza-giacca-bosco.webp?v=volto-alaric-dic19',alt:'Alaric senza giacca, con camicia argento, pantaloni verde bosco e mocassini Cavendish neri'}
]:thirteenthLook?[
 {src:SLV_SITE_ROOT+'assets/con-smoking-velluto.webp?v=volto-alaric-dic19',alt:'Alaric con giacca da smoking in velluto blu notte, camicia nera, pantaloni neri a vita alta e Oxford Hallam'},
 {src:SLV_SITE_ROOT+'assets/senza-smoking-velluto.webp?v=volto-alaric-dic19',alt:'Alaric senza giacca, con camicia nera, pantaloni neri a vita alta e Oxford Hallam'}
]:twelfthLook?[
 {src:SLV_SITE_ROOT+'assets/con-cappotto-mogano.webp?v=volto-alaric-dic19',alt:'Alaric con cappotto mogano, camicia blu inchiostro, flanella grigia e Chelsea espresso'},
 {src:SLV_SITE_ROOT+'assets/senza-cappotto-mogano.webp?v=volto-alaric-dic19',alt:'Alaric senza cappotto, con camicia blu inchiostro, flanella grigia e Chelsea espresso'}
]:eleventhLook?[
 {src:SLV_SITE_ROOT+'assets/con-cappotto-inchiostro.webp?v=volto-alaric-dic19',alt:'Alaric con cappotto blu inchiostro, girocollo bordeaux, flanella taupe e Chelsea espresso'},
 {src:SLV_SITE_ROOT+'assets/senza-cappotto-inchiostro.webp?v=volto-alaric-dic19',alt:'Alaric senza cappotto, con girocollo bordeaux, flanella taupe e Chelsea espresso'}
]:tenthLook?[
 {src:SLV_SITE_ROOT+'assets/con-cappotto-grigio.webp?v=volto-alaric-dic19',alt:'Alaric con cappotto spigato grigio, girocollo bordeaux, flanella antracite e Northcote neri'},
 {src:SLV_SITE_ROOT+'assets/senza-cappotto-grigio.webp?v=volto-alaric-dic19',alt:'Alaric senza cappotto, con girocollo bordeaux, flanella antracite e Northcote neri'}
]:ninthLook?[
 {src:SLV_SITE_ROOT+'assets/con-cappotto-spigato.webp?v=volto-alaric-dic19',alt:'Alaric con cappotto spigato marrone, girocollo blu notte, flanella antracite e Chelsea testa di moro'},
 {src:SLV_SITE_ROOT+'assets/senza-cappotto-spigato.webp?v=volto-alaric-dic19',alt:'Alaric senza cappotto, con girocollo blu notte, flanella antracite e Chelsea testa di moro'}
]:eighthLook?[
 {src:SLV_SITE_ROOT+'assets/con-bomber-suede.webp?v=volto-alaric-dic19',alt:'Alaric con bomber tabacco, cashmere crema, pantaloni verde muschio e Chelsea marroni'},
 {src:SLV_SITE_ROOT+'assets/senza-bomber-suede.webp?v=volto-alaric-dic19',alt:'Alaric senza bomber, con cashmere crema, pantaloni verde muschio e Chelsea marroni'}
]:seventhLook?[
 {src:SLV_SITE_ROOT+'assets/con-cappotto-cammello.webp?v=volto-alaric-dic19',alt:'Alaric con cappotto cammello, camicia blu notte, pantaloni antracite e stivaletti Islay'},
 {src:SLV_SITE_ROOT+'assets/senza-cappotto-cammello.webp?v=volto-alaric-dic19',alt:'Alaric senza cappotto, con camicia blu notte, pantaloni antracite e stivaletti Islay'}
]:sixthLook?[
 {src:SLV_SITE_ROOT+'assets/con-blazer-velluto.webp?v=volto-alaric-dic19',alt:'Alaric con blazer in velluto oliva, polo prugna, flanella carbone e Coniston testa di moro'},
 {src:SLV_SITE_ROOT+'assets/senza-blazer-velluto.webp?v=volto-alaric-dic19',alt:'Alaric senza blazer, con polo prugna, flanella carbone e Coniston testa di moro'}
]:fifthLook?[
 {src:SLV_SITE_ROOT+'assets/con-bomber.webp?v=volto-alaric-dic19',alt:'Alaric con bomber nero, T-shirt grigia, denim nero e casco bianco'},
 {src:SLV_SITE_ROOT+'assets/senza-bomber.webp?v=volto-alaric-dic19',alt:'Alaric senza bomber, con T-shirt grigia, denim nero e casco bianco'}
]:fourthLook?[
 {src:SLV_SITE_ROOT+'assets/indaco-con-giacca.webp?v=volto-alaric-dic19',alt:'Alaric con Barbour oliva, girocollo carbone, jeans indaco e stivaletti Coniston'},
 {src:SLV_SITE_ROOT+'assets/indaco-senza-giacca.webp?v=volto-alaric-dic19',alt:'Alaric senza Barbour, con girocollo carbone, jeans indaco e stivaletti Coniston'}
]:thirdLook?[
 {src:SLV_SITE_ROOT+'assets/navy-con-cappotto.webp?v=volto-alaric-dic19',alt:'Alaric con cappotto blu navy, girocollo antracite, jeans neri e chukka tabacco'},
 {src:SLV_SITE_ROOT+'assets/navy-senza-cappotto.webp?v=volto-alaric-dic19',alt:'Alaric senza cappotto, con girocollo antracite, jeans neri e chukka tabacco'}
]:secondLook?[
 {src:SLV_SITE_ROOT+'assets/barbour-con-giacca.webp?v=volto-alaric-dic19',alt:'Alaric con Barbour oliva, sciarpa navy, maglione grigio, chino e stivaletti espresso'},
 {src:SLV_SITE_ROOT+'assets/barbour-senza-giacca.webp?v=volto-alaric-dic19',alt:'Alaric senza giacca e sciarpa, con maglione grigio, chino e stivaletti espresso'}
]:[
 {src:SLV_SITE_ROOT+'assets/con-cappotto.webp?v=volto-alaric-dic19',alt:'Alaric con Chesterfield color carbone, sciarpa grigia, girocollo navy, jeans neri e Chelsea'},
 {src:SLV_SITE_ROOT+'assets/senza-cappotto.webp?v=volto-alaric-dic19',alt:'Alaric senza cappotto e sciarpa, con girocollo navy, jeans neri e Chelsea'}
];
const left=nye?['indy','marcella','tayton','alexny']:fifteenthLook?['ivoryjacket','sergeshirt','rota','espressoderby']:fourteenthLook?['forestjacket','silversilk','foresttrousers','cavendish']:thirteenthLook?['shelton','sergeshirt','husbands','hallam']:twelfthLook?['mahogany','navychelseashirt','rotagrey','espressochelsea']:eleventhLook?['inkcoat','claret','rotataupe','espressochelsea']:tenthLook?['greyherringbone','burgundylundy','incotex','northcote']:ninthLook?['dunhill','navysmedley','james','brownchelsea']:eighthLook?['suedebomber','sergio','moss','newmarket']:seventhLook?['camel','windsor','rota','islay']:sixthLook?['velvet','polo','flannel','conistonleather']:fifthLook?['bomber','tee','apcblack','crown']:fourthLook?['barbour','charcoal','whitetee','indigo','coniston']:thirdLook?['navycoat','charcoal','tee','jeans','chukka']:secondLook?['barbour','howlin','chino','stow','navyscarf']:['coat','knit','tee','jeans','boots','scarf'],right=nye?['bowtie','silkny','linksny','ring','watch']:twelfthLook?['ring','watch','anderson','pouch']:fifthLook?['ring','watch','anderson','agv','pouch']:['ring','watch','pouch'];
const refreshedFigureAnchors={"con-cappotto.webp":{"coat":[0.375,0.29],"scarf":[0.525,0.29],"tee":[0.486,0.198],"jeans":[0.506,0.779]},"senza-cappotto.webp":{"ring":[0.67,0.548],"watch":[0.666,0.494]},"senza-bomber.webp":{"ring":[0.67,0.533],"watch":[0.708,0.487],"anderson":[0.528,0.443],"apcblack":[0.44,0.69]},"senza-blazer-velluto.webp":{"ring":[0.681,0.552],"watch":[0.705,0.495]},"senza-bomber-suede.webp":{"ring":[0.66,0.55],"watch":[0.673,0.496]},"con-cappotto-spigato.webp":{"james":[0.508,0.721]},"con-cappotto-grigio.webp":{"incotex":[0.513,0.67]},"con-cappotto-inchiostro.webp":{"rotataupe":[0.465,0.64]},"con-cappotto-mogano.webp":{"rotagrey":[0.492,0.679]},"senza-giacca-avorio.webp":{"ring":[0.484,0.378],"watch":[0.548,0.351]}};
const pinNames={ivoryjacket:'Giacca',foresttrousers:'Pantaloni',cavendish:'Mocassini',incotex:'Pantaloni',northcote:'Northcote',james:'Pantaloni',suedebomber:'Bomber',newmarket:'Chelsea',velvet:'Blazer',flannel:'Flanella',scarf:'Sciarpa',navyscarf:'Sciarpa',barbour:'Giacca',howlin:'Maglione',stow:'Stivaletti Stow'};
const labels={silversilk:'Turnbull & Asser',forestjacket:'Edward Sexton',cavendish:'Cavendish',sergeshirt:'Tom Ford',navychelseashirt:'Turnbull & Asser',greyherringbone:'Drake’s',moss:'Corduroy Sport',camel:'Edward Sexton',windsor:'Turnbull & Asser',rota:'Flanella antracite',velvet:'Drake’s',flannel:'Drake’s',polo:'Zegna',ring:'Stemma di famiglia',watch:'104 St Sa I',tee:'Sunspel',apcblack:'A.P.C.',agv:'AGV K6 S',whitetee:'Sunspel',indigo:'A.P.C.',jeans:'AGOLDE',barbour:'Classic Bedale',howlin:'Howlin’'};
const fig=q('#figure'),board=q('.board'),lines=q('#leaders'),dialog=q('#dialog'),detail=q('#detail'),ns='http://www.w3.org/2000/svg';
let view=0,active=null,last=null;
function E(tag,cls,label){const el=document.createElement(tag);if(cls)el.className=cls;if(label)el.textContent=label;return el}
function makePin(id){
 const g=catalog[id],b=E('button','pin');b.type='button';b.dataset.item=id;
 const thumb=E('span','thumb'),im=E('img');im.src=id==='pouch'?SLV_SITE_ROOT+'assets/pouch-thumb.webp':SLV_SITE_ROOT+'assets/'+(id==='indy'?'indy-doppiopetto-20270102.png':id==='silkny'?'rampley-rubens-20270102.jpg':id==='marcella'?'camicia-bespoke-20270102.png':id==='tayton'?'pantaloni-bespoke-20270102.png':id==='alexny'?'john-lobb-oxford-bespoke-20270102.png':id==='bowtie'?'papillon-barath-ecru-20270102.png':id==='linksny'?'deakin-francis-gemelli-20270102.png':(nye&&id==='hair')?'hair-ivory-dinner-20270102.png':(nye&&id==='beard')?'beard-ivory-dinner-20270102.png':id+'.webp')+(id==='ring'?'?v=stemma-talbot':'');im.alt='';thumb.append(im);
 b.title=[pinNames[id]||g.name,labels[id]||g.model].join(' · ');
 b.append(thumb,E('span','label',pinNames[id]||g.name),E('span','caption',labels[id]||g.model));
 b.addEventListener('pointerenter',()=>selectLine(id)); b.addEventListener('pointerleave',()=>selectLine(document.activeElement===b?id:null));
 b.addEventListener('focus',()=>selectLine(id));b.addEventListener('blur',()=>selectLine(null));return b
}
function selectView(next){
 view=next;active=null;fig.src=shots[view].src;fig.alt=shots[view].alt;
 qa('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.view)===view)));
 for(const [id,items] of [['left',left],['right',right]])q('#'+id).replaceChildren(...items.filter(k=>!catalog[k].point||catalog[k].point[view]).map(makePin));
 draw();
}
function selectLine(id){active=id;draw()}
function draw(){
 lines.replaceChildren();if(!active||innerWidth<=640)return;
 const btn=q('.pin[data-item="'+active+'"] .thumb'),point=refreshedFigureAnchors[shots[view].src.split('?')[0].split('/').at(-1)]?.[active]??catalog[active]?.point?.[view];if(!point||!btn)return;
 const b=board.getBoundingClientRect(),f=fig.getBoundingClientRect(),r=btn.getBoundingClientRect(),scale=Math.min(f.width/552,f.height/887),fw=552*scale,fh=887*scale;
 const x=f.left-b.left-1+(f.width-fw)/2+point[0]*fw,y=f.top-b.top-1+(f.height-fh)/2+point[1]*fh;
 const sx=r.left-b.left-1+r.width/2,sy=r.top-b.top-1+r.height/2,dx=x-sx,dy=y-sy,len=Math.hypot(dx,dy)||1;
 const path=document.createElementNS(ns,'path'),dot=document.createElementNS(ns,'circle');
 path.setAttribute('d','M'+(sx+dx*r.width/2/len)+' '+(sy+dy*r.height/2/len)+' L'+x+' '+y);
 dot.setAttribute('cx',x);dot.setAttribute('cy',y);dot.setAttribute('r','3');lines.append(path,dot);
}
function display(trigger,item){
 last=trigger;active=null;draw();detail.replaceChildren();
 q('#detail-title').textContent=item?catalog[item].name:'Archivio look';
 if(!item){for(const [name,path] of [['Chesterfield e denim','chesterfield-e-denim'],['Barbour e chino','barbour-e-chino'],['Cappotto navy e chukka','cappotto-navy-e-chukka'],['Barbour e denim indaco','barbour-e-denim-indaco'],['Bomber e denim nero','bomber-e-denim-nero'],['Velluto e flanella','velluto-e-flanella'],['Cammello e blu notte','cammello-e-blu-notte'],['Suede e velluto muschio','suede-e-velluto-muschio'],['Spigato e flanella','spigato-e-flanella'],['Spigato grigio e bordeaux','spigato-grigio-e-bordeaux'],['Blu inchiostro e taupe','blu-inchiostro-e-taupe'],['Mogano e blu inchiostro','mogano-e-blu-inchiostro'],['Velluto blu notte e nero','velluto-blu-notte-e-nero'],['Verde bosco e seta argento','verde-bosco-e-seta-argento'],['Avorio pietra e antracite','avorio-pietra-e-antracite'],['Ivory Dinner Jacket','ivory-dinner-jacket']]){const a=E('a','archive-link',name);a.href=SLV_SITE_ROOT+'look/'+path+'/';if(path===lookSlug)a.setAttribute('aria-current','page');detail.append(a)}}
 else{
  const c=catalog[item],wrap=E('div','detail-grid'),img=E('img'),copy=E('div');
  img.src=SLV_SITE_ROOT+'assets/'+(item==='indy'?'indy-doppiopetto-20270102.png':item==='silkny'?'rampley-rubens-20270102.jpg':item==='marcella'?'camicia-bespoke-20270102.png':item==='tayton'?'pantaloni-bespoke-20270102.png':item==='alexny'?'john-lobb-oxford-bespoke-20270102.png':item==='bowtie'?'papillon-barath-ecru-20270102.png':item==='linksny'?'deakin-francis-gemelli-20270102.png':(nye&&item==='hair')?'hair-ivory-dinner-20270102.png':(nye&&item==='beard')?'beard-ivory-dinner-20270102.png':item+'.webp')+(item==='ring'?'?v=stemma-talbot':'');img.alt=c.name;
  copy.append(E('p','model',c.model),E('p','desc',c.desc));if(item==='indy'||item==='tayton'||item==='silkny'){
   wrap.classList.add('pouch-detail');
   const photos=E('div','pouch-photos');photos.style.gridTemplateColumns='1fr 1fr';
   for(const [file,caption] of (item==='indy'?[['indy-doppiopetto-20270102.png','La giacca'],['indy-trama-oro-scabal-20270102.png','Dettaglio della trama e dei riflessi oro']]:item==='silkny'?[['rampley-rubens-20270102.jpg','La stampa integrale'],['rampley-rubens-taschino-20270102.png','La pochette ripiegata nel taschino']]:[['pantaloni-bespoke-20270102.png','I pantaloni'],['pantaloni-grosgrain-oro-20270102.png','Dettaglio della banda di gros-grain e del filo d’oro']])){
    const link=E('a');link.href=SLV_SITE_ROOT+'assets/'+file;link.target='_blank';link.rel='noopener noreferrer';link.style.display='block';link.style.textDecoration='none';link.style.color='inherit';
    const photo=E('img');photo.src=link.href;photo.alt=caption;photo.style.aspectRatio='1';photo.style.height='auto';
    const label=E('span','model',caption);label.style.display='block';label.style.fontSize='12px';label.style.margin='6px 0 0';
    link.append(photo,label);photos.append(link)
   }
   wrap.append(copy,photos)
  }else if(c.photos){
   wrap.classList.add('pouch-detail');
   const photos=E('div','pouch-photos');
   for(const [key,alt] of c.photos){const photo=E('img');photo.src=SLV_SITE_ROOT+'assets/'+key+'.webp';photo.alt=alt;photos.append(photo)}
   wrap.append(copy,photos)
  }else wrap.append(img,copy);
  detail.append(wrap)
 }
 if(!dialog.open)dialog.showModal();q('.close',dialog).focus();
}
document.addEventListener('click',e=>{
 const item=e.target.closest('button[data-item]');if(item){display(item,item.dataset.item);return}
 const switcher=e.target.closest('button[data-view]');if(switcher)selectView(Number(switcher.dataset.view));
});
q('#archive').addEventListener('click',e=>display(e.currentTarget,null));
q('.close',dialog).addEventListener('click',()=>dialog.close());
let outerStart=false;
function onBackdrop(e){const r=dialog.getBoundingClientRect();return e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)}
dialog.addEventListener('pointerdown',e=>{outerStart=onBackdrop(e)});
dialog.addEventListener('click',e=>{if(outerStart&&onBackdrop(e))dialog.close();outerStart=false});
dialog.addEventListener('close',()=>last?.focus());
new ResizeObserver(draw).observe(board);fig.addEventListener('load',draw);
selectView(0);
