/* Audio de Fer y archivos autorizados locales. El ritmo se obtiene de sus pulsos reales. */
const PIANO_LEVELS={
 libre:{label:'Calma',lanes:2,window:.50,travel:3.6,spacing:.85,desc:'Dos carriles, un pulso de cada dos.'},
 suave:{label:'Suave',lanes:3,window:.38,travel:3.15,spacing:.53,desc:'Tres carriles, un ritmo cómodo.'},
 medio:{label:'Fluido',lanes:4,window:.30,travel:2.85,spacing:.40,desc:'Cuatro carriles y más movimiento.'},
 reto:{label:'Reto',lanes:4,window:.24,travel:2.45,spacing:.255,desc:'Algunos contratiempos; sin acordes imposibles.'}
};
const PIANO_COL=['#f3aad4','#e8c586','#a8dcec','#cbb8f4','#a7e5bc'];
const PIANO_SCENES=[['Noche estrellada','#151529','#4c396b','✦'],['Café de vainilla','#3c2b25','#9b745c','☕'],['Jardín azul','#122f48','#367b8d','✿'],['Aurora boreal','#142e39','#347b69','✧'],['Atardecer rosa','#4a294d','#b57282','☾'],['Lluvia tranquila','#1b2c41','#4e6a93','⋮']];
function pianoScene(c,w,h,t,scene){let s=PIANO_SCENES[scene],g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,s[2]);g.addColorStop(1,s[1]);c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<50;i++){let x=(i*93.7)%w,y=(i*53.2+t*(scene===5?38:8))%h,r=1+i%3;c.globalAlpha=.12+.14*Math.sin(i+t*.6)**2;c.fillStyle='#fff3dc';c.beginPath();if(scene===5)c.ellipse(x,y,1,7,.22,0,TAU);else if(scene===2){for(let j=0;j<5;j++){let a=j*TAU/5;c.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);c.arc(x+Math.cos(a)*r,y+Math.sin(a)*r,r,0,TAU)}}else c.arc(x,y,r,0,TAU);c.fill()}c.globalAlpha=1;if(scene===3||scene===4){for(let i=0;i<5;i++){c.strokeStyle=PIANO_COL[i]+'28';c.lineWidth=14+i*4;c.beginPath();c.moveTo(0,h*.2+i*25);c.bezierCurveTo(w*.3,h*.05,w*.62,h*.55,w,h*.13+i*14);c.stroke()}}}


function pianoChart(level,mode,melody,song){
 const cfg=PIANO_LEVELS[level],rank=Object.keys(PIANO_LEVELS).indexOf(level),notes=[],src=song||FER_SONG;
 let last=-Infinity,prevLane=-1,idx=0;
 const built=src.peaks.some(p=>p.main!==undefined),main=src.peaks.filter(p=>p.main===true),strong=main.length?main:src.peaks;
 for(let i=0;i<src.peaks.length;i++){
  let p=src.peaks[i],t=p.t;
  if(t<2.15||t>src.duration-.65||t-last<cfg.spacing)continue;
  if(built){
   if(rank===0&&(!p.main||p.beat%2!==0))continue;
   if(rank===1&&(!p.main||p.beat%4===3))continue;
   if(rank===2&&!p.main)continue;
   if(rank===3&&!p.main){
    if(p.beat%4!==1&&p.beat%4!==3||p.power<.42)continue;
    let next=strong.find(q=>q.t>t);if(next&&next.t-t<cfg.spacing)continue;
   }
  }else{
   if(rank===0&&i%3!==0||rank===1&&i%2!==0)continue;
  }
  // A readable left-to-right flow, occasional mirror, and no same-lane machine-gun notes.
  let motifs=cfg.lanes===2?[0,1,1,0]:cfg.lanes===3?[0,1,2,1,0,2,1,2]:[0,1,2,3,2,1,3,0,2,1,0,3];
  let lane=motifs[idx%motifs.length];
  if(lane===prevLane&&t-last<.67)lane=(lane+1)%cfg.lanes;
  notes.push({t,l:lane,d:0,power:p.power||.5});last=t;prevLane=lane;idx++;
 }
 // Gentle sustained notes only in genuine gaps; never force two notes at once.
 if(rank>=2)for(let i=9;i<notes.length-1;i+=15){let n=notes[i],next=notes[i+1],gap=next.t-n.t;if(gap>1.05)n.d=Math.min(.75,gap-.35)}
 return{notes,duration:src.duration,lanes:cfg.lanes,bpm:src.bpm||100};
}
async function analyzeOwnAudio(file){
 if(!file||file.size>35*1024*1024)throw Error('Elige un archivo de audio de hasta 35 MB.');
 const A=window.AudioContext||window.webkitAudioContext;if(!A)throw Error('Este navegador no puede analizar audio local.');
 const ctx=new A();try{const buf=await ctx.decodeAudioData(await file.arrayBuffer());if(buf.duration<6||buf.duration>360)throw Error('Elige un audio de entre 6 segundos y 6 minutos.');
 const a=buf.getChannelData(0),sr=buf.sampleRate,hop=Math.max(64,Math.round(sr*.025)),energy=[],peaks=[];
 for(let i=0;i<a.length-hop;i+=hop){let q=0,high=0,prev=a[i];for(let j=i;j<i+hop;j+=4){let s=a[j];q+=s*s;high+=(s-prev)*(s-prev);prev=s}energy.push(Math.sqrt(q/(hop/4))+.32*Math.sqrt(high/(hop/4)))}
 for(let i=4;i<energy.length-3;i++){let mean=0;for(let k=Math.max(0,i-12);k<i;k++)mean+=energy[k];mean/=Math.min(12,i);let e=energy[i];if(e>mean*1.18&&e>energy[i-1]&&e>=energy[i+1]&&e>.009&&(peaks.length===0||i*.025-peaks[peaks.length-1].t>.19))peaks.push({t:i*.025,power:Math.min(1,e/(mean+.001)*.24)})}
 if(peaks.length<5)throw Error('No encontré suficientes pulsos claros en ese audio. Prueba una canción con ritmo marcado.');
 return {id:(crypto.randomUUID?.()||Date.now()+'-'+Math.random()),peaks,duration:buf.duration,name:file.name,file};
 }finally{ctx.close().catch(()=>{})}
}
// Audio and beat maps remain in this browser's IndexedDB, not on a server.
function musicDB4(){return new Promise((resolve,reject)=>{if(!window.indexedDB){reject(Error('El almacenamiento local no está disponible.'));return}const r=indexedDB.open('fer-melodias-v4',1);r.onupgradeneeded=()=>r.result.createObjectStore('songs',{keyPath:'id'});r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Cierra otra pestaña del rinconcito.'))})}
async function musicOp4(mode,run){const db=await musicDB4();try{return await new Promise((resolve,reject)=>{const t=db.transaction('songs',mode),r=run(t.objectStore('songs'));let result;r.onsuccess=()=>result=r.result;r.onerror=()=>reject(r.error);t.oncomplete=()=>resolve(result);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error||Error('No se guardó el cambio.'))})}finally{db.close()}}
const songsAll4=()=>musicOp4('readonly',s=>s.getAll()),songsPut4=a=>musicOp4('readwrite',s=>s.put(a)),songsDelete4=id=>musicOp4('readwrite',s=>s.delete(id));
function RitmoV3({a}){
 const [level,L]=useState('suave'),[scene,Scene]=useState(1),[own,Own]=useState(FER_SONG),[songs,Songs]=useState([]),[err,Err]=useState(''),[loading,Loading]=useState(false),[state,St]=useState('idle'),[seconds,T]=useState(0),[score,Sc]=useState(0),[pads,Pad]=useState([]),[duration,Dur]=useState(0),[lanes,Lanes]=useState(3),[short,Short]=useState(false),[assist,Assist]=useState(false),[streak,Streak]=useState(0),[best,Best]=useState(0);
 const cv=useRef(),game=useRef(null),media=useRef(null),url=useRef(null),alive=useRef(true),clock=useRef(0),nScore=useRef(0),chain=useRef(0),bestChain=useRef(0),presses=useRef([]),running=useRef(false),touchMap=useRef(new Map()),feedback=useRef(null);
 useEffect(()=>{alive.current=true;songsAll4().then(list=>{if(alive.current)Songs(list.sort((a,b)=>a.name.localeCompare(b.name)))}).catch(()=>{});return()=>{alive.current=false;running.current=false;media.current?.pause();if(url.current)URL.revokeObjectURL(url.current)}},[]);
 function reward(n,grade='Bien'){if(n.reward)return;n.reward=true;n.hit=true;n.glow=1;Sc(++nScore.current);chain.current++;bestChain.current=Math.max(chain.current,bestChain.current);Streak(chain.current);Best(bestChain.current);feedback.current={text:grade,t:clock.current,l:n.l};vibra(8);ASMR.gota((n.l/Math.max(1,lanes-1))*2-1,1.3,.07)}
 function press(i,on){let g=game.current;if(!g||!running.current||i<0||i>=g.lanes)return;presses.current[i]=on;Pad([...presses.current]);let t=media.current?.currentTime??clock.current;
 if(on){let options=g.notes.filter(n=>!n.hit&&!n.failed&&(assist||n.l===i)&&Math.abs(t-n.t)<=PIANO_LEVELS[level].window*(assist?1.5:1)).sort((a,b)=>Math.abs(a.t-t)-Math.abs(b.t-t));let n=options[0];if(n){n.hit=true;n.glow=1;let grade=Math.abs(t-n.t)<.13?'¡Perfecto!':'Bien';if(n.d>0&&!assist)n.holding=true;else reward(n,grade)}else{feedback.current={text:'',t,l:i};ASMR.gota(i/Math.max(1,g.lanes-1)*2-1,1.7,.035)}}
 else for(let n of g.notes)if(n.l===i&&n.holding&&!n.reward){n.holding=false;reward(n,t>=n.t+n.d-.16?'¡Perfecto!':'Bien')}
 }
 function soundOn(){if(!S.sonido){S.sonido=true;guarda.pon('ajustes',S);alSonar()}}
 function begin(){soundOn();let g=pianoChart(level,'piano',0,own);g.end=short?Math.min(45,g.duration):g.duration;g.notes=g.notes.filter(n=>n.t<g.end-.25);game.current=g;clock.current=0;nScore.current=0;chain.current=0;bestChain.current=0;feedback.current=null;touchMap.current.clear();presses.current=Array(g.lanes).fill(false);Pad([...presses.current]);Lanes(g.lanes);Dur(g.end);T(Math.ceil(g.end));Sc(0);Streak(0);Best(0);
 if(media.current){media.current.pause();media.current=null}let el=new Audio(own.url);el.preload='auto';el.volume=S.vol;media.current=el;running.current=true;St('play');el.play().catch(()=>{if(alive.current){Err('No se pudo reproducir el audio. Prueba nuevamente o selecciona otro archivo.');running.current=false;St('idle')}})}
 function pause(){if(!running.current)return;running.current=false;media.current?.pause();for(let n of game.current?.notes||[])if(n.holding){n.holding=false;reward(n)}presses.current.fill(false);touchMap.current.clear();Pad([...presses.current]);St('pause')}
 function resume(){if(!media.current)return;running.current=true;St('play');media.current.play().catch(()=>{running.current=false;St('pause')})}
 function stop(){running.current=false;media.current?.pause();media.current=null;touchMap.current.clear();St('idle')}
 function selectOwn(song){if(url.current)URL.revokeObjectURL(url.current);url.current=null;if(song.file){url.current=URL.createObjectURL(song.file);Own({...song,url:url.current})}else Own(song);Err('')}
 async function choose(e){let file=e.target.files?.[0];e.target.value='';if(!file)return;Err('');Loading(true);try{let song=await analyzeOwnAudio(file);if(!alive.current)return;selectOwn(song);try{await songsPut4(song);if(alive.current)Songs(list=>[...list,song].sort((a,b)=>a.name.localeCompare(b.name)))}catch{if(alive.current)Err('Audio listo para tocar, pero no se pudo guardar en este navegador.')}}catch(e){Err(e.message||'No se pudo analizar el archivo.')}finally{if(alive.current)Loading(false)}}
 async function deleteSong(id){try{await songsDelete4(id);if(alive.current){Songs(l=>l.filter(s=>s.id!==id));if(own.id===id)selectOwn(FER_SONG)}}catch{Err('No se pudo eliminar el archivo de este navegador.')}}
 useEffect(()=>{if(state!=='play')return;const canvas=cv.current,c=canvas.getContext('2d'),g=game.current;let raf,last=performance.now(),prevUi=-1,fx=fxPack(),rings=[];
 function draw(now){const dt=Math.min(.07,(now-last)/1000);last=now;const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,devicePixelRatio||1),base=h*.83,space=w/g.lanes,travel=PIANO_LEVELS[level].travel,pps=(base-12)/travel;
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
 if(running.current&&media.current)clock.current=media.current.currentTime;let t=clock.current;pianoScene(c,w,h,t,scene);if(media.current){media.current.volume=S.vol;media.current.muted=!S.sonido;}
 const win=PIANO_LEVELS[level].window*(assist?1.5:1);
 for(let n of g.notes){if(n.holding&&presses.current[n.l]&&t>=n.t+n.d){n.holding=false;reward(n,'¡Perfecto!')}if(!n.hit&&!n.failed&&t>n.t+win){n.failed=true;if(chain.current){chain.current=0;Streak(0)}}if(n.glow>0){if(n.glow===1){fx.add((n.l+.5)*space,base,PIANO_COL[n.l],15,80);rings.push({x:(n.l+.5)*space,y:base,r:5,a:.85,c:PIANO_COL[n.l]})}n.glow=Math.max(0,n.glow-dt*2.5)}}
 for(let i=0;i<g.lanes;i++){let x=space*i+space*.5,color=PIANO_COL[i],near=g.notes.some(n=>!n.reward&&!n.failed&&!n.hit&&n.l===i&&Math.abs(n.t-t)<win),active=presses.current[i];c.fillStyle=near?mixS(color,.13):'#ffffff0b';c.beginPath();c.roundRect(x-space*.46,7,space*.92,h-14,16);c.fill();c.strokeStyle=mixS(color,near?.52:.24);c.lineWidth=near?2:1;c.stroke();
 let line=c.createLinearGradient(0,base-100,0,base+16);line.addColorStop(0,mixS(color,0));line.addColorStop(1,mixS(color,active?.5:near?.23:.06));c.fillStyle=line;c.fillRect(x-space*.43,base-100,space*.86,116);
 c.lineWidth=active?4:near?3:2;c.strokeStyle=color;c.shadowColor=color;c.shadowBlur=active||near?17:4;c.beginPath();c.roundRect(x-space*.39,base-17,space*.78,34,13);c.stroke();c.shadowBlur=0;
 c.font='600 11px system-ui';c.textAlign='center';c.fillStyle=color;c.fillText(['A','S','D','F'][i],x,base+37);
 for(let n of g.notes){if(n.l!==i||n.reward||n.failed||n.t<t-win-.06||n.t>t+travel+.25)continue;let y=base-(n.t-t)*pps,head=Math.max(30,Math.min(42,space*.5));if(n.d&&n.hit)y=base;let len=(n.holding?Math.max(0,n.t+n.d-t):n.d)*pps;if(len>0){c.fillStyle=mixS(color,.45);c.beginPath();c.roundRect(x-space*.31,y-len,space*.62,len+head/2,10);c.fill()}
 if(y>=-40&&y<=base+65){let grad=c.createLinearGradient(0,y-head/2,0,y+head/2);grad.addColorStop(0,'#fff8f4');grad.addColorStop(.44,color);grad.addColorStop(1,mixS(color,.78));c.shadowColor=color;c.shadowBlur=near?13:6;c.fillStyle=grad;c.beginPath();c.roundRect(x-space*.37,y-head/2,space*.74,head,13);c.fill();c.shadowBlur=0;c.font='700 17px system-ui';c.fillStyle='#59425e';c.fillRect(x-(n.d?9:3),y-1,n.d?18:6,3)}}
 }
 for(let i=rings.length-1;i>=0;i--){let q=rings[i];q.a-=dt*1.8;q.r+=dt*85;if(q.a<=0){rings.splice(i,1);continue}c.strokeStyle=mixS(q.c,q.a);c.lineWidth=2;c.beginPath();c.arc(q.x,q.y,q.r,0,TAU);c.stroke()}fx.draw(c,dt);
 let f=feedback.current;if(f?.text&&t-f.t<.72){c.save();c.globalAlpha=Math.max(0,1-(t-f.t)/.72);c.fillStyle='#fff4df';c.font='600 18px Georgia';c.textAlign='center';c.fillText(f.text,w/2,base-55-(t-f.t)*40);c.restore()}
 if(Math.floor(t)!==prevUi){prevUi=Math.floor(t);T(Math.max(0,Math.ceil(g.end-t)))}
 if(t>=g.end-.04||media.current?.ended){running.current=false;media.current?.pause();St('done');return}raf=requestAnimationFrame(draw)
 }raf=requestAnimationFrame(draw);
 const visibility=()=>{if(document.hidden&&running.current)pause()},keys=['a','s','d','f'],kd=e=>{let i=keys.indexOf(e.key.toLowerCase());if(i>=0&&i<g.lanes&&!e.repeat){e.preventDefault();press(i,true)}},ku=e=>{let i=keys.indexOf(e.key.toLowerCase());if(i>=0&&i<g.lanes)press(i,false)};addEventListener('keydown',kd);addEventListener('keyup',ku);document.addEventListener('visibilitychange',visibility);return()=>{cancelAnimationFrame(raf);removeEventListener('keydown',kd);removeEventListener('keyup',ku);document.removeEventListener('visibilitychange',visibility)}
 },[state,level,scene,lanes,assist]);
 const pointerDown=e=>{let r=e.currentTarget.getBoundingClientRect(),i=clamp(Math.floor((e.clientX-r.left)/r.width*lanes),0,lanes-1);try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}touchMap.current.set(e.pointerId,i);press(i,true)},pointerUp=e=>{let i=touchMap.current.get(e.pointerId);if(i!==undefined){touchMap.current.delete(e.pointerId);press(i,false)}};
 if(state==='play')return html`<div className="rhythm-wrap v3rhythm v7rhythm"><div className="rhythm-top"><span><b>${own.id===FER_SONG.id&&duration-seconds<5?'Tu canción':own.name}</b><small>${score} estrellitas ${streak>=3?'· '+streak+' seguidas':''}</small></span><b>${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}</b></div><div className="rhythm-progress"><i style=${{width:Math.max(0,100*(duration-seconds)/duration)+'%'}}></i></div><canvas className="rhythm-canvas" ref=${cv} onPointerDown=${pointerDown} onPointerUp=${pointerUp} onPointerCancel=${pointerUp} aria-label="Carriles de notas: puedes tocar directamente el carril"></canvas><div className="rhythm-pads v3pads v7pads" style=${{gridTemplateColumns:'repeat('+lanes+',1fr)'}}>${Array.from({length:lanes},(_,i)=>html`<button key=${i} style=${{background:PIANO_COL[i]}} className=${pads[i]?'on':''} onPointerDown=${e=>{try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}press(i,true)}} onPointerUp=${()=>press(i,false)} onPointerCancel=${()=>press(i,false)}><i aria-hidden="true"></i></button>`)}</div><div className="sensory-footer"><button onClick=${pause}>Pausar</button><button onClick=${stop}>Cambiar canción</button></div></div>`;
 if(state==='pause'||state==='done')return html`<div className="rhythm-wrap"><div className="rhythm-start"><h1>${state==='done'?'Una canción para ti':'Sin prisa'}</h1><p>${state==='done'?score+' estrellitas · mejor racha de '+best:'Puedes continuar cuando quieras.'}</p><button onClick=${state==='done'?begin:resume}>${state==='done'?'Volver a tocar':'Continuar'}</button><button className="switch-mode" onClick=${stop}>Regresar al piano</button></div></div>`;
 return html`<div className="rhythm-wrap v7piano"><div className="v3rhythm-menu"><div className="piano-favorite"><div className="record-icon" aria-hidden="true"><i></i></div><div><small>Una canción que amas</small><h1>Tu canción sorpresa</h1><p>Descúbrela al tocar.</p></div><button aria-pressed=${own.id===FER_SONG.id} onClick=${()=>selectOwn(FER_SONG)}>${own.id===FER_SONG.id?'Elegida':'Elegir'}</button></div><div className="fersongs">${MAS_CANCIONES.map(s=>html`<button key=${s.id} aria-pressed=${own.id===s.id} onClick=${()=>selectOwn(s)}><span><b>${s.name}</b><small>${s.artist}</small></span><em>${own.id===s.id?'Elegida':'Elegir'}</em></button>`)}</div><h3>Dificultad</h3><div className="v7levels">${Object.entries(PIANO_LEVELS).map(([k,v])=>html`<button key=${k} aria-pressed=${level===k} onClick=${()=>L(k)}><b>${v.label}</b><small>${v.lanes} carriles</small></button>`)}</div><p className="v3note">${PIANO_LEVELS[level].desc} La canción siempre sigue, aunque te equivoques.</p><div className="piano-preferences"><button aria-pressed=${assist} onClick=${()=>Assist(!assist)}>Ayuda de ritmo ${assist?'· Sí':'· No'}</button><button aria-pressed=${short} onClick=${()=>Short(!short)}>${short?'Práctica de 45 s':'Canción completa'}</button></div><h3>Escenario</h3><div className="piano-scenes">${PIANO_SCENES.map((s,i)=>html`<button key=${i} aria-pressed=${scene===i} style=${{background:"linear-gradient(145deg,"+s[2]+","+s[1]+")"}} onClick=${()=>Scene(i)}>${s[0]}</button>`)}</div>${songs.length>0&&html`<h3>Mis canciones</h3><div className="v4library">${songs.map(s=>html`<div key=${s.id}><button aria-pressed=${own.id===s.id} onClick=${()=>selectOwn(s)}><span>${s.name}</span></button><button aria-label=${'Quitar '+s.name} className="v4remove" onClick=${()=>deleteSong(s.id)}>×</button></div>`)}</div>`}<label className="v3file">${loading?'Analizando ritmo…':'Añadir otra canción (MP3 / AAC / WAV)'}<input type="file" accept="audio/*" disabled=${loading} onChange=${choose}/></label><p className="v3note">Tus archivos adicionales se quedan en este dispositivo.</p>${err&&html`<p role="alert" className="v3error">${err}</p>`}</div><div className="piano-startbar"><span>${own.id===FER_SONG.id?'Canción sorpresa':own.name} · ${PIANO_LEVELS[level].label}</span><button className="v3start" disabled=${loading} onClick=${begin}>Tocar canción</button></div></div>`;
}
