/* Rinconcito v3: tacto, masa, partículas, ritmo y regalos especiales. */
const V3_HUE = ['#f5b8dc','#bfb5f4','#a5e3ef','#ffe0a0','#aee7d0','#ffb3a4'];
const mixS = (hex,alpha)=>hex+Math.round(clamp(alpha,0,1)*255).toString(16).padStart(2,'0');
function satin(ctx,w,h,c,light=false){let g=ctx.createRadialGradient(w*.5,h*.42,2,w*.5,h*.48,Math.max(w,h)*.9);g.addColorStop(0,light?c[2]:c[3]);g.addColorStop(1,light?c[0]:'#100f23');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
function glowDot(ctx,x,y,r,c,alpha=1){ctx.save();ctx.globalAlpha=alpha;const g=ctx.createRadialGradient(x-r*.25,y-r*.3,0,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.3,c);g.addColorStop(1,mixS(c,.40));ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();ctx.restore()}
function fxPack(){let a=[];return {add(x,y,c,n=12,force=90){for(let j=0;j<n;j++){let z=rnd(TAU),v=rnd(force*.25,force);a.push({x,y,vx:Math.cos(z)*v,vy:Math.sin(z)*v,r:rnd(1.3,4.2),life:rnd(.5,1.1),c})}if(a.length>350)a.splice(0,a.length-350)},draw(ctx,dt){for(let i=a.length-1;i>=0;i--){let p=a[i];p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.97;p.vy*=.97;if(p.life<=0){a.splice(i,1);continue}glowDot(ctx,p.x,p.y,p.r,p.c,clamp(p.life*1.5,0,1));}}}}

/* Each ring has a permanent identity and angle. Only the next ring is tested.
   A crossing is a physical event, not an array-index side effect. */
function anillosV3(env,c,v){
 const {ctx}=env,fx=fxPack();let ball,ringList=[],phase=0,trail=[],waves=[],fast=false,finished=0,quiet=0,center={x:0,y:0},width=0,baseSpeed=110,ballRadius=5,cooldown=0,cycles=0,boostFlash=0;
 function size(w,h){center={x:w/2,y:h/2};width=Math.min(w,h);baseSpeed=clamp(width*.29,90,145);ballRadius=clamp(width*.014,3.5,6);cooldown=0;boostFlash=0;let count=[5,7,4,8][v]||5,outer=width*.43,inner=Math.max(30,width*.135);
 ringList=Array.from({length:count},(_,i)=>({id:i,r:inner+(outer-inner)*i/Math.max(1,count-1),angle:i*2.13+v*.66,spin:(i%2?-.64:1)*(.30+v*.045)*(1+i*.12),gap:[.52,.39,.68,.34][v]||.52,col:V3_HUE[(i+v)%V3_HUE.length],gone:false,flash:0}));ball={x:0,y:0,vx:Math.cos(.8+v)*baseSpeed,vy:Math.sin(.8+v)*baseSpeed};phase=0;trail=[];waves=[];finished=0}
 function next(){return ringList.find(r=>!r.gone)}
 function aim(p){const dx=p.x-center.x-ball.x,dy=p.y-center.y-ball.y,d=Math.hypot(dx,dy)||1;let speed=Math.max(baseSpeed,Math.hypot(ball.vx,ball.vy));ball.vx=dx/d*speed;ball.vy=dy/d*speed;if(d<1){ball.vx=speed;ball.vy=0}fx.add(ball.x,ball.y,c[0],8,75);ASMR.gota(clamp(dx/width,-1,1),1.2,.12)}
 function step(dt){let target=next();if(!target){finished+=dt;ball.vx*=.99;ball.vy*=.99;if(finished>1.35){cycles++;size(env.w,env.h)}return}
 const oldX=ball.x,oldY=ball.y,oldR=Math.hypot(oldX,oldY);ball.x+=ball.vx*dt;ball.y+=ball.vy*dt;let d=Math.hypot(ball.x,ball.y),lim=target.r-ballRadius-1,radVel=ball.vx*ball.x+ball.vy*ball.y;
 if(d>=lim&&radVel>0){let nx=ball.x/(d||1),ny=ball.y/(d||1),angle=Math.atan2(ny,nx),gap=Math.abs(Math.atan2(Math.sin(angle-target.angle),Math.cos(angle-target.angle)));
 if(cooldown<=0 && gap<target.gap-Math.asin(ballRadius/target.r)*.5 && oldR<lim+8){target.gone=true;target.flash=1;waves.push({r:target.r,a:1,col:target.col});fx.add(nx*target.r,ny*target.r,target.col,30,120);ASMR.estrella(.27+target.id*.08,nx*.5,2,.16);vibra(14);const speed=baseSpeed*(1+(target.id+1)*.23);ball.x=nx*(target.r+ballRadius+.5);ball.y=ny*(target.r+ballRadius+.5);ball.vx=nx*speed;ball.vy=ny*speed;cooldown=.09;boostFlash=1;
 // Do not process another ring in this substep. The next ring retains its angle.
 return true}
 let dot=ball.vx*nx+ball.vy*ny;ball.vx-=2*dot*nx;ball.vy-=2*dot*ny;ball.x=nx*(lim-1);ball.y=ny*(lim-1);target.flash=.35;fx.add(ball.x,ball.y,target.col,5,48);if(quiet<=0){quiet=.12;ASMR.gota(nx*.5,1.25,.09)}
 }
 // Keep motion alive even after two opposite taps or a numerical edge.
 let s=Math.hypot(ball.vx,ball.vy);if(s<60){ball.vx+=Math.cos(phase)*40;ball.vy+=Math.sin(phase)*40}
 }
 return{size,debug:()=>({passed:ringList.filter(r=>r.gone).length,ringCount:ringList.length,speed:Math.hypot(ball.vx,ball.vy),baseSpeed,cycles,nextAngle:next()?.angle,nextRadius:next()?.r,x:ball.x,y:ball.y}),set:o=>fast=o.mode,down:aim,move:(p,old)=>{if(Math.hypot(p.x-old.x,p.y-old.y)>12)aim(p)},frame(dt,t){const {w,h}=env;satin(ctx,w,h,c);const sim=dt*(S.calma?.60:1)*(fast?1.55:1);phase+=sim;quiet-=dt;cooldown=Math.max(0,cooldown-sim);boostFlash=Math.max(0,boostFlash-dt*1.8);for(let r of ringList){r.angle+=r.spin*sim;r.flash=Math.max(0,r.flash-dt*2)}for(let j=0;j<4;j++){if(step(sim/4))break}
 ctx.save();ctx.translate(center.x,center.y);const current=next();
 for(let i=0;i<ringList.length;i++){let r=ringList[i];if(r.gone)continue;ctx.lineWidth=r===current?6:3;ctx.strokeStyle=mixS(r.col,r===current?.96:.50);ctx.lineCap='round';ctx.shadowBlur=r===current?9+r.flash*20:5;ctx.shadowColor=r.col;ctx.beginPath();ctx.arc(0,0,r.r,r.angle+r.gap,r.angle+TAU-r.gap);ctx.stroke();ctx.shadowBlur=0;
 for(const a of [r.angle+r.gap,r.angle-r.gap])glowDot(ctx,Math.cos(a)*r.r,Math.sin(a)*r.r,r===current?4:2.4,r.col,.85)}
 for(let i=waves.length-1;i>=0;i--){let q=waves[i];q.a-=dt*1.4;q.r+=dt*55;if(q.a<=0){waves.splice(i,1);continue}ctx.strokeStyle=mixS(q.col,q.a*.68);ctx.lineWidth=2+q.a*5;ctx.beginPath();ctx.arc(0,0,q.r,0,TAU);ctx.stroke()}
 trail.push({x:ball.x,y:ball.y});if(trail.length>28)trail.shift();for(let i=0;i<trail.length;i++){let p=trail[i];dotS(ctx,p.x,p.y,1+3*i/trail.length,mixS(current?.col||c[0],i/trail.length*.50))}
 ctx.shadowBlur=16;ctx.shadowColor=current?.col||c[0];glowDot(ctx,ball.x,ball.y,ballRadius+boostFlash*2,current?.col||c[0]);ctx.shadowBlur=0;fx.draw(ctx,dt);ctx.restore();
 ctx.textAlign='center';ctx.fillStyle=c[2];ctx.font='600 13px system-ui';ctx.fillText(ringList.filter(r=>r.gone).length+' / '+ringList.length+' aros',center.x,h-17);if(boostFlash>0){ctx.globalAlpha=Math.min(1,boostFlash*2);ctx.font='500 19px Georgia';ctx.fillText('Impulso · '+(Math.hypot(ball.vx,ball.vy)/baseSpeed).toFixed(1)+'×',center.x,h-40);ctx.globalAlpha=1}if(!current){ctx.fillStyle=c[2];ctx.font='500 23px Georgia';ctx.fillText('Todos los aros',center.x,center.y-10)}
 }};
}

/* Three different matter behaviours: glass marbles, cloud pearls and golden sand. */
function orbitaV3(env,c,v,magnetic=false){
 const {ctx}=env,fx=fxPack();let list=[],pointers=new Map(),ripples=[],mode=false,radius,cx,cy,lastNote=0,hold=0;
 const variant=magnetic?1:v%3, colors=variant===0?['#7fd4ff','#e0b1f9','#f4b9d9']:variant===1?['#f9c1df','#fff3f8','#c8bbf4']:['#ffd582','#f8aa66','#fff0b8'];
 function spawn(x,y,n,explosive=false){for(let i=0;i<n&&list.length<150;i++){const a=rnd(TAU),r=rnd(0,explosive?18:radius*.6),vel=rnd(10,explosive?190:55);list.push({x:x+Math.cos(a)*r,y:y+Math.sin(a)*r,vx:Math.cos(a)*vel,vy:Math.sin(a)*vel,r:variant===2?rnd(2,4):variant===1?rnd(5,10):rnd(6,12),col:pick(colors),glow:0,trail:[]})}}
 function sound(x,high=false){if(lastNote<=0){lastNote=.10;high?ASMR.estrella(.5+(x/cx-.5)*.15,clamp(x/env.w*2-1,-1,1),1,.12):ASMR.gota(clamp(x/env.w*2-1,-1,1),1.15,.13);}}
 function release(p){const q=pointers.get(p.id);if(!q)return;pointers.delete(p.id);let n=0;for(const b of list){let dx=b.x-p.x,dy=b.y-p.y,d=Math.hypot(dx,dy)||1;if(d<radius*.7){b.vx+=dx/d*(135*(1-d/(radius*.75)))+q.vx*.25;b.vy+=dy/d*(135*(1-d/(radius*.75)))+q.vy*.25;b.glow=1;n++}}
 ripples.push({x:p.x,y:p.y,r:10,a:1});fx.add(p.x,p.y,pick(colors),18,95);if(!n)spawn(p.x,p.y,5,true);sound(p.x,true);vibra(12)}
 return{size(w,h){cx=w/2;cy=h*.5;radius=Math.min(w,h)*.41;list=[];pointers.clear();ripples=[];spawn(cx,cy,variant===2?100:variant===1?38:23);},set:o=>mode=o.mode,down:p=>{pointers.set(p.id,{...p,vx:0,vy:0,age:0});ripples.push({x:p.x,y:p.y,r:8,a:.8});fx.add(p.x,p.y,pick(colors),12);sound(p.x);vibra(9)},move:(p,old)=>{const q=pointers.get(p.id);if(q){q.x=p.x;q.y=p.y;q.vx=clamp((p.x-old.x)*12,-200,200);q.vy=clamp((p.y-old.y)*12,-200,200);if(magnetic&&Math.hypot(p.x-old.x,p.y-old.y)>1.5)vibraRoce(110)}},up:release,frame(dt,t){const{w,h}=env,last=dt;lastNote-=dt;dt*=S.calma?.5:1;satin(ctx,w,h,c);let g=ctx.createRadialGradient(cx,cy,0,cx,cy,radius);g.addColorStop(0,mixS(c[1],.18));g.addColorStop(1,mixS(c[2],.05));ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,radius,0,TAU);ctx.fill();ctx.strokeStyle=mixS(c[0],.50);ctx.lineWidth=2;ctx.stroke();ctx.save();ctx.beginPath();ctx.arc(cx,cy,radius+2,0,TAU);ctx.clip();
 for(const q of pointers.values())q.age+=dt;
 for(let b of list){b.glow=Math.max(0,b.glow-dt*1.8);
 for(const q of pointers.values()){let dx=q.x-b.x,dy=q.y-b.y,d=Math.hypot(dx,dy)||1,sign=mode?-1:1;
 const f=variant===0?Math.min(420,80+d*1.5):variant===1?Math.min(300,45+d*1.1):Math.min(430,150+d*.8);
 b.vx+=(dx/d*f*sign+(variant===2?-dy/d*150:variant===0?-dy/d*45:0))*dt;b.vy+=(dy/d*f*sign+(variant===2?dx/d*150:variant===0?dx/d*45:0))*dt;
 if(d<30){b.glow=1;b.vx+=q.vx*.018;b.vy+=q.vy*.018;if(variant===1&&d<10&&b.r>4){b.r-=dt*1.6;sound(b.x,true)}}}
 // gentle drift with actual pair collisions below
 b.vx+=Math.sin(t*.5+b.y*.012)*dt*9;b.vy+=Math.cos(t*.55+b.x*.010)*dt*8;b.vx*=Math.exp(-dt*(variant===1?2.1:1.0));b.vy*=Math.exp(-dt*(variant===1?2.1:1.0));
 let speed=Math.hypot(b.vx,b.vy);if(speed>240){b.vx*=240/speed;b.vy*=240/speed}b.x+=b.vx*dt;b.y+=b.vy*dt;
 let dx=b.x-cx,dy=b.y-cy,d=Math.hypot(dx,dy),max=radius-b.r;if(d>max){let nx=dx/(d||1),ny=dy/(d||1),dot=b.vx*nx+b.vy*ny;b.x=cx+nx*max;b.y=cy+ny*max;if(dot>0){b.vx-=1.7*dot*nx;b.vy-=1.7*dot*ny;if(dot>55){sound(b.x);b.glow=.65}}}}
 if(variant!==2){for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){let a=list[i],b=list[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.001,rr=a.r+b.r;if(d<rr){let nx=dx/d,ny=dy/d,over=(rr-d)*.50;a.x-=nx*over;a.y-=ny*over;b.x+=nx*over;b.y+=ny*over;let impulse=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(impulse>0){impulse*=variant===1?.4:.88;a.vx-=impulse*nx;a.vy-=impulse*ny;b.vx+=impulse*nx;b.vy+=impulse*ny;if(impulse>45){a.glow=b.glow=.7;sound(a.x)}}}}}
 for(let b of list){let sp=Math.hypot(b.vx,b.vy);if(sp>12&&variant!==1){b.trail.push([b.x,b.y]);if(b.trail.length>7)b.trail.shift();for(let i=0;i<b.trail.length;i++)dotS(ctx,b.trail[i][0],b.trail[i][1],Math.max(1,b.r*i/7),mixS(b.col,i/7*.23))}
 if(variant===1){ctx.shadowColor=b.col;ctx.shadowBlur=8;ctx.fillStyle=b.col;ctx.beginPath();ctx.ellipse(b.x,b.y,b.r,b.r*(.85+.16*Math.sin(t+b.x)),0,0,TAU);ctx.fill();ctx.shadowBlur=0;dotS(ctx,b.x-b.r*.24,b.y-b.r*.25,b.r*.3,'#ffffffb0')}else if(variant===2){ctx.fillStyle=b.col;ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,TAU);ctx.fill();if(b.glow>0)dotS(ctx,b.x,b.y,b.r*1.7,mixS('#ffffff',b.glow*.45))}else glowDot(ctx,b.x,b.y,b.r,b.col);
 }
 for(let i=ripples.length-1;i>=0;i--){let q=ripples[i];q.a-=last*1.7;q.r+=last*90;if(q.a<=0){ripples.splice(i,1);continue}ctx.strokeStyle=mixS(c[2],q.a*.55);ctx.lineWidth=2;ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,TAU);ctx.stroke()}
 for(let q of pointers.values()){let r=23+Math.sin(t*3)*3+Math.min(25,q.age*12);ctx.strokeStyle=mixS(c[2],.56);ctx.lineWidth=2;ctx.beginPath();ctx.arc(q.x,q.y,r,0,TAU);ctx.stroke();if(variant===2){ctx.strokeStyle=mixS(c[0],.30);ctx.beginPath();ctx.arc(q.x,q.y,r*1.55,0,TAU);ctx.stroke()}}
 fx.draw(ctx,last);ctx.restore();
 }};
}

/* Distinct spring constants, silhouettes, colors and tactile recipes. */
function slimeV3(env,c,v){
 const {ctx}=env,fx=fxPack();const styles=[
 {r:.32,elastic:23,damp:7,stretch:1.35,texture:'fruta',audio:'gelatinaEs',pink:['#ffe9f3','#fc7aa5','#bc386a']},
 {r:.33,elastic:67,damp:8,stretch:.75,texture:'galaxia',audio:'brillosEs',pink:['#e7e9ff','#7775ce','#30255f']},
 {r:.29,elastic:9,damp:5,stretch:1.9,texture:'miel',audio:'mochiEs',pink:['#fff4bc','#f4b74b','#b76b21']}
 ];let a=styles[v%3],p=[],bubbles=[],fingers=new Map(),cx=0,cy=0,r=0,mode=false,roce=null,force=0,stamp=0;
 function shape(i){let z=i/64*TAU;return r*(v===1?1+.10*Math.cos(5*z):v===2?1+.07*Math.cos(3*z):1+.035*Math.cos(7*z))}
 function base(w,h){cx=w/2;cy=h*.51;r=Math.min(w,h)*a.r;p=Array.from({length:64},(_,i)=>{let z=i/64*TAU,rr=shape(i),x=cx+Math.cos(z)*rr,y=cy+Math.sin(z)*rr;return{x,y,ox:x,oy:y,vx:0,vy:0}});bubbles=Array.from({length:v===2?16:v===1?40:24},(_,i)=>{let z=i*2.39996,l=Math.sqrt((i+.5)/(v===2?16:v===1?40:24))*r*.84;return{x:Math.cos(z)*l,y:Math.sin(z)*l,r:rnd(3,v===1?7:12),pop:0,z}});fingers.clear()}
 function path(){ctx.beginPath();for(let i=0;i<p.length;i++){let x=p[i],q=p[(i+1)%p.length],pr=p[(i+p.length-1)%p.length];if(!i)ctx.moveTo((pr.x+x.x)/2,(pr.y+x.y)/2);ctx.quadraticCurveTo(x.x,x.y,(x.x+q.x)/2,(x.y+q.y)/2)}ctx.closePath()}
 function deformation(x,y){let sx=0,sy=0,sum=0;for(let i=0;i<p.length;i+=4){let n=p[i],w=1/(Math.hypot(cx+x-n.ox,cy+y-n.oy)+15)**2;sum+=w;sx+=(n.x-n.ox)*w;sy+=(n.y-n.oy)*w}return[cx+x+sx/sum,cy+y+sy/sum]}
 function press(q){fingers.set(q.id,{...q,sx:q.x,sy:q.y});if(!roce)roce=ASMR.roce(a.audio);force=.45;ASMR.toca(v===0?'gelatinaAp':v===1?'brillosAp':'mochiAp',{vol:.30,vel:rnd(.85,1.08)});vibra(12);for(let b of bubbles){const[x,y]=deformation(b.x,b.y);if(Math.hypot(x-q.x,y-q.y)<b.r+24&&b.pop<=0){b.pop=1;fx.add(x,y,c[2],13);ASMR.pop(.7,q.x/env.w*2-1);}}}
 return{size:base,set:o=>mode=o.mode,down:press,move:(q,old)=>{let f=fingers.get(q.id);if(!f)return;f.x=q.x;f.y=q.y;force=Math.min(1,Math.hypot(q.x-old.x,q.y-old.y)/15+.2);for(let b of bubbles){if(b.pop>0)continue;const[x,y]=deformation(b.x,b.y);if(Math.hypot(x-q.x,y-q.y)<b.r+14){b.pop=1;fx.add(x,y,c[0],6);if(stamp<=0){stamp=.085;ASMR.pop(v===1?.5:1.2,q.x/env.w*2-1);vibraRoce(80)}}}},up:q=>{fingers.delete(q.id);ASMR.toca(v===0?'gelatinaSo':v===1?'brillosSo':'mochiSo',{vol:.22,vel:rnd(.9,1.05)});fx.add(q.x,q.y,c[0],7,55)},fin:()=>roce?.fin(),frame(dt,t){const{w,h}=env;stamp-=dt;force*=Math.exp(-dt*4);roce?.pon(fingers.size?Math.max(.12,force):0);satin(ctx,w,h,c);for(let step=0;step<3;step++){let dtt=dt/3;for(let i=0;i<p.length;i++){let n=p[i],prev=p[(i+p.length-1)%p.length],next=p[(i+1)%p.length];let tx=n.ox,ty=n.oy;for(let f of fingers.values()){let dx=n.ox-f.sx,dy=n.oy-f.sy,d=Math.hypot(dx,dy),influence=Math.exp(-d*d/(r*r*.80)),stretch=a.stretch*(mode?1.55:1);tx+=(f.x-f.sx)*stretch*influence+dx/(d||1)*r*.20*influence;ty+=(f.y-f.sy)*stretch*influence+dy/(d||1)*r*.20*influence}
 n.vx+=( (tx-n.x)*a.elastic+(prev.x+next.x-2*n.x-(prev.ox+next.ox-2*n.ox))*72-n.vx*a.damp)*dtt;n.vy+=((ty-n.y)*a.elastic+(prev.y+next.y-2*n.y-(prev.oy+next.oy-2*n.oy))*72-n.vy*a.damp)*dtt;n.x=clamp(n.x+n.vx*dtt,8,w-8);n.y=clamp(n.y+n.vy*dtt,30,h-6)}}
 ctx.fillStyle='#0004';ctx.beginPath();ctx.ellipse(cx,cy+r*.97,r*.94,15,0,0,TAU);ctx.fill();path();ctx.save();ctx.shadowColor=a.pink[2];ctx.shadowBlur=22;let g=ctx.createRadialGradient(cx-r*.42,cy-r*.54,2,cx,cy,r*1.55);g.addColorStop(0,a.pink[0]);g.addColorStop(.38,a.pink[1]);g.addColorStop(.95,a.pink[2]);ctx.fillStyle=g;ctx.fill();ctx.shadowBlur=0;ctx.clip();
 if(v===1){for(let k=0;k<70;k++){let z=k*2.4,l=Math.sqrt((k+.5)/70)*r*.96;const[x,y]=deformation(Math.cos(z)*l,Math.sin(z)*l);dotS(ctx,x,y,k%7===0?2.5:1,mixS(k%2?'#fdf1ff':'#d0b8ff',.45+.45*Math.sin(t*1.2+k)**2));}}
 if(v===2){for(let i=0;i<8;i++){ctx.strokeStyle=mixS('#ffdd86',.22+i*.035);ctx.lineWidth=7+i;ctx.beginPath();ctx.ellipse(cx,cy+r*.12,r*(.9-i*.075),r*(.66-i*.05),-.6,0,TAU);ctx.stroke()}}
 for(let b of bubbles){if(b.pop>0){b.pop=Math.max(0,b.pop-dt*.16);continue}const[x,y]=deformation(b.x,b.y);if(v===0){ctx.fillStyle='#f8a3bd90';ctx.strokeStyle='#fff1f7b0';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,b.r*.78,0,TAU);ctx.fill();ctx.stroke();dotS(ctx,x-b.r*.2,y-b.r*.3,b.r*.16,'#fff9')}else if(v===1){ctx.fillStyle='#e6d8ffb0';ctx.beginPath();ctx.moveTo(x,y-b.r);ctx.lineTo(x+b.r*.25,y);ctx.lineTo(x,y+b.r);ctx.lineTo(x-b.r*.25,y);ctx.fill()}else{ctx.strokeStyle='#fff0b89a';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,b.r,b.r*.65,.45,0,TAU);ctx.stroke()}}
 // Inner shadows follow each finger.
 for(let f of fingers.values()){let radius=r*.45;let g=ctx.createRadialGradient(f.x,f.y,2,f.x,f.y,radius);g.addColorStop(0,mixS(a.pink[2],.73));g.addColorStop(1,mixS(a.pink[2],0));ctx.fillStyle=g;ctx.fillRect(f.x-radius,f.y-radius,radius*2,radius*2)}
 ctx.strokeStyle='#fff9';ctx.lineWidth=v===2?8:5;ctx.lineCap='round';ctx.beginPath();ctx.ellipse(cx-r*.16,cy-r*.34,r*.59,r*.42,-.45,3.42,4.95);ctx.stroke();ctx.restore();ctx.strokeStyle=mixS(a.pink[0],.55);ctx.lineWidth=2;path();ctx.stroke();fx.draw(ctx,dt)
 }};
}

/* Press individual crunchy beads, or peel the surface away to reveal a print. */
function crunchV3(env,c,v,peel=false){
 const{ctx}=env,fx=fxPack();let tiles=[],drag=new Map(),w0,h0,sz=25,stamp=0,shown=0,completing=0;
 const labels=peel?['#f7dded','#c3b8ef','#f2dca8']:['#ffe2e8','#f1a5c5','#ffc184'];
 function build(w,h){w0=w;h0=h;sz=Math.min(w*.10,h*.075,39);let cols=8,rows=11;tiles=[];shown=0;completing=0;for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){let x=w*.5+(i-(cols-1)/2)*sz,y=h*.51+(j-(rows-1)/2)*sz;if(peel||Math.hypot((i-3.5)/4.5,(j-5)/6)<1.15)tiles.push({x,y,i,j,p:0,target:0,col:labels[(i+j+(peel?j:0))%labels.length],angle:rnd(-.12,.12),seed:rnd(TAU)})}}
 function touch(p){let changed=0;for(let b of tiles){let d=Math.hypot(p.x-b.x,p.y-b.y);if(d<sz*(peel?.84:.82)&&b.target<1){b.target=1;changed++;shown++;fx.add(b.x,b.y,b.col,peel?6:12,peel?50:120)}}if(changed&&stamp<=0){stamp=.055;ASMR.toca(peel?'hoja':'brillosAp',{vol:peel?.18:.25,vel:rnd(.75,1.25),lado:p.x/w0*2-1});ASMR.pop(.5,p.x/w0*2-1);vibraRoce(75)}}
 return{size:build,down:p=>{drag.set(p.id,p);touch(p)},move:(p,old)=>{let n=Math.max(1,Math.ceil(Math.hypot(p.x-old.x,p.y-old.y)/(sz*.36)));for(let k=1;k<=n;k++)touch({x:old.x+(p.x-old.x)*k/n,y:old.y+(p.y-old.y)*k/n});drag.set(p.id,p)},up:p=>drag.delete(p.id),frame(dt,t){const{w,h}=env;stamp-=dt;satin(ctx,w,h,c,peel);let ww=sz*8.2,hh=sz*11.2,x=w/2-ww/2,y=h*.51-hh/2;ctx.fillStyle=peel?'#fff6e9':'#714665';ctx.shadowColor='#0005';ctx.shadowBlur=24;ctx.beginPath();ctx.roundRect(x-7,y-7,ww+14,hh+14,23);ctx.fill();ctx.shadowBlur=0;
 if(peel){ctx.save();ctx.beginPath();ctx.roundRect(x,y,ww,hh,17);ctx.clip();ctx.fillStyle='#e5ecff';ctx.fillRect(x,y,ww,hh);for(let j=0;j<11;j++)for(let i=0;i<8;i++){let px=x+i*sz+sz/2,py=y+j*sz+sz/2;ctx.fillStyle=(i+j)%2?'#c5d6ef':'#ecd1eb';ctx.fillRect(px-sz*.5,py-sz*.5,sz,sz);if((i+j)%3===0){ctx.fillStyle='#d8a2c1';ctx.beginPath();ctx.moveTo(px,py+6);ctx.bezierCurveTo(px-20,py-9,px-5,py-12,px,py-3);ctx.bezierCurveTo(px+5,py-12,px+20,py-9,px,py+6);ctx.fill()}}ctx.restore()}
 for(let b of tiles){b.p+=(b.target-b.p)*Math.min(1,dt*(peel?8:14));if(b.p>.99)continue;ctx.save();ctx.translate(b.x,b.y);ctx.rotate(peel?b.p*.45:b.angle);if(peel){
 let height=sz*(1-b.p);ctx.shadowColor='#4e365e70';ctx.shadowBlur=5+b.p*12;ctx.shadowOffsetY=4+b.p*5;ctx.fillStyle=b.col;ctx.beginPath();ctx.roundRect(-sz*.48,-sz*.48-b.p*sz*.38,sz*.96,Math.max(1,height),[5,5,8,8]);ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetY=0;ctx.strokeStyle='#fff9';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-sz*.38,-sz*.40);ctx.lineTo(sz*.38,-sz*.40);ctx.stroke();if(b.p>.04){const g=ctx.createLinearGradient(0,-sz*.48,0,sz*.45);g.addColorStop(0,'#fff');g.addColorStop(1,b.col);ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(-sz*.48,-sz*.48-b.p*sz*.38,sz*.96,Math.max(2,height*.25),3);ctx.fill()}
 }else{let rr=sz*.48*(1-b.p),g=ctx.createRadialGradient(-rr*.35,-rr*.4,0,0,0,rr*1.2);g.addColorStop(0,'#fff5ef');g.addColorStop(.4,b.col);g.addColorStop(1,'#bd6e91');ctx.fillStyle='#522e55';ctx.beginPath();ctx.ellipse(0,7,rr,rr*.75,0,0,TAU);ctx.fill();ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,rr,rr*(.89+.08*Math.cos(b.seed)),0,0,TAU);ctx.fill();ctx.strokeStyle='#fff7';ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(-rr*.08,-rr*.12,rr*.69,3.6,5.3);ctx.stroke()}
 ctx.restore()}
 fx.draw(ctx,dt);if(shown===tiles.length){completing+=dt;if(completing<.4&&completing-dt<=0){ASMR.estrella(.55,0,3,.25);vibra(20)}if(completing>.9){ctx.fillStyle=peel?'#69466d':c[2];ctx.textAlign='center';ctx.font='500 21px Georgia';ctx.fillText(peel?'Un corazón debajo':'Todo crujió',w/2,h*.08+24)}}}}
}
MOTORES.anillos=anillosV3;
MOTORES.orbita=(e,c,v)=>orbitaV3(e,c,v);
MOTORES.magnet=(e,c,v)=>orbitaV3(e,c,v,true);
MOTORES.slime=slimeV3;
MOTORES.crunch=(e,c,v)=>crunchV3(e,c,v,false);
MOTORES.peel=(e,c,v)=>crunchV3(e,c,v,true);
TIPS.anillos='Toca para dirigir la esfera. Cada salida le da un impulso.';
TIPS.orbita='Mantén y mueve el dedo para reunirlas. Suelta para hacerlas estallar.';
TIPS.magnet='Mantén pulsado para atraer las perlas; suelta para dispersarlas.';
TIPS.slime='Estira con uno o dos dedos y revienta las burbujitas.';
TIPS.crunch='Arrastra tu dedo por las bolitas. Escucha cada crujido.';
TIPS.peel='Desliza por las capas y descubre lo que hay debajo.';
