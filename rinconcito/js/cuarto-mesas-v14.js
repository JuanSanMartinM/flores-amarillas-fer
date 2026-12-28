// Superficies libres para decorar, y recuerdos ilustrados de Fer y Dani.
const ROOM14_TABLES={
 mesaRedonda14:{n:'Mesa redonda vacía',s:1.06,box:'-71 -68 142 136',d:'<ellipse cy="51" rx="44" ry="6" fill="#75553b24"/><path d="M-33 -11L-42 47Q-38 52-32 49L-23 -11ZM33 -11L42 47Q38 52 32 49L23 -11Z" fill="#956744"/><path d="M-5 -8L-7 42H7L5 -8Z" fill="#a37450"/><ellipse cy="-12" rx="51" ry="13" fill="#9c6e4b"/><ellipse cy="-18" rx="51" ry="13" fill="#d0a67e"/><ellipse cy="-19" rx="44" ry="9" fill="none" stroke="#b88d67" stroke-width="1.4"/>'},
 mesaCentro14:{n:'Mesa de centro vacía',s:1.13,box:'-92 -68 184 136',d:'<ellipse cy="50" rx="77" ry="7" fill="#75553b24"/><path d="M-64 2L-67 48H-57L-48 2ZM64 2L67 48H57L48 2Z" fill="#956744"/><path d="M-46 2L-48 34H-40L-35 2ZM46 2L48 34H40L35 2Z" fill="#9f7856"/><rect x="-79" y="-3" width="158" height="12" rx="5" fill="#ad8059"/><path d="M-76 -4L-63 -21Q-60 -24-54 -24H54Q60 -24 63 -21L76 -4Q79 0 73 0H-73Q-79 0-76 -4Z" fill="#d8b58e"/><path d="M-57 -13Q-23 -17 12 -12T57 -13" stroke="#b58d6b" stroke-width="1.4" fill="none"/>'},
 mesaEscritorio14:{n:'Escritorio vacío',s:1.15,box:'-90 -76 180 154',d:'<ellipse cy="58" rx="73" ry="7" fill="#75553b24"/><path d="M-67 -23H-56V54H-67ZM56 -23H67V54H56Z" fill="#956744"/><path d="M-59 29H59V34H-59Z" fill="#ba8e68"/><rect x="23" y="-22" width="35" height="30" rx="2" fill="#b9916d"/><path d="M24 -7H57" stroke="#8e6b50" stroke-width="1.3"/><path d="M36 -15H45M36 0H45" stroke="#f7ead6" stroke-width="3" stroke-linecap="round"/><path d="M-75 -31L-65 -44H65L75 -31V-23H-75Z" fill="#c2946c"/><path d="M-75 -31L-65 -44H65L75 -31Z" fill="#dfbd95"/><path d="M-61 -37H59" stroke="#c09a76" stroke-width="1.5"/>'},
 mesaAuxiliar14:{n:'Mesa auxiliar vacía',s:1.02,box:'-65 -84 130 152',d:'<ellipse cy="56" rx="36" ry="6" fill="#75553b24"/><path d="M-34 -34L-38 52H-30L-24 -34ZM34 -34L38 52H30L24 -34Z" fill="#89634c"/><path d="M-34 32H34V40H-34Z" fill="#bb9b7e"/><ellipse cy="32" rx="33" ry="7" fill="#d2b69a"/><ellipse cy="-33" rx="43" ry="11" fill="#9c7459"/><ellipse cy="-39" rx="43" ry="11" fill="#dfc1a5"/><ellipse cy="-40" rx="36" ry="6" fill="none" stroke="#bc9a79" stroke-width="1.3"/>'},
 mesaConsola14:{n:'Consola vacía',s:1.10,box:'-96 -75 192 152',d:'<ellipse cy="55" rx="83" ry="6" fill="#75553b24"/><path d="M-77 -27H-67V53H-77ZM67 -27H77V53H67Z" fill="#9d795d"/><path d="M-69 32H69V39H-69Z" fill="#c7a183"/><rect x="-79" y="-31" width="158" height="22" rx="3" fill="#d4b394"/><path d="M-72 -26H-26V-14H-72ZM-23 -26H23V-14H-23ZM26 -26H72V-14H26Z" fill="#e5c9aa" stroke="#b38e70" stroke-width="1"/><path d="M-52 -20H-46M-3 -20H3M46 -20H52" stroke="#9b7652" stroke-width="2.8" stroke-linecap="round"/><path d="M-86 -36L-78 -47H78L86 -36V-29H-86Z" fill="#b68f6d"/><path d="M-86 -36L-78 -47H78L86 -36Z" fill="#ebd1b1"/>'}
};
for(const [k,v] of Object.entries(ROOM14_TABLES))COSAS[k]={...v,c:'mueble',mesa:true};
const ROOM14_PHOTOS=[
 ['Nuestra noche de fiesta','Fiesta','img/polaroids/recuerdo-1.webp'],
 ['Nuestras sudaderas','Sudaderas','img/polaroids/recuerdo-2.webp'],
 ['Contigo me río así','La risa','img/polaroids/recuerdo-3.webp'],
 ['Entre calabazas','Calabazas','img/polaroids/recuerdo-4.webp'],
 ['Un beso en Six Flags','Six Flags','img/polaroids/recuerdo-5.webp'],
 ['Una noche de lucha libre','Luchas','img/polaroids/recuerdo-6.webp'],
 ['Nuestros disfraces','Disfraces','img/polaroids/recuerdo-7.webp'],
 ['Una fotito juntos','Mezclilla','img/polaroids/recuerdo-8.webp'],
 ['De compras contigo','De compras','img/polaroids/recuerdo-9.webp'],
 ['Un besito y matcha','Matcha','img/polaroids/recuerdo-10.webp']
];
function roomPhoto14(i,x,y,w,h){return '<image href="'+ROOM14_PHOTOS[i][2]+'" xlink:href="'+ROOM14_PHOTOS[i][2]+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMid slice"/>'}
function roomGarland14(start){return '<path d="M-88 -26Q0 0 88 -26" fill="none" stroke="#9a6238" stroke-width="2.5"/>'+[[-68,-19,-6],[-34,-13,4],[0,-11,-4],[34,-13,7],[68,-19,-5]].map(([x,y,r],i)=>'<g transform="translate('+x+' '+y+') rotate('+r+')"><rect x="-15" y="0" width="30" height="36" rx="1.8" fill="#fffdf6" stroke="#c7ad91" stroke-width=".7"/>'+roomPhoto14(start+i,-12,3,24,24)+'<rect x="-2.7" y="-5" width="5.4" height="9" rx="1" fill="#c89e77"/></g>').join('')}
Object.assign(COSAS.polaroids,{n:'Nuestras Polaroids',t:'polaroids',box:'-94 -60 188 112',d:roomGarland14(0)});
COSAS.polaroids2_14={n:'Más Polaroids',c:'pared',alto:1,s:1.2,t:'polaroids',box:'-94 -60 188 112',d:roomGarland14(5)};
ROOM14_PHOTOS.forEach((p,i)=>{COSAS['fotoMarco14_'+i]={n:'Foto · '+p[1],c:'recuerdos',s:.67,t:'polaroids',foto:i,box:'-48 -60 96 109',d:'<ellipse cx="0" cy="37" rx="31" ry="5" fill="#76583d26"/><path d="M8 9L24 36H8Z" fill="#947051"/><rect x="-28" y="-36" width="56" height="69" rx="3.5" fill="#b18b68" stroke="#966d4e" stroke-width="1.5"/><rect x="-24" y="-32" width="48" height="61" rx="1.4" fill="#fff9ea"/>'+roomPhoto14(i,-20.5,-28.5,41,41)+'<path d="M-13 20H13" stroke="#c9b49b" stroke-width="1" opacity=".6"/>'}});
// Las superficies nunca cubren los objetos decorativos al seleccionarlas. Misma capa para muebles de cada tipo.
function roomOrder14(items){
 const explicit=items.filter(o=>Number.isFinite(o.z));
 if(!explicit.length)return [...items.filter(o=>COSAS[o.k]?.piso),...items.filter(o=>COSAS[o.k]?.mesa&&!COSAS[o.k]?.piso),...items.filter(o=>!COSAS[o.k]?.piso&&!COSAS[o.k]?.mesa)];
 const hi=Math.max(0,...explicit.map(o=>o.z)),lo=Math.min(0,...explicit.map(o=>o.z));
 return items.map((o,i)=>({o,i,z:Number.isFinite(o.z)?o.z:COSAS[o.k]?.piso?lo-2*items.length+i:COSAS[o.k]?.mesa?lo-items.length+i:hi+i+1})).sort((a,b)=>a.z-b.z||a.i-b.i).map(v=>v.o);
}
const roomZone14=o=>o.x<0?0:o.x<366?1:2;
function roomLayer14(items,id,dir){
 const ordered=roomOrder14(items),i=ordered.findIndex(o=>o.id===id);if(i<0)return items;
 let j=i+dir;while(j>=0&&j<ordered.length&&roomZone14(ordered[j])!==roomZone14(ordered[i]))j+=dir;
 if(j<0||j>=ordered.length)return items;
 [ordered[i],ordered[j]]=[ordered[j],ordered[i]];
 return ordered.map((o,z)=>({...o,z}));
}
function RoomLayers14({R,zona,selected,move,choose,close}){
 const list=roomOrder14(R.c).filter(o=>roomZone14(o)===zona).reverse();
 return html`<div className="room12-veil" onClick=${e=>{if(e.target===e.currentTarget)close()}}><section className="room12-sheet" role="dialog" aria-modal="true" aria-label="Capas del cuartito"><div className="room12-head"><h2>Capas</h2><button onClick=${close}>Cerrar</button></div><p className="room14-layer-note">De adelante hacia atrás. Toca una pieza para seleccionarla.</p><div className="room14-layer-list">${list.length?list.map((o,i)=>html`<div className="room14-layer-row" key=${o.id}><button className="room14-layer-name" aria-pressed=${selected===o.id} onClick=${()=>choose(o.id)}><svg viewBox="-100 -100 200 200" dangerouslySetInnerHTML=${{__html:roomObject12(o,'layers14_'+o.id+'_')}}></svg><span>${o.k==='monitoCreado14'?(o.creation?.gender==='dani'?'Dani':'Fer'):COSAS[o.k].n}</span></button><button aria-label=${'Adelantar '+COSAS[o.k].n} disabled=${i===0} onClick=${()=>move(o.id,1)}>Adelante</button><button aria-label=${'Retrasar '+COSAS[o.k].n} disabled=${i===list.length-1} onClick=${()=>move(o.id,-1)}>Atrás</button></div>`):html`<p>Todavía no tienes piezas en este espacio.</p>`}</div></section></div>`;
}
function RoomPolaroids14({remember,close}){
 const initial=COSAS[remember]?.foto;
 const [current,Current]=useState(Number.isInteger(initial)?initial:null);
 return html`<div className="room12-veil" onClick=${e=>{if(e.target===e.currentTarget)close()}}><section className="room12-sheet room14-photos" role="dialog" aria-modal="true" aria-label="Nuestros recuerdos"><div className="room12-head"><h2>Nosotros dos</h2><button onClick=${close}>Cerrar</button></div>
 ${current===null?html`<div className="room14-photo-grid">${ROOM14_PHOTOS.map(([name,short,src],i)=>html`<button key=${src} className="room14-photo" aria-label=${'Ver '+name} onClick=${()=>Current(i)}><img src=${src} alt=${'Fer y Dani: '+name}/><span>${name}</span></button>`)}</div>`:html`<figure className="room14-photo-large"><img src=${ROOM14_PHOTOS[current][2]} alt=${'Fer y Dani: '+ROOM14_PHOTOS[current][0]}/><figcaption>${ROOM14_PHOTOS[current][0]}</figcaption></figure><div className="room14-photo-nav"><button aria-label="Recuerdo anterior" onClick=${()=>Current((current+ROOM14_PHOTOS.length-1)%ROOM14_PHOTOS.length)}>Anterior</button><button onClick=${()=>Current(null)}>Ver todas</button><button aria-label="Recuerdo siguiente" onClick=${()=>Current((current+1)%ROOM14_PHOTOS.length)}>Siguiente</button></div>`}
 </section></div>`;
}

// Una creación se guarda como receta inmutable en el propio cuarto (sin imágenes base64).
// El mismo dibujo se usa tanto en el juego, como en la bandeja y en cada cuarto guardado.
COSAS.ramoCreado14={n:'Mi ramo',c:'creaciones',s:.9,t:'creacion',box:'-75 -94 150 160',d:'<path d="M-20 4H20L15 47H-15Z" fill="#c5a17e"/>'};
COSAS.monitoCreado14={n:'Mi personaje',c:'creaciones',s:1.05,t:'creacion',box:'-65 -94 130 160',d:'<ellipse cx="0" cy="-24" rx="17" ry="21" fill="#ddb891"/>'};
function roomCreation14(o,prefix){
 if(o.k==='ramoCreado14'){
  return '<g transform="translate(-58 -79) scale(.36)">'+renderBouquet8(restoreBouquet8(o.creation),prefix,'',false,true)+'</g>';
 }
 if(o.k==='monitoCreado14'){
  return '<g transform="translate(-49 -88) scale(.327)">'+d14Scene(d12Valid(o.creation))+'</g>';
 }
 return null;
}
function roomCreationSnapshot14(k,data){
 return JSON.parse(JSON.stringify(k==='ramoCreado14'?restoreBouquet8(data):d12Valid(data)));
}
function roomMakeCreation14(k,data,id,x=180,y=290){
 const creation=roomCreationSnapshot14(k,data);
 return {id,k,x,y,s:COSAS[k].s,f:1,creation};
}
function roomRead14(){const r=guarda.lee('cuarto',null);return r&&Array.isArray(r.c)?r:{c:CUARTO.map(o=>({...o}))};}
function roomStoreCreation14(k,data){
 try{
  if(!['ramoCreado14','monitoCreado14'].includes(k))return false;
  const room=roomRead14(),id=Math.max(0,...room.c.map(o=>+o.id||0))+1,x=k==='monitoCreado14'?(data.gender==='dani'?223:137):180;
  const item=roomMakeCreation14(k,data,id,x,k==='ramoCreado14'?275:290);
  localStorage.setItem('fer-cuarto',JSON.stringify({...room,c:[...room.c,item]}));return true;
 }catch{return false;}
}
function roomPlaceLook17(look){
 try{
  const room=roomRead14(),creation=roomCreationSnapshot14('monitoCreado14',look),items=[...room.c];
  const at=items.findIndex(o=>o.k==='monitoCreado14'&&(o.creation?.gender||'fer')===creation.gender);
  if(at>=0)items[at]={...items[at],creation};
  else items.push(roomMakeCreation14('monitoCreado14',creation,Math.max(0,...items.map(o=>+o.id||0))+1,creation.gender==='dani'?223:137,290));
  return d17Write('cuarto',{...room,c:items});
 }catch{return false;}
}
function roomStorePair14(fer,dani){
 try{
  const room=roomRead14();let items=[...room.c],id=Math.max(0,...items.map(o=>+o.id||0));
  for(const [gender,look,x] of [['fer',fer,137],['dani',dani,223]]){
   const creation=roomCreationSnapshot14('monitoCreado14',{...look,gender});
   const at=items.findIndex(o=>o.k==='monitoCreado14'&&(o.creation?.gender||'fer')===gender);
   if(at>=0)items[at]={...items[at],creation};
   else items.push(roomMakeCreation14('monitoCreado14',creation,++id,x,290));
  }
  return d17Write('cuarto',{...room,c:items});
 }catch{return false;}
}
function roomCreations14(){
 const bouquets=albumSeguro8(guarda.lee('ramo-v8-album',[]));
 const looks=guarda.lee('vestir12-album',[]);
 const fer=d12Valid({...guarda.lee('vestir12-look',null),gender:'fer'});
 const dani=d12Valid({...D14_DANI_INITIAL,...guarda.lee('vestir12-look-dani',null),gender:'dani'});
 return [
 {key:'actual-fer',k:'monitoCreado14',data:fer,name:'Fer actual'},
 {key:'actual-dani',k:'monitoCreado14',data:dani,name:'Dani actual'},
 ...bouquets.map((a,i)=>({key:'ramo-'+i,k:'ramoCreado14',data:a.data,name:'Ramo '+(bouquets.length-i)})),
 ...(Array.isArray(looks)?looks.filter(a=>a?.data).slice(0,20).map((a,i)=>({key:'look-'+i,k:'monitoCreado14',data:d12Valid(a.data),name:(a.data.gender==='dani'?'Dani':'Fer')+' · look '+(i+1)})):[])
 ];
}
