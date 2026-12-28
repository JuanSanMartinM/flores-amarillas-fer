/* Fer y Dani: editor de personajes. Todo se guarda en este dispositivo.
   Claves: vestir12-look (Fer), vestir12-look-dani, vestir12-album. */
const D12_INITIAL={gender:'fer',skin:1,hair:0,hairTone:0,eyes:0,eyeStyle:0,brows:0,mouth:0,marks:0,beard:0,build:1,top:1,bottom:4,dress:-1,shoes:12,bag:-1,glasses:-1,jewel:-1,wrist:-1,hairExtra:-1,prop:-1,lip:false,back:0,topTint:0,bottomTint:0,dressTint:0,shoeTint:0,outer:-1,outerTint:0,topPrint:0,bottomPrint:0,dressPrint:0};
const D12_SKIN=['Marfil','Clara','Dorada','Canela','Morena'];
const D17_HAIRNAMES=['Chocolate','Negro','Castaño','Cobrizo','Rubio','Ciruela','Azul','Plata'];
const D17_EYENAMES=['Café','Oscuros','Miel','Verdes','Azules'];
const D12_BACK=[['Papel crema','#f4ebd9'],['Rosa polvo','#edd4d2'],['Salvia','#dce3d3'],['Azul niebla','#d5e3ed'],['Chocolate','#c7a691'],['Lavanda','#dfd7e8'],['Noche estrellada','#1c2c63'],['Arena de lucha','#5b2338'],['Escritorio','#2a3040']];
const D17_PART={top:'top',outer:'outer',bottom:'bottom',dress:'dress',shoes:'shoes'};
const D17_OPTIONAL=['outer','bag','glasses','jewel','wrist','hairExtra','prop'];
const d17Slot=k=>k==='hairExtra'?'head':k;

// Deja cualquier look guardado (de esta o de versiones anteriores) en un estado válido.
function d12Valid(raw){
 const gender=raw?.gender==='dani'?'dani':'fer',base=gender==='dani'?D14_DANI_INITIAL:D12_INITIAL,cat=D17_CAT[gender];
 const r={...base,...(raw||{}),gender};
 if(raw&&raw.tint)for(const k of ['topTint','bottomTint','dressTint'])if(raw[k]===undefined)r[k]=raw.tint;
 const num=(k,max)=>{r[k]=clamp(Number.isInteger(r[k])?r[k]:base[k],0,max)};
 num('skin',4);num('hair',cat.hair.length-1);num('hairTone',7);num('eyes',4);num('eyeStyle',2);num('brows',2);num('mouth',4);num('marks',3);num('beard',3);num('build',2);num('back',D12_BACK.length-1);
 for(const k of ['topTint','bottomTint','dressTint','shoeTint','outerTint'])num(k,D13_COLORS.length-1);
 for(const k of ['topPrint','bottomPrint','dressPrint'])num(k,D18_PRINTS.length-1);
 for(const k of ['top','bottom','shoes'])if(!cat[k].some(([id])=>id===r[k]))r[k]=base[k];
 if(!cat.dress.some(([id])=>id===r.dress))r.dress=-1;
 for(const k of D17_OPTIONAL)if(!cat[d17Slot(k)].some(([id])=>id===r[k]))r[k]=-1;
 r.lip=!!r.lip;delete r.tint;return r;
}
// Escribe y vuelve a leer para confirmar que de verdad quedó guardado.
function d17Write(key,value){try{const text=JSON.stringify(value);localStorage.setItem('fer-'+key,text);return localStorage.getItem('fer-'+key)===text}catch{return false}}
function d17Backdrop(n){
 if(n===6)return [[40,30,7],[250,60,9],[70,120,4],[265,190,5],[30,230,5],[230,10,4],[110,0,3],[275,300,4],[25,340,3]].map(([x,y,r])=>d13Star(x,y,r,'#ffe9a3')).join('')+d13C(252,36,24,'#fff1c1','none',0,.25);
 if(n===7)return d13R(-10,300,320,170,0,'#8a3050','none',0)+d13L('M-10 250H310M-10 282H310M-10 314H310','#e8d3a0',5,.55)+[[30,0],[150,-20],[270,0]].map(([x,y])=>d13P('M'+x+' '+y+'L'+(x-55)+' 300H'+(x+55)+'Z','#fff3d0','none',0,'opacity=".08"')).join('');
 if(n===8)return d13R(8,30,112,76,8,'#161a26','#59607a',4)+d13L('M22 48h40M30 62h62M30 76h46M22 90h30','#5fe0a8',4,.8)+d13R(190,34,88,70,8,'#f6ecd8','#59607a',4)+d13C(216,60,12,'#f2889f')+d13R(232,66,26,26,3,'#8fb4d6','none',0)+d13R(-10,396,320,70,0,'#6b4c3c','none',0);
 return '';
}
function DressModel12({d,mini=false}){
 const safe=d12Valid(d);
 return html`<div className=${'d12-model d13-model '+(mini?'d12-mini':'')} style=${{backgroundColor:D12_BACK[safe.back][1]}} role="img" aria-label=${'Look de '+(safe.gender==='dani'?'Dani':'Fer')}><svg viewBox="0 -20 300 480" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" dangerouslySetInnerHTML=${{__html:d14Scene(safe)+''}}></svg>${safe.back>5&&html`<svg className="d17-back" viewBox="0 -20 300 480" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" dangerouslySetInnerHTML=${{__html:d17Backdrop(safe.back)}}></svg>`}</div>`
}
function DressThumb13({part,n,d}){const x=d14Thumbnail(part,n,d);return html`<svg className="d13-thumb" viewBox=${x.box} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" dangerouslySetInnerHTML=${{__html:x.art}}></svg>`}
function Vestir12(){
 const [fer,DF]=useState(()=>d12Valid({...guarda.lee('vestir12-look',null),gender:'fer'})),[dani,DD]=useState(()=>d12Valid({...guarda.lee('vestir12-look-dani',null),gender:'dani'})),[role,Role]=useState('fer'),[tab,T]=useState('face'),[part,P]=useState('top'),[album,A]=useState(()=>{const a=guarda.lee('vestir12-album',[]);return Array.isArray(a)?a.filter(v=>v&&v.data).slice(0,30):[]}),[notice,N]=useState('');
 const d=role==='dani'?dani:fer,D=role==='dani'?DD:DF,cat=D17_CAT[role],name=role==='dani'?'Dani':'Fer';
 const toRoom=look=>{const v=d12Valid(look),ok=roomPlaceLook17(v);N(ok?(v.gender==='dani'?'Dani ya está en el cuartito':'Fer ya está en el cuartito'):'No se pudo guardar en el cuartito');if(ok){vibra(12);ASMR.toca('hoja',{vol:.18})}};
 const both=()=>{const ok=roomStorePair14(fer,dani);N(ok?'Fer y Dani ya están en su cuartito':'No se pudo guardar en el cuartito');if(ok)vibra(14)};
 const recover=look=>{const v=d12Valid(look);(v.gender==='dani'?DD:DF)(v);Role(v.gender);T('face');N('Look recuperado')};
 const change=(k,v)=>{D(p=>d12Valid({...p,[k]:v,...(['top','bottom','topTint','bottomTint','topPrint','bottomPrint'].includes(k)?{dress:-1}:{})}));vibra(6);ASMR.toca('hoja',{vol:.13,vel:rnd(.92,1.08)})};
 // Cada cambio se guarda solo, sin tener que tocar nada.
 useEffect(()=>{d17Write('vestir12-look',fer)},[fer]);useEffect(()=>{d17Write('vestir12-look-dani',dani)},[dani]);
 useEffect(()=>{if(!notice)return;const t=setTimeout(()=>N(''),2800);return()=>clearTimeout(t)},[notice]);
 const random=()=>{const r=n=>Math.floor(Math.random()*n),one=list=>list[r(list.length)][0],maybe=(list,p)=>Math.random()<p?one(list):-1;
  D(p=>d12Valid({...p,hair:r(cat.hair.length),top:one(cat.top),bottom:one(cat.bottom),dress:Math.random()<.35?one(cat.dress):-1,shoes:one(cat.shoes),outer:maybe(cat.outer,.35),outerTint:Math.random()<.4?r(D13_COLORS.length):0,topPrint:Math.random()<.3?r(D18_PRINTS.length):0,bottomPrint:Math.random()<.15?r(D18_PRINTS.length):0,dressPrint:Math.random()<.2?r(D18_PRINTS.length):0,glasses:maybe(cat.glasses,.35),hairExtra:maybe(cat.head,.4),jewel:maybe(cat.jewel,.5),wrist:maybe(cat.wrist,.4),bag:maybe(cat.bag,.4),prop:maybe(cat.prop,.6),mouth:r(5),back:r(D12_BACK.length),topTint:Math.random()<.3?r(D13_COLORS.length):0,bottomTint:Math.random()<.3?r(D13_COLORS.length):0,dressTint:0,shoeTint:0}));vibra(12);ASMR.toca('hoja',{vol:.18})};
 const save=()=>{const a=[{id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),data:{...d12Valid(d)}},...album].slice(0,30);if(d17Write('vestir12-album',a)){A(a);N('Look de '+name+' guardado');T('album');vibra(14)}else N('No se pudo guardar. Revisa que Safari no esté en modo privado.')};
 const erase=id=>{const list=album.filter(x=>x.id!==id);if(d17Write('vestir12-album',list))A(list);else N('No se pudo borrar')};
 const tile=(part,n,label,k,active)=>html`<button key=${k+n} className="d12-tile" aria-pressed=${active} onClick=${()=>change(k,d[k]===n&&(k==='dress'||D17_OPTIONAL.includes(k))?-1:n)}><${DressThumb13} part=${part} n=${n} d=${d}/><span>${label}</span></button>`;
 const tiles=(k,slot=k)=>html`<div className="d12-grid">${cat[slot].map(([n,label])=>tile(D17_PART[k]||slot,n,label,k,d[k]===n&&(k==='dress'||!['top','bottom'].includes(k)||d.dress<0)))}</div>`;
 const chips=(k,names)=>html`<div className="d17-chips">${names.map((n,i)=>html`<button key=${k+i} aria-pressed=${d[k]===i} onClick=${()=>change(k,i)}>${n}</button>`)}</div>`;
 const dots=(k,names,colors)=>html`<div className="d17-dots" role="group">${names.map((n,i)=>html`<button key=${k+i} aria-label=${n} title=${n} aria-pressed=${d[k]===i} style=${{background:colors[i]}} onClick=${()=>change(k,i)}></button>`)}</div>`;
 const tint=k=>dots(k,D13_COLOR_NAMES,D13_COLORS.map(c=>c?c[0]:'conic-gradient(#f2a9b8,#f6e8cf,#8db4d8,#f2a9b8)'));
 const prints=k=>html`<div className="d17-chips d18-prints" aria-label="Estampado">${D18_PRINTS.map((n,i)=>html`<button key=${k+i} aria-pressed=${d[k]===i} onClick=${()=>change(k,i)}>${n}</button>`)}</div>`;
 const clothes=[['top','Arriba','topTint','topPrint'],['outer','Encima','outerTint'],['bottom','Abajo','bottomTint','bottomPrint'],['dress','Conjuntos','dressTint','dressPrint'],['shoes','Zapatos','shoeTint']];
 const [,partName,partTint,partPrint]=clothes.find(c=>c[0]===part);
 const faces=(k,names)=>html`<div className="d12-grid">${names.map((n,i)=>html`<button key=${k+i} className="d12-tile" aria-pressed=${d[k]===i} onClick=${()=>change(k,i)}><${DressThumb13} part="face" n=${i} d=${{...d,[k]:i}}/><span>${n}</span></button>`)}</div>`;
 const panels={
  face:()=>html`<div><h3>Piel</h3>${dots('skin',D12_SKIN,D13_SKINS.map(c=>c[0]))}<h3>Color de ojos</h3>${dots('eyes',D17_EYENAMES,D13_EYECOL)}${role==='fer'&&html`<div><h3>Forma de ojos</h3>${faces('eyeStyle',['Grandes','Suaves','Sin pestañas'])}</div>`}<h3>Cejas</h3>${faces('brows',role==='fer'?['Naturales','Finas','Marcadas']:['Pobladas','Rectas','Intensas'])}<h3>Expresión</h3>${faces('mouth',role==='fer'?['Feliz','Tierna','Besito','Guiño','Risa']:['Feliz','Tranquilo','Besito','Lengüita','Risa'])}<h3>Detalles</h3>${chips('marks',['Sin detalles','Pecas','Lunar en la boca','Lunar en la mejilla'])}${role==='dani'?html`<div><h3>Barba</h3>${faces('beard',['Sin barba','Sombra','Candado','Barba'])}</div>`:html`<div className="d17-chips"><button aria-pressed=${d.lip} onClick=${()=>change('lip',!d.lip)}>Maquillaje</button></div>`}<h3>Complexión</h3>${chips('build',['Delgada','Media','Ancha'])}</div>`,
  hair:()=>html`<div><h3>Peinado</h3><div className="d12-grid">${cat.hair.map((n,i)=>html`<button key=${'h'+i} className="d12-tile" aria-pressed=${d.hair===i} onClick=${()=>change('hair',i)}><${DressThumb13} part="heads" n=${i} d=${d}/><span>${n}</span></button>`)}</div><h3>Color de cabello</h3>${dots('hairTone',D17_HAIRNAMES,D13_HAIRCOL.map(c=>c[1]))}</div>`,
  clothes:()=>html`<div><h3>Para cada plan</h3><div className="d12-tabs d14-plans">${[['Playa',role==='dani'?8:16,14],['Pijama',11,15],['Gym',role==='dani'?9:17,12],['Salir',role==='dani'?10:18,role==='dani'?13:14]].map(([n,look,shoe])=>html`<button key=${n} aria-pressed=${d.dress===look} onClick=${()=>{D(p=>d12Valid({...p,dress:look,shoes:shoe,outer:-1,dressPrint:0}));vibra(6)}}>${n}</button>`)}</div><div className="d17-chips d18-parts">${clothes.map(([k,n])=>html`<button key=${k} aria-pressed=${part===k} onClick=${()=>P(k)}>${n}</button>`)}</div><h3>${partName} <small>${cat[part].length} prendas</small></h3>${part==='outer'&&html`<p className="d12-note">Toca de nuevo para quitar.</p>`}<h4>Color</h4>${tint(partTint)}${partPrint&&html`<div><h4>Estampado</h4>${prints(partPrint)}</div>`}${tiles(part)}</div>`,
  access:()=>html`<div><p className="d12-note">Toca de nuevo para quitar.</p><h3>${role==='dani'?'Mis herramientas':'Mis herramientas de diseño'}</h3>${tiles('prop')}<h3>Bolsas</h3>${tiles('bag')}<h3>Lentes</h3>${tiles('glasses')}<h3>En la cabeza</h3>${tiles('hairExtra','head')}<h3>${role==='dani'?'En el cuello':'Joyería'}</h3>${tiles('jewel')}<h3>En la muñeca</h3>${tiles('wrist')}</div>`,
  album:()=>html`<div><h3>Looks guardados</h3><div className="d12-album">${album.length?album.map(a=>html`<article key=${a.id}><button onClick=${()=>recover(a.data)}><${DressModel12} d=${d12Valid(a.data)} mini=${true}/><span className="d14-album-label">${a.data.gender==='dani'?'Dani':'Fer'}</span></button><button className="d14-add" onClick=${()=>toRoom(a.data)}>Al cuartito</button><button onClick=${()=>erase(a.id)}>Borrar</button></article>`):html`<p>Todavía no hay looks. Arma uno y toca Guardar look.</p>`}</div></div>`
 };
 return html`<div className="d12-game"><div className="d12-title"><div className="d14-roles" role="group" aria-label="A quién vestir"><button aria-pressed=${role==='fer'} onClick=${()=>{Role('fer');N('')}}>Fer</button><button aria-pressed=${role==='dani'} onClick=${()=>{Role('dani');N('')}}>Dani</button></div><button onClick=${random}>Sorpréndeme</button></div><div className="d12-work"><div className="d12-stage"><${DressModel12} d=${d}/>${dots('back',D12_BACK.map(b=>b[0]),D12_BACK.map(b=>b[1]))}</div><div className="d12-controls"><div className="d12-tabs d17-tabs">${[['face','Cara'],['hair','Cabello'],['clothes','Ropa'],['access','Accesorios'],['album','Mis looks']].map(([k,n])=>html`<button key=${k} aria-pressed=${tab===k} onClick=${()=>T(k)}>${n}</button>`)}</div><div className="d13-catalog">${panels[tab]()}</div></div></div><div className="d12-foot d14-foot"><button onClick=${()=>{D(d12Valid({gender:role}));N('Empezamos de nuevo')}}>Reiniciar</button><button className="d12-save" onClick=${save}>Guardar look</button><button onClick=${()=>toRoom(d)}>Al cuartito</button><button className="d14-pair" onClick=${both}>Llevar a los dos</button></div>${notice&&html`<div className="d12-notice" role="status">${notice}</div>`}</div>`
}
function DressGift12(){return html`<div className="d12-gift d13-doll-mode"><${Vestir12}/></div>`}
