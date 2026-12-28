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
      if (/\/lib\/react(?:-dom)?\.js$/.test(f)) continue; // hooks y render simulado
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
assert.equal(ev(c,'Object.keys(COSAS).length'),85);
assert.equal(ev(c,'ZONAS.length'),3);
assert.equal(ev(c,'typeof Cuarto'), 'function');
assert.equal(ev(c,'typeof Estilo10'),'function');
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
console.log('Integración: carga de scripts, recursos, ruta desactivada, siete regalos, doce temporadas, 85 objetos y tres zonas: OK');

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
const doll=boot('?preview','#dia5',[],{},true);let dress=doll.render('Vestir12()');click(dress,'Ropa');dress=doll.render('Vestir12()');const outfit=find(dress,n=>n.type==='button'&&contains(n,x=>x.type==='span'&&x.children?.includes('Vestido de flores')));assert(outfit);outfit.props.onClick();dress=doll.render('Vestir12()');click(dress,'Guardar look');dress=doll.render('Vestir12()');assert.equal(JSON.parse(doll.storage.get('fer-vestir12-album'))[0].data.dress,9);assert(contains(dress,n=>n.props?.className==='d12-album'));
for(const kind of ['heads','clothing','extras'])for(let i=0;i<16;i++)assert(fs.existsSync(path.join(dir,'img/vestir12/'+kind+'-'+String(i).padStart(2,'0')+'.webp')));
assert.equal(ev(c,'typeof DressGift12'),'function');assert.equal(ev(c,'CAL[5][1]'),'vestir');console.log('Vestir: ilustraciones, elegir vestido, guardar colección: OK');
const roomC=boot('?preview','#cuarto',[],{},true);let r=roomC.render('Cuarto()');const op=(tree,label)=>{const node=find(tree,n=>typeof n.type==='function'&&n.type.name==='Op'&&n.children?.includes(label));assert(node,label);node.props.onClick()};op(r,'Colores');r=roomC.render('Cuarto()');click(r,'Paredes, pisos y paisaje');r=roomC.render('Cuarto()');const sheet=find(r,n=>typeof n.type==='function'&&n.type.name==='RoomPanel12');assert(sheet&&sheet.props.sheet==='ambiente');let dialog=sheet.type(sheet.props);click(dialog,'Papel floral');r=roomC.render('Cuarto()');const roomPanel=find(r,n=>typeof n.type==='function'&&n.type.name==='RoomPanel12');assert.equal(roomPanel.props.R.wall,'flores');roomPanel.props.close();r=roomC.render('Cuarto()');op(r,'Jardín');r=roomC.render('Cuarto()');click(r,'Sembrar Gerberas azules');r=roomC.render('Cuarto()');click(r,'Editar');r=roomC.render('Cuarto()');const plant=find(r,n=>typeof n.type==='function'&&n.type.name==='RoomPanel12');assert.equal(plant.props.elegida.k,'jardinVivo');plant.props.riega(plant.props.elegida.id);r=roomC.render('Cuarto()');const grown=find(r,n=>typeof n.type==='function'&&n.type.name==='RoomPanel12');assert.equal(grown.props.elegida.growth,1);grown.props.close();r=roomC.render('Cuarto()');op(r,'Mis cuartos');r=roomC.render('Cuarto()');const name=find(r,n=>n.type==='input'&&n.props?.['aria-label']==='Nombre del cuarto');name.props.onInput({target:{value:'Mi terraza'}});r=roomC.render('Cuarto()');click(r,'Guardar');r=roomC.render('Cuarto()');assert.equal(JSON.parse(roomC.storage.get('fer-cuarto-coleccion12'))[0].name,'Mi terraza');console.log('Cuartito: papel tapiz, jardín, crecimiento, colección: OK');
const kitchen=boot('?preview','#cuarto',[],{},true);kitchen.added=null;kitchen.closeCalled=false;let k=kitchen.render('Kitchen12({close:()=>{window.closeCalled=true},add:d=>{window.added=d}})');click(k,'Pastelito');k=kitchen.render('Kitchen12({close:()=>{window.closeCalled=true},add:d=>{window.added=d}})');click(k,'Fresas');k=kitchen.render('Kitchen12({close:()=>{window.closeCalled=true},add:d=>{window.added=d}})');click(k,'Poner en mi cuartito');assert.equal(kitchen.added.kind,'cake');assert.deepEqual(Array.from(kitchen.added.toppings),['berries']);assert(kitchen.closeCalled);console.log('Repostería: pastel decorado, receta y traslado al cuartito: OK');
