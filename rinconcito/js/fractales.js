/* Flores infinitas — árbol recursivo de luz con simetría radial.
   Las ramas se subdividen y escalan, y las estelas nacen de sus extremos. */
const FRACTAL_PALETTES=[
 ['#9ccfff','#cab0ff','#f2addd','#fdf1ff','#9ce9d9'],
 ['#5fe1d3','#aadf88','#fff1a8','#f1fff0','#89cfdf'],
 ['#eab1fc','#f8adc6','#ffd093','#fff2d8','#8ec8f4']
];
function fractalGeometry(radius,sym,spread,scale,phase,depth=5){const levels=Array.from({length:depth+1},()=>[]),seeds=[];
 function branch(x,y,a,len,d,arm){let tx=x+Math.cos(a)*len,ty=y+Math.sin(a)*len;const dist=Math.hypot(tx,ty),bound=radius*.965;if(dist>bound){tx*=bound/dist;ty*=bound/dist}levels[d].push({x,y,tx,ty,arm});if(d===depth)return;let taper=len*scale,theta=spread*(.93+.08*Math.cos(d*.91+phase));branch(tx,ty,a+theta,taper,d+1,arm);branch(tx,ty,a-theta,taper,d+1,arm)}
 for(let i=0;i<sym;i++){let a=i*TAU/sym+phase*.12;let x=Math.cos(a)*radius*.085,y=Math.sin(a)*radius*.085;seeds.push({x,y});branch(x,y,a,radius*.38,0,i)}
 return{levels,seeds}
}
function fractalMotor(env){const{ctx}=env;let radius=100,cx=0,cy=0,age=0,phase=0,spread=.72,target=.72,scale=.61,goalScale=.61,fingers=new Map(),opts={sym:8,palette:0,paused:false},last=0,originalGap=0,originalScale=0;
 function size(w,h){radius=Math.min(w*.435,h*.40);cx=w/2;cy=h*.49}
 function touch(p){fingers.set(p.id,p);if(fingers.size===2){const [a,b]=fingers.values();originalGap=Math.hypot(a.x-b.x,a.y-b.y)||1;originalScale=scale}else if(fingers.size===1){const dx=p.x-cx,dy=p.y-cy;target=.29+clamp((Math.atan2(dy,dx)+Math.PI)/TAU,0,1)*1.05;goalScale=.49+clamp(Math.hypot(dx,dy)/radius,0,1)*.22;ASMR.toca('orbitBell',{vol:.22,vel:1.12,lado:p.x/env.w*2-1,eco:.45});vibra(5)}}
 function move(p){if(!fingers.has(p.id))return;fingers.set(p.id,p);if(fingers.size>=2){const[a,b]=fingers.values();goalScale=clamp(originalScale+(Math.hypot(a.x-b.x,a.y-b.y)-originalGap)/radius*.27,.43,.74)}else{const dx=p.x-cx,dy=p.y-cy;target=.29+(Math.atan2(dy,dx)+Math.PI)/TAU*1.05;goalScale=.49+clamp(Math.hypot(dx,dy)/radius,0,1)*.22;if(last<=0){last=.34;ASMR.toca('orbitBell',{vol:.12,vel:2**(Math.round(target*7)/12),lado:p.x/env.w*2-1,eco:.35})}}}
 function up(p){fingers.delete(p.id);originalGap=0}
 function restart(){age=0;phase=0;spread=target=.72;scale=goalScale=.61}
 return{size,set:o=>opts={...opts,...o},down:touch,move,up,restart,debug:()=>({age,spread,scale,levels:fractalGeometry(radius,opts.sym,spread,scale,phase).levels.map(x=>x.length)}),frame(dt,t){const{w,h}=env;last-=dt;const palette=FRACTAL_PALETTES[opts.palette%3],tempo=S.calma?.43:1;
 if(!opts.paused){age+=dt*tempo;phase+=dt*.25*tempo}if(fingers.size||!opts.paused){spread+=(target-spread)*Math.min(1,dt*4);scale+=(goalScale-scale)*Math.min(1,dt*4)}
 const sway=fingers.size?0:.13*Math.sin(phase*.62),turn=phase*.12,geo=fractalGeometry(radius,opts.sym,spread+sway,scale,phase,5);
 let bg=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.max(w,h)*.67);bg.addColorStop(0,'#1b1930');bg.addColorStop(.55,'#090e20');bg.addColorStop(1,'#080b15');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 ctx.save();ctx.translate(cx,cy);ctx.rotate(turn);let rim=ctx.createRadialGradient(0,0,radius*.82,0,0,radius);rim.addColorStop(0,'#0000');rim.addColorStop(1,palette[0]+'10');ctx.fillStyle=rim;ctx.beginPath();ctx.arc(0,0,radius,0,TAU);ctx.fill();ctx.strokeStyle=palette[0]+'85';ctx.shadowColor=palette[0];ctx.shadowBlur=S.calma?2:10;ctx.lineWidth=1.45;ctx.stroke();ctx.shadowBlur=0;ctx.save();ctx.beginPath();ctx.arc(0,0,radius-1,0,TAU);ctx.clip();
 const growth=age*.93;
 // Every parent reaches its end before the child branches begin.
 for(let d=0;d<geo.levels.length;d++){let g=clamp(growth-d*.83,0,1);if(g<=0)continue;let f=g*g*(3-2*g),col=palette[d%palette.length],seg=geo.levels[d],r=Math.max(.65,radius*(.012-d*.00135));ctx.lineCap='round';ctx.beginPath();for(let s of seg){ctx.moveTo(s.x,s.y);ctx.lineTo(lerp4(s.x,s.tx,f),lerp4(s.y,s.ty,f))}ctx.strokeStyle=col+'39';ctx.lineWidth=Math.max(1,r*3.4);ctx.stroke();ctx.strokeStyle=col+'b0';ctx.lineWidth=Math.max(.75,r*.68);ctx.stroke();
 // Moving pearls of light, grouped into paths for efficient rendering.
 for(let k=0;k<3;k++){ctx.beginPath();for(let i=0;i<seg.length;i++){const s=seg[i];let f2=(k+.3+(.32*Math.sin(phase*1.7+i*.23+d)))/3*f,x=lerp4(s.x,s.tx,f2),y=lerp4(s.y,s.ty,f2);ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,TAU)}ctx.fillStyle=palette[(d+k)%palette.length]+'c9';ctx.shadowColor=palette[(d+k)%palette.length];ctx.shadowBlur=S.calma?2:6;ctx.fill();ctx.shadowBlur=0}
 }
 // Interleaved, smaller reflected copies grow inside the larger bloom.
 if(growth>2.2){const a=clamp((growth-2.2)*.48,0,1);for(let copy=0;copy<2;copy++){ctx.save();ctx.rotate((copy+1)*Math.PI/opts.sym);ctx.scale(copy?.46:.72,copy?.46:.72);ctx.globalAlpha=a*(copy?.37:.52);for(let d=2;d<=5;d++){if(growth<d*.83)continue;ctx.beginPath();for(const s of geo.levels[d]){ctx.moveTo(s.x,s.y);ctx.lineTo(s.tx,s.ty)}ctx.strokeStyle=palette[(d+copy+2)%palette.length];ctx.lineWidth=1.2;ctx.stroke()}ctx.restore()}}
 // Tiny nodes across the latest branches, forming a second self-similar lace.
 if(growth>3){let alpha=clamp((growth-3)*.5,0,1);ctx.globalAlpha=alpha*.62;ctx.beginPath();for(let s of geo.levels[4]){let x=s.tx*.85,y=s.ty*.85;ctx.moveTo(x+radius*.007,y);ctx.arc(x,y,radius*.007,0,TAU)}ctx.fillStyle=palette[3];ctx.fill();ctx.globalAlpha=1}
 if(growth>4.7){let g=Math.min(1,(growth-4.7)*.7);for(let k=0;k<2;k++){let r=radius*(.835+k*.082);ctx.strokeStyle=palette[(k+2)%palette.length]+'45';ctx.lineWidth=.8;ctx.beginPath();for(let j=0;j<opts.sym*6;j++){let a=j*TAU/(opts.sym*6)+phase*.15;let x=Math.cos(a)*r*(.97+.03*Math.sin(j*2.399+phase)),y=Math.sin(a)*r*(.97+.03*Math.sin(j*2.399+phase));if(j===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.closePath();ctx.globalAlpha=g*.55;ctx.stroke();ctx.globalAlpha=1}}
 ctx.restore();let center=ctx.createRadialGradient(0,0,0,0,0,radius*.105);center.addColorStop(0,'#fff8');center.addColorStop(.25,palette[2]+'66');center.addColorStop(1,'#fff0');ctx.fillStyle=center;ctx.beginPath();ctx.arc(0,0,radius*.105,0,TAU);ctx.fill();ctx.restore();
 }}
}
function FloresInfinitas(){const[opt,Opt]=useState({sym:8,palette:0,paused:false}),api=useRef(null);const upd=(k,v)=>Opt(o=>({...o,[k]:v}));
 return html`<div className="zona"><${Stage} make=${fractalMotor} opts=${opt} api=${api} label="Caleidoscopio fractal de luces"/><div className="gamehint">Desliza para cambiar las ramas · pellizca para abrirlas</div></div><div className="sensory-footer fractal-controls"><button onClick=${()=>upd('sym',opt.sym===6?8:opt.sym===8?12:6)}>Simetría: ${opt.sym}</button><button onClick=${()=>upd('palette',(opt.palette+1)%3)}>Colores</button><button aria-pressed=${opt.paused} onClick=${()=>upd('paused',!opt.paused)}>${opt.paused?'Continuar':'Congelar'}</button><button onClick=${()=>{api.current?.restart();upd('paused',false)}}>Renacer</button></div>`;
}
function fractalIcon(){let g=fractalGeometry(45,8,.72,.61,0,4),cols=FRACTAL_PALETTES[0];return '<rect width="100" height="100" rx="10" fill="#16162e"/><circle cx="50" cy="50" r="43" fill="none" stroke="#a3a1d9" stroke-width="1"/><g transform="translate(50 50)">'+g.levels.map((seg,i)=>'<path d="'+seg.map(s=>'M'+s.x.toFixed(1)+' '+s.y.toFixed(1)+'L'+s.tx.toFixed(1)+' '+s.ty.toFixed(1)).join(' ')+'" fill="none" stroke="'+cols[i%5]+'" stroke-width="'+(1.8-i*.25)+'" stroke-linecap="round"/>').join('')+'</g>'}
