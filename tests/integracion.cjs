const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..'), dir = path.join(root, 'rinconcito');
const doc = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const tags = [...doc.matchAll(/<script(?:\s+src="([^"]+)")?>(.*?)<\/script>/gs)];
function boot(search = '?preview', hash = '', haptics = [], initial={}, reactive=false) {
  const noop = () => {}, storage = new Map(Object.entries(initial)); let tick=0, cursor=0;const hooks=[]; const mockMath=Object.create(Math);
  const React = {
    createElement: (type, props, ...children) => ({type, props, children}),
    useState: initial => {if(!reactive)return [typeof initial==='function'?initial():initial,noop];const i=cursor++;if(!(i in hooks))hooks[i]=typeof initial==='function'?initial():initial;return [hooks[i],v=>{hooks[i]=typeof v==='function'?v(hooks[i]):v}]},
    useRef: value => {if(!reactive)return {current:value};const i=cursor++;return hooks[i]||(hooks[i]={current:value})}, useEffect: noop, useLayoutEffect: noop,
    useMemo: fn => fn()
  };
  const c = vm.createContext({
    console, React, ReactDOM:{createRoot:()=>({render:noop})},
    document:{documentElement:{style:{setProperty:noop},classList:{add:noop}},body:{style:{}},addEventListener:noop,getElementById:()=>({}),querySelectorAll:()=>[]},
    navigator:{userAgent:'Test',vibrate:n=>haptics.push(n)}, HTMLInputElement:function(){}, Date, Math:mockMath, URLSearchParams, 
    location:{search,hash}, localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},
    addEventListener:noop, removeEventListener:noop, matchMedia:()=>({matches:false}), 
    performance:{now:()=>tick+=150}, setTimeout:noop, clearTimeout:noop, setInterval:noop, clearInterval:noop, scrollTo:noop
  });
  c.window=c;
  for (const [_,src,inline] of tags) {
    if(src) {
      const f=path.resolve(dir,src.split('?')[0]);
      assert(fs.existsSync(f),'Recurso ausente: '+src);
      if (/[\\/]lib[\\/]react(?:-dom)?\.js$/.test(f)) continue; // hooks y render simulado
      vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});
    } else if(inline.trim()) vm.runInContext(inline,c);
  }
  c.render=expr=>{cursor=0;return vm.runInContext(expr,c)};c.storage=storage;return c;
}
const ev=(c,expr)=>vm.runInContext(expr,c);
const c=boot('?preview','#aqui');
assert.equal(ev(c,'AQUI_ESTOY_ACTIVO'),false);
assert.equal(ev(c,'CAL.length'),7);
assert.equal(ev(c,'Object.keys(TEMPORADAS).length'),12);
assert.equal(ev(c,'Object.keys(COSAS).length'),103);
assert.equal(ev(c,'ZONAS.length'),3);
assert.equal(ev(c,'typeof Cuarto'), 'function');
assert.equal(ev(c,'typeof Estilo10'),'undefined');
assert.equal(ev(c,'typeof Libro9'),'function');
assert.equal(ev(c,'TEL_DANI'),'');
assert.equal(ev(c,'temporadaDe(Date.UTC(2026,11,31,5,59))'),'navidad'); // en CDMX aún es 30/dic
assert.equal(ev(c,'temporadaDe(Date.UTC(2026,11,31,6))'),'anio');
assert.equal(ev(c,'temporadaDe(Date.UTC(2027,9,9,12))'),'nuestro');
assert.equal(ev(c,'temporadaDe(Date.UTC(2027,10,2,12))'),'muertos');
const page=ev(c,'Rinconcito()');
const contains=(node,test)=>node&&typeof node==='object'&&(Array.isArray(node)?node.some(x=>contains(x,test)):test(node)||contains(node.children,test));
assert(contains(page,n=>typeof n.type==='function'&&n.type.name==='Inicio'),'Ruta directa a apartado desactivado vuelve al inicio');
assert(!contains(page,n=>typeof n.type==='function'&&n.type.name==='AquiEstoy'));
const home=ev(c,'Inicio({ajustes(){},salir(){}})');
assert(!contains(home,n=>n.props?.className==='aq-entra'),'No hay botón de acompañamiento');
assert(contains(home,n=>n.props?.className==='temp11'),'Entrada al cuartito de temporada');
const room=ev(c,'Cuarto()');
assert(contains(room,n=>n.props?.className==='zonas11'),'Selector de tres espacios');
const d=boot('?preview&temporada=muertos');
assert.equal(ev(d,'temporada()'),'muertos');
assert(fs.existsSync(path.join(dir,'audio/ugh.m4a')));
console.log('Integración: carga de scripts, recursos, ruta desactivada, siete regalos, doce temporadas, 103 objetos y tres zonas: OK');

// Día 25: la constelación usa el motor magnético v3, no el molino de perlas.
assert.deepEqual(Array.from(ev(c,'ORBIT_GIFT_MODES.map(m=>m[1])')),['orbita','magnet','cascada','cuerdas']);
assert.equal(ev(c,"CAL[1][1]"),'orbita');
const panel=ev(c,'OrbitGift7()');
assert(contains(panel,n=>n.props?.className==='gift7-modes orbit-tabs'));
const magUi=ev(c,'JuegoSensorial({a:ORBIT_GIFT_MODES[1]})');
assert(contains(magUi,n=>n.type==='button'&&n.children.includes('Atraer')&&n.props['aria-pressed']===true));
assert(contains(magUi,n=>n.type==='button'&&n.children.includes('Repeler')&&n.props['aria-pressed']===false));
const haptics=[];
const m=boot('?preview','#dia1',haptics);
function runPhysics(repel) {
  let seed=23, particles=[];
  m.Math.random=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
  const grad={addColorStop(){}};
  m.env={w:390,h:570,ctx:new Proxy({}, {get:(t,k)=>k==='createRadialGradient'?()=>grad:k==='ellipse'?(x,y,r)=>particles.push([x,y,r]):()=>{},set:()=>true})};
  m.engine=ev(m,"MOTORES.magnet(env,TEMAS.lila,0)");
  m.engine.size(390,570);m.engine.set({mode:repel});
  const start={id:1,x:195,y:285};
  m.engine.down(start);
  m.engine.move({...start,x:200},{...start});
  for(let i=0;i<150;i++){particles=[];m.engine.frame(.016,i*.016);}
  assert.equal(particles.length,38);
  assert(particles.every(p=>p.every(Number.isFinite)),'Todas las posiciones son finitas');
  const avg=particles.reduce((sum,[x,y])=>sum+Math.hypot(x-200,y-285),0)/particles.length;
  m.engine.up({...start,x:200}); particles=[];m.engine.frame(.016,2.42);
  assert(particles.every(p=>p.every(Number.isFinite)));
  return avg;
}
const attraction=runPhysics(false),repulsion=runPhysics(true);
assert(attraction+20<repulsion,'La atracción reúne las perlas y la repulsión las aleja');
assert(haptics.includes(9)&&haptics.includes(4)&&haptics.includes(12),'Tacto al presionar, arrastrar y soltar');
console.log('Constelación magnética: pestañas, controles, atracción, repulsión y señales hápticas: OK');

// Regresión crítica: HTM debe pasar un objeto válido a React y el álbum debe sobrevivir a recarga.
const find=(n,p)=>{if(!n||typeof n!=='object')return null;if(Array.isArray(n)){for(const x of n){const f=find(x,p);if(f)return f}return null}return p(n)?n:find(n.children,p)};
const click=(tree,label)=>{const node=find(tree,n=>n.type==='button'&&(n.children?.includes(label)||n.props?.['aria-label']===label));assert(node,'Control ausente: '+label);node.props.onClick({preventDefault(){}})};
const b=boot('?preview','#dia4',[],{},true);let bouquet=b.render('Ramos8()');click(bouquet,'Sorpréndeme');bouquet=b.render('Ramos8()');click(bouquet,'Guardar ramo');bouquet=b.render('Ramos8()');
const card=find(bouquet,n=>n.type==='svg'&&typeof n.props?.dangerouslySetInnerHTML?.__html==='string'&&n.props.dangerouslySetInnerHTML.__html.includes('album80'));
assert(card,'SVG de miniatura del ramo presente y válido');assert(!Object.keys(card.props).includes('}'),'HTM no tiene una llave sobrante');
const previous=b.storage.get('fer-ramo-v8-album');assert.equal(JSON.parse(previous).length,1);
const b2=boot('?preview','#dia4',[],{'fer-ramo-v8-album':previous},true);let restored=b2.render('Ramos8()');click(restored,'Álbum');restored=b2.render('Ramos8()');click(restored,'Abrir ramo 1');restored=b2.render('Ramos8()');assert(contains(restored,n=>n.props?.className==='fl8-stage'));console.log('Ramos: guardar, miniatura HTM, recargar y recuperar: OK');
const doll=boot('?preview','#dia5',[],{},true);let dress=doll.render('Vestir12()');click(dress,'Ropa');dress=doll.render('Vestir12()');click(dress,'Conjuntos');dress=doll.render('Vestir12()');const outfit=find(dress,n=>n.type==='button'&&contains(n,x=>x.type==='span'&&x.children?.includes('Vestido de flores')));assert(outfit);outfit.props.onClick();dress=doll.render('Vestir12()');click(dress,'Guardar look');dress=doll.render('Vestir12()');assert.equal(JSON.parse(doll.storage.get('fer-vestir12-album'))[0].data.dress,9);assert(contains(dress,n=>n.props?.className==='d12-album'));
assert.equal(ev(c,'typeof DressGift12'),'function');assert.equal(ev(c,'CAL[5][1]'),'vestir');console.log('Vestir: ilustraciones, elegir vestido, guardar colección: OK');
const roomC=boot('?preview','#cuarto',[],{},true);let r=roomC.render('Cuarto()');const op=(tree,label)=>{const node=find(tree,n=>typeof n.type==='function'&&n.type.name==='Op'&&n.children?.includes(label));assert(node,label);node.props.onClick()};op(r,'Colores');r=roomC.render('Cuarto()');click(r,'Paredes, pisos y paisaje');r=roomC.render('Cuarto()');const sheet=find(r,n=>typeof n.type==='function'&&n.type.name==='RoomPanel12');assert(sheet&&sheet.props.sheet==='ambiente');let dialog=sheet.type(sheet.props);click(dialog,'Papel floral');r=roomC.render('Cuarto()');const roomPanel=find(r,n=>typeof n.type==='function'&&n.type.name==='RoomPanel12');assert.equal(roomPanel.props.R.wall,'flores');roomPanel.props.close();r=roomC.render('Cuarto()');op(r,'Jardín');r=roomC.render('Cuarto()');click(r,'Sembrar Gerberas azules');r=roomC.render('Cuarto()');click(r,'Editar');r=roomC.render('Cuarto()');const plant=find(r,n=>typeof n.type==='function'&&n.type.name==='RoomPanel12');assert.equal(plant.props.elegida.k,'jardinVivo');plant.props.riega(plant.props.elegida.id);r=roomC.render('Cuarto()');const grown=find(r,n=>typeof n.type==='function'&&n.type.name==='RoomPanel12');assert.equal(grown.props.elegida.growth,1);grown.props.close();r=roomC.render('Cuarto()');op(r,'Mis cuartos');r=roomC.render('Cuarto()');const name=find(r,n=>n.type==='input'&&n.props?.['aria-label']==='Nombre del cuarto');name.props.onInput({target:{value:'Mi terraza'}});r=roomC.render('Cuarto()');click(r,'Guardar');r=roomC.render('Cuarto()');assert.equal(JSON.parse(roomC.storage.get('fer-cuarto-coleccion12'))[0].name,'Mi terraza');console.log('Cuartito: papel tapiz, jardín, crecimiento, colección: OK');
const kitchen=boot('?preview','#cuarto',[],{},true);kitchen.added=null;kitchen.closeCalled=false;let k=kitchen.render('Kitchen12({close:()=>{window.closeCalled=true},add:d=>{window.added=d}})');click(k,'Pastelito');k=kitchen.render('Kitchen12({close:()=>{window.closeCalled=true},add:d=>{window.added=d}})');click(k,'Fresas');k=kitchen.render('Kitchen12({close:()=>{window.closeCalled=true},add:d=>{window.added=d}})');click(k,'Poner en mi cuartito');assert.equal(kitchen.added.kind,'cake');assert.deepEqual(Array.from(kitchen.added.toppings),['berries']);assert(kitchen.closeCalled);console.log('Repostería: pastel decorado, receta y traslado al cuartito: OK');
// Vestidor V13: one coordinated SVG rig, no floating image layers. Check combinations and color migration.
const vc=boot('?preview','#dia5');
assert.equal(ev(vc,"d12Valid({tint:4}).topTint"),4);assert.equal(ev(vc,"d12Valid({tint:4}).bottomTint"),4);
assert.equal(ev(vc,"d12Valid({hairTone:99,topTint:99}).hairTone"),7);
const all=ev(vc,"(()=>{let total=0;for(let skin=0;skin<4;skin++)for(let hair=0;hair<4;hair++)for(let top=0;top<4;top++)for(let bottom=4;bottom<=7;bottom++)for(let dress=-1;dress<=11;dress+=(dress<0?9:1)){const v=d12Valid({...D12_INITIAL,skin,hair,top,bottom,dress,shoes:12+top,bag:top,prop:12+top,glasses:4+top%2,hairExtra:8+top%3,jewel:6+top%2,topTint:top,bottomTint:(top+1)%7,dressTint:top});const art=d13Scene(v);if(!art.startsWith('<ellipse')||/NaN|undefined|<img|<image|<script/.test(art))throw Error('Invalid illustration');total++}return total})()");
assert.equal(all,1280);
for(const [part,amount] of [['heads',4],['clothing',16],['extras',16]])for(let n=0;n<amount;n++){if(part==='extras'&&n===11)continue;const t=ev(vc,`d13Thumbnail('${part}',${n},D12_INITIAL)`);assert(t.art.length>20&&t.box.split(' ').length===4);}
const model=ev(vc,'DressModel12({d:D12_INITIAL})');assert(contains(model,n=>n.type==='svg'&&n.props?.dangerouslySetInnerHTML?.__html?.includes('<path')));assert(!contains(model,n=>n.type==='img'));console.log('Vestidor V13: 1280 combinaciones, miniaturas, migración de colores y dibujo único: OK');

// V14: las mesas vacías y los recuerdos no modifican las posiciones guardadas.
const rc14=boot('?preview','#cuarto',[],{'fer-cuarto':JSON.stringify({p:2,c:[{id:1,k:'polaroids',x:102,y:91,s:1.4,f:1},{id:2,k:'mesita',x:230,y:280,s:.9,f:1}]})},true);
let room14=rc14.render('Cuarto()');op(room14,'Mesas vacías');room14=rc14.render('Cuarto()');
assert.equal(ev(rc14,'Object.values(COSAS).filter(o=>o.mesa).length'),5);
for(const k of ['mesaRedonda14','mesaCentro14','mesaEscritorio14','mesaAuxiliar14','mesaConsola14']){
 const obj=ev(rc14,'COSAS.'+k);
 assert(obj.mesa&&obj.c==='mueble'&&!obj.d.includes('<image'));
 assert(find(room14,n=>n.props?.['aria-label']==='Poner '+obj.n));
}
click(room14,'Poner Mesa de centro vacía');room14=rc14.render('Cuarto()');
const pics=find(room14,n=>n.props?.['data-id']===1);assert(pics.props.transform.includes('translate(102 91)'));
assert(ev(rc14,"COSAS.polaroids.d.match(/<image /g).length")===5);
assert.deepEqual(Array.from(ev(rc14,"roomOrder14([{k:'fotoMarco14_0'},{k:'mesaCentro14'},{k:'tapete'}]).map(o=>o.k)")),['tapete','mesaCentro14','fotoMarco14_0']);
for(let i=1;i<=10;i++)assert(fs.statSync(path.join(dir,'img/polaroids/recuerdo-'+i+'.webp')).size>1000);
const photos=boot('?preview','#cuarto',[],{},true);
let photoSheet=photos.render("RoomPolaroids14({remember:'polaroids',close(){}})");
assert(contains(photoSheet,n=>n.type==='img'&&n.props.src==='img/polaroids/recuerdo-4.webp'));
click(photoSheet,'Ver Nuestras sudaderas');photoSheet=photos.render("RoomPolaroids14({remember:'polaroids',close(){}})");
assert(contains(photoSheet,n=>n.type==='img'&&n.props.src==='img/polaroids/recuerdo-2.webp'));
click(photoSheet,'Recuerdo siguiente');photoSheet=photos.render("RoomPolaroids14({remember:'polaroids',close(){}})");
assert(contains(photoSheet,n=>n.type==='img'&&n.props.src==='img/polaroids/recuerdo-3.webp'));
console.log('Cuartito V14: cinco mesas, orden de capas, fotos y coordenadas guardadas: OK');

// Reproducir despegados muy rápidos, incluyendo un pointerup sin evento intermedio,
// y cancelación antes de tocar la siguiente pegatina. El final siempre pide vibración.
const peelH=[];const peelC=boot('?preview','#dia2',peelH);peelC.env={w:390,h:570,ctx:{}};
peelC.engine=ev(peelC,"peelV4(env,TEMAS.lila,0)");
peelC.engine.size(390,570);
for(let j=0;j<3;j++)for(let i=0;i<2;i++){let id=j*2+i+1;let a={id,x:390*(.33+i*.34),y:570*(.23+j*.235)};peelC.engine.down(a);
 if(id%2)peelC.engine.move({...a,x:a.x+180},a);peelC.engine.up({...a,x:a.x+180});}
assert.equal(peelC.engine.debug().removed,6);
assert.equal(peelH.filter(n=>n===17).length,6);
peelC.engine.size(390,570);let a={id:9,x:390*.33,y:570*.23};peelC.engine.down(a);peelC.engine.up({...a,x:a.x+190,cancelled:true});assert.equal(peelC.engine.debug().removed,0);peelC.engine.down(a);peelC.engine.up({...a,x:a.x+190});assert.equal(peelC.engine.debug().removed,1);
console.log('Pegatinas V14: seis despegados rápidos, seis pulsos finales, cancelación y recuperación: OK');

// Vestidor de dos personas y puente con los álbumes del cuartito.
const pairC=boot('?preview','#dia5',[],{},true);let pair=pairC.render('Vestir12()');
click(pair,'Dani');pair=pairC.render('Vestir12()');click(pair,'Ropa');pair=pairC.render('Vestir12()');
click(pair,'Gym');pair=pairC.render('Vestir12()');
click(pair,'Guardar look');pair=pairC.render('Vestir12()');
const dadLook=JSON.parse(pairC.storage.get('fer-vestir12-album'))[0].data;
assert.equal(dadLook.gender,'dani');assert.equal(dadLook.dress,9);
click(pair,'Fer');pair=pairC.render('Vestir12()');click(pair,'Ropa');pair=pairC.render('Vestir12()');
click(pair,'Playa');pair=pairC.render('Vestir12()');click(pair,'Llevar a los dos');
let savedPair=JSON.parse(pairC.storage.get('fer-cuarto'));
let duo=savedPair.c.filter(o=>o.k==='monitoCreado14');assert.equal(duo.length,2);
assert.equal(duo.find(o=>o.creation.gender==='dani').creation.dress,9);
assert.equal(duo.find(o=>o.creation.gender==='fer').creation.dress,16);
const oldIds=duo.map(o=>o.id);
pair=pairC.render('Vestir12()');click(pair,'Llevar a los dos');savedPair=JSON.parse(pairC.storage.get('fer-cuarto'));assert.deepEqual(savedPair.c.filter(o=>o.k==='monitoCreado14').map(o=>o.id),oldIds);
const pairRoom=boot('?preview','#cuarto',[],{'fer-cuarto':JSON.stringify(savedPair),'fer-vestir12-album':pairC.storage.get('fer-vestir12-album'),'fer-ramo-v8-album':previous},true);
let pr=pairRoom.render('Cuarto()');op(pr,'Mis creaciones');pr=pairRoom.render('Cuarto()');click(pr,'Poner Ramo 1');pr=pairRoom.render('Cuarto()');
const freshArt=ev(pairRoom,"roomCreation14({k:'ramoCreado14',creation:bouquetDefault8()},'test_')");
assert(freshArt.includes('data-flower')&&freshArt.includes('test_vg')&&!freshArt.includes('height=\"380\"'));
assert(find(pr,n=>n.props?.['aria-label']==='Poner Dani · look 1'));
let combo=ev(pairC,`(()=>{let n=0;for(const gender of ['fer','dani'])for(let skin=0;skin<4;skin++)for(let hair=0;hair<4;hair++)for(const dress of [-1,8,9,10,11,16,17,18])for(let i=0;i<4;i++){const d=d12Valid({gender,skin,hair,dress,top:i,bottom:4+i,shoes:12+i,prop:12+i,hairExtra:8+i%3,glasses:4+i%2,bag:i,topTint:i,bottomTint:i,dressTint:i});const art=d14Scene(d);if(!art||/undefined|NaN|<script/.test(art))throw Error('Look inválido '+JSON.stringify(d));n++}return n})()`);
assert.equal(combo,1024);
console.log('Fer y Dani: dos looks independientes, playa/gym, álbum, colocación conjunta sin duplicar, ramos reales y 1024 combinaciones: OK');
// El pulso final no se pierde aunque el roce se haya solicitado 5 ms antes.
const quick=[];const quickC=boot('?preview','',quick);let clock=100;quickC.performance.now=()=>clock;ev(quickC,'vibra(4)');clock+=5;ev(quickC,'vibra(17,true)');assert.deepEqual(quick,[4,17]);
console.log('Pegatinas: prioridad del pulso final dentro del límite de 45 ms: OK');
// Capas: se reordena dentro del espacio, la selección no altera el orden y los z sobreviven.
const layerC=boot('?preview','#cuarto',[],{},true);
layerC.items=[{id:1,k:'tapete',x:180},{id:2,k:'mesaCentro14',x:180},{id:3,k:'fotoMarco14_1',x:180},{id:4,k:'cama',x:-160}];
const top=ev(layerC,"roomLayer14(items,2,1)");
assert(top.find(o=>o.id===2).z>top.find(o=>o.id===3).z);
layerC.reloaded=JSON.parse(JSON.stringify(top));
assert.deepEqual(Array.from(ev(layerC,"roomOrder14(reloaded).map(o=>o.id)")),Array.from(top.map(o=>o.id)));
let lc=layerC.render('Cuarto()');click(lc,'Capas');lc=layerC.render('Cuarto()');assert(find(lc,n=>n.type?.name==='RoomPanel12'&&n.props.sheet==='capas'));
console.log('Capas: adelantar/atrasar por zona, diálogo y persistencia: OK');

// Guardado v17: cada opción sobrevive a guardar, recargar y pasar al cuartito.
const saver=boot('?preview','#dia5',[],{},true);
assert.equal(ev(saver,`(()=>{let n=0;for(const gender of ['fer','dani']){const cat=D17_CAT[gender],slots={outer:cat.outer,topPrint:D18_PRINTS.map((_,i)=>i),bottomPrint:D18_PRINTS.map((_,i)=>i),dressPrint:D18_PRINTS.map((_,i)=>i),outerTint:D13_COLORS.map((_,i)=>i),hair:cat.hair.map((_,i)=>i),top:cat.top,bottom:cat.bottom,dress:cat.dress,shoes:cat.shoes,glasses:cat.glasses,hairExtra:cat.head,jewel:cat.jewel,wrist:cat.wrist,bag:cat.bag,prop:cat.prop};
 const extra={skin:5,hairTone:8,eyes:5,eyeStyle:3,brows:3,mouth:5,marks:4,beard:4,build:3,back:9,topTint:D13_COLORS.length,shoeTint:D13_COLORS.length};for(const [k,max] of Object.entries(extra))slots[k]=Array.from({length:max},(_,i)=>i);
 for(const [k,list] of Object.entries(slots))for(const item of list){const v=Array.isArray(item)?item[0]:item,look=d12Valid({gender,[k]:v});if(look[k]!==v)throw Error('se pierde '+gender+'.'+k+'='+v);
  const back=d12Valid(JSON.parse(JSON.stringify(look)));if(JSON.stringify(back)!==JSON.stringify(look))throw Error('cambia al recargar '+gender+'.'+k);
  const art=d14Scene(look)+d17Backdrop(look.back);if(/undefined|NaN|<script|<image/.test(art))throw Error('dibujo roto '+gender+'.'+k+'='+v);n++}}return n>200})()`),true);
assert.equal(ev(saver,"d12Valid({gender:'dani',prop:20,hairExtra:23}).prop"),-1); // las cosas de diseño son solo de Fer
assert.equal(ev(saver,"d12Valid({gender:'fer',prop:30}).prop"),-1);
assert.equal(ev(saver,"roomPlaceLook17({gender:'fer',hair:5,prop:20})&&roomPlaceLook17({gender:'dani',hair:1,prop:30})"),true);
const first=JSON.parse(saver.storage.get('fer-cuarto'));
const moved={...first,c:first.c.map(o=>o.creation?.gender==='fer'?{...o,x:-80,y:300}:o)};saver.storage.set('fer-cuarto',JSON.stringify(moved));
assert.equal(ev(saver,"roomPlaceLook17({gender:'fer',hair:6,prop:22})"),true);
const again=boot('?preview','#cuarto',[],Object.fromEntries(saver.storage),true);again.render('Cuarto()');
const people=JSON.parse(again.storage.get('fer-cuarto')).c.filter(o=>o.k==='monitoCreado14');
assert.equal(people.length,2);
assert.deepEqual([people[0].x,people[0].y,people[0].creation.hair,people[0].creation.prop],[-80,300,6,22]);
assert.equal(people[1].creation.prop,30);
// Si el navegador no deja escribir, se avisa en vez de fingir que se guardó.
saver.localStorage.setItem=()=>{throw Error('lleno')};
assert.equal(ev(saver,"roomPlaceLook17({gender:'fer'})"),false);
assert.equal(ev(saver,"d17Write('vestir12-look',{})"),false);
// Cada prenda con cada estampado dibuja algo válido y tiene miniatura.
assert(ev(saver,`(()=>{let n=0;for(const gender of ['fer','dani'])for(const slot of ['top','outer','bottom','dress','shoes'])for(const [id] of D17_CAT[gender][slot])for(let p=0;p<D18_PRINTS.length;p++){const d=d12Valid({gender,[slot]:id,topPrint:p,bottomPrint:p,dressPrint:p,outerTint:p,topTint:p});const x=d14Thumbnail(slot,id,d),art=d14Scene(d)+x.art;if(!x.art||/undefined|NaN/.test(art))throw Error(gender+' '+slot+' '+id+' '+p);n++}return n})()`)>1500);
// Los dos personajes iniciales traen todos sus campos (sin nulos).
for(const g of ['fer','dani'])assert(ev(saver,"Object.values(d12Valid({gender:'"+g+"'})).every(v=>v!==null&&!Number.isNaN(v))"),g);
assert.deepEqual(Array.from(ev(saver,"(d=>[d.hair,d.hairTone,d.beard,d.eyes,d.back])(d12Valid({gender:'dani'}))")),[0,0,0,0,3]);
console.log('Fer y Dani: todas las opciones se guardan, recargan y llegan al cuartito: OK');
