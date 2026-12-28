/* Guardarropa (v18): prendas armadas por piezas, estampados y una capa "Encima".
   Las prendas nuevas usan ids desde 100 para no mover las que ya estaban guardadas. */
D13_COLORS.push(['#f7c9d4','#e2a3b3','#ffe4ea'],['#b7dcc8','#90bda6','#dcf1e6'],['#c7b3e6','#a48fca','#e6daf6'],['#f29b6c','#d17a4c','#ffc4a3'],['#2f7d72','#215c54','#63ada1'],['#7b3f8c','#5a2c67','#ab6fbc'],['#6b4a3a','#4d3327','#99745f'],['#a9d4ef','#82b0cf','#d5ecfa'],['#e0457b','#b52f5e','#f584a9']);
D13_COLOR_NAMES.push('Rosa bebé','Menta','Lavanda','Durazno','Esmeralda','Uva','Café','Cielo','Fucsia');
const D18_PRINTS=['Liso','Rayas','Lunares','Cuadros','Corazones','Flores','Estrellas','Rombos','Vertical'];

/* ---------- estampados ---------- */
// Un estampado rellena un trapecio [y1,y2,izq1,der1,izq2,der2] que queda dentro de la prenda.
function d18Print(n,[y1,y2,l1,r1,l2,r2],c){
 if(!n)return '';
 const at=y=>{const k=(y-y1)/(y2-y1);return [l1+(l2-l1)*k,r1+(r2-r1)*k]};
 let a='';
 if(n===1||n===3)for(let y=y1+4;y<y2;y+=n===1?11:15){const [l,r]=at(y);a+=d13L('M'+l+' '+y+'H'+r,c,n===1?4.5:2.6,.85)}
 if(n===3||n===8){const step=n===3?15:10;for(let x=Math.min(l1,l2)+6;x<Math.max(r1,r2);x+=step){
  let from=null,to=null;for(let y=y1;y<=y2;y+=2){const [l,r]=at(y);if(x>=l&&x<=r){if(from===null)from=y;to=y}}
  if(from!==null&&to>from)a+=d13L('M'+x+' '+from+'V'+to,c,n===3?2.6:3,.8)}}
 if(n===2||(n>=4&&n<=7))for(let row=0,y=y1+7;y<y2-2;y+=14,row++){const [l,r]=at(y);for(let x=l+6+(row%2)*7;x<r-4;x+=15){
  if(n===2)a+=d13C(x,y,3,c);
  else if(n===4)a+=d13S('M'+x+' '+(y+4)+'q-10-6-4-9q3-1 4 2q1-3 4-2q6 3-4 9Z',c);
  else if(n===5)a+=[0,1,2,3,4].map(i=>d13C(x+Math.cos(i*1.257)*3,y+Math.sin(i*1.257)*3,2.3,c)).join('')+d13C(x,y,1.8,'#f2b84b');
  else if(n===6)a+=d13S('M'+x+' '+(y-5)+'l1.6 3.4 3.6.4-2.7 2.5.8 3.7-3.3-1.9-3.3 1.9.8-3.7-2.7-2.5 3.6-.4Z',c);
  else a+=d13S('M'+x+' '+(y-5)+'l4 5-4 5-4-5Z',c);}}
 return a;
}
// El color del estampado contrasta con la prenda.
const d18Ink=(b,l)=>{const n=parseInt(b.slice(1),16),lum=((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000;return lum>185?'#d96c85':'#fff8ec'};
const d18Pal=(t,base)=>D13_COLORS[t]||base;
const D18={white:['#fbf8f2','#ddd6ca','#ffffff'],black:['#2f2d35','#1d1b22','#77737f'],cream:['#f7ead0','#e2cda6','#fffaf0'],red:['#d9534f','#b03a39','#f8b0ac'],pink:['#f2a9b8','#dc8699','#ffd9e1'],blue:['#7fa9cc','#5e88ad','#cfe2f0'],navy:['#31466f','#22324f','#8ba3cf'],green:['#8fb58a','#6f946b','#cfe5cb'],olive:['#8a8a68','#6c6c4e','#c3c39f'],yellow:['#f2c95c','#cfa53c','#ffe7a3'],lilac:['#c3aee0','#a48fc6','#e8ddf6'],brown:['#8a5a46','#6b4233','#c99a82'],grey:['#9a98a1','#7b7983','#d3d1d8'],wine:['#8c3049','#69223a','#c76a84'],denim:['#8db4d8','#6b93bb','#dbeaf7'],camel:['#c99a6b','#a97c50','#edcda9'],teal:['#4ea7a0','#37847e','#aee0da'],orange:['#ee8d55','#c96f3b','#ffc39c'],gold:['#d9b45a','#b38f37','#f7e3a6'],silver:['#c9ccd9','#a3a7b8','#f2f3f8']};

/* ---------- arriba ---------- */
const D18_SHAPE={
 reg:[d13TORSO,[250,308,122,178,124,176]],
 crop:['M128 232Q150 244 172 232Q184 236 184 250L181 286Q150 295 119 286L116 250Q116 236 128 232Z',[250,283,122,178,123,177]],
 long:['M127 232Q150 244 173 232Q187 236 187 252L189 332Q150 342 111 332L113 252Q113 236 127 232Z',[250,328,119,181,117,183]],
 tank:['M134 233Q150 264 166 233L173 234Q171 254 184 264L180 314Q150 322 120 314L116 264Q129 254 127 234Z',[270,308,122,178,124,176]],
 strap:['M121 262Q136 254 150 266Q164 254 179 262L180 314Q150 322 120 314Z',[272,308,124,176,124,176]],
 bare:['M118 254Q150 264 182 254L180 314Q150 322 120 314Z',[268,308,123,177,124,176]]};
function d18Chest(g,l,s){
 const t=(x,size,c)=>'<text x="150" y="'+x+'" font-family="Arial,sans-serif" font-weight="bold" font-size="'+size+'" text-anchor="middle" fill="'+c+'">';
 if(g==='heart')return d13P('M150 288q-27-16-12-26q8-4 12 4q4-8 12-4q15 10-12 26Z','#e4575f',D13_INK,2);
 if(g==='star')return d13Star(150,272,17,'#ffd66b');
 if(g==='29')return t(285,34,l)+'29</text>';
 if(g==='fd')return t(280,19,l)+'F&#9829;D</text>';
 if(g==='code')return t(280,22,'#5fe0a8')+'{ ; }</text>';
 if(g==='bolt')return d13P('M156 252L136 278H149L143 298L165 268H152Z','#ffd66b',D13_INK,2);
 if(g==='cat')return d13P('M135 262l2-14 10 8h6l10-8 2 14q4 24-15 24t-15-24Z','#fff6e8',D13_INK,2)+d13C(144,267,2.2,D13_INK)+d13C(156,267,2.2,D13_INK)+d13L('M146 276q4 3 8 0',D13_INK,2);
 if(g==='flower')return [0,1,2,3,4,5].map(i=>d13C(150+Math.cos(i*1.047)*9,272+Math.sin(i*1.047)*9,6,'#ffd66b',D13_INK,1.4)).join('')+d13C(150,272,6,'#8a5a40');
 if(g==='rocket')return d13P('M150 250q14 14 8 36h-16q-6-22 8-36Z','#fdfbf6',D13_INK,2)+d13C(150,267,4.5,'#7fc6e8',D13_INK,1.6)+d13P('M142 286l-8 6 3-13ZM158 286l8 6-3-13Z','#e4575f',D13_INK,1.6)+d13S('M145 288h10l-5 12Z','#f2a65a');
 if(g==='pixel')return [[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2],[1,3],[2,3],[3,3],[2,4]].map(([x,y])=>'<rect x="'+(135+x*6)+'" y="'+(256+y*6)+'" width="6" height="6" fill="#f2889f"/>').join('');
 if(g==='sun')return d13C(150,272,11,'#ffd66b',D13_INK,1.8)+[0,1,2,3,4,5,6,7].map(i=>d13L('M'+(150+Math.cos(i*.785)*15)+' '+(272+Math.sin(i*.785)*15)+'L'+(150+Math.cos(i*.785)*21)+' '+(272+Math.sin(i*.785)*21),'#ffd66b',3.4)).join('');
 return '';
}
// o = {color, shape, sleeve, neck, chest, extra, print}
function d18Top(o,t,p,d){
 const [b,s,l]=d18Pal(t,D18[o.color]),[path,box]=D18_SHAPE[o.shape||'reg'],[skin]=D13_SKINS[d.skin],sleeve=o.sleeve||'short';
 let a='';
 if(sleeve==='long'||sleeve==='puff')a+=d13Sleeves(b,s,sleeve==='puff');
 else if(sleeve==='short')a+=d13Short(b,s,d);
 else a+=d14SkinArms(d);
 if(o.shape==='crop')a+=d13P('M120 282H180V312Q150 320 120 312Z',skin)+d13C(150,300,1.6,D13_INK);
 if(['tank','strap','bare'].includes(o.shape))a+=d13P(d13TORSO,skin);
 a+=d13P(path,b)+d18Print(p,box,d18Ink(b,l));
 if(o.shape==='strap')a+=d13L('M134 260L138 234M166 260L162 234',b,5.5);
 const neck=o.neck||(['tank','strap','bare'].includes(o.shape)?'':'round');
 if(neck==='round')a+=d13L('M136 235q14 12 28 0',s,4.5);
 if(neck==='v')a+=d13P('M136 233L150 260L164 233q-14 9-28 0Z',skin,s,3);
 if(neck==='turtle')a+=d13P('M134 222Q150 230 166 222L168 238Q150 248 132 238Z',b,D13_INK,2.6)+d13L('M138 232q12 7 24 0',s,2.4);
 if(neck==='collar')a+=d13P('M134 232L150 247L137 257L127 238Z',l,D13_INK,2.2)+d13P('M166 232L150 247L163 257L173 238Z',l,D13_INK,2.2);
 if(neck==='hood')a+=d13P('M126 236Q150 268 174 236L166 232Q150 248 134 232Z',s,D13_INK,2.4)+d13L('M141 254v24M159 254v24',l,3.2);
 if(o.extra==='buttons')a+=d13L('M150 250V312',s,2.4)+[258,274,290,306].map(y=>d13C(150,y,3,l,D13_INK,1.4)).join('');
 if(o.extra==='pocket')a+=d13P('M128 290H172L178 308H122Z',b,D13_INK,2.4);
 if(o.extra==='band')a+=d13R(119,306,62,9,4,s,D13_INK,2.2);
 if(o.extra==='bow')a+=d13P('M150 250q-18-12-18 2t18-2q18-12 18 2t-18-2l-8 22M150 250l8 22',l,D13_INK,2.2);
 if(o.extra==='ruffle')a+=d13P('M117 258q8 10 17 0q8 10 16 0q8 10 16 0q8 10 17 0v-8H117Z',l,D13_INK,2);
 if(o.extra==='tie')a+=d13P('M145 248h10l-3 8 5 30-7 9-7-9 5-30Z','#a8455a',D13_INK,2);
 if(o.extra==='stripe')a+=d13L('M118 268Q150 276 182 268M119 280Q150 288 181 280',l,6);
 return a+d18Chest(o.chest,d18Ink(b,l),s);
}

/* ---------- encima ---------- */
// o = {color, long, sleeve, lapel, extra}
function d18Outer(n,t,d){
 const o=D18_OUTER[n];if(!o)return '';
 const [b,s,l]=d18Pal(t,D18[o.color]),y=o.long?392:o.short?290:318,flare=o.long?22:0;
 let a=o.sleeve==='none'?'':o.sleeve==='short'?d13Mirror(d13P('M128 234Q108 238 101 266L121 274L132 252Z',b)):d13Sleeves(b,s,o.sleeve==='puff');
 a+=d13Mirror(d13P('M128 232L141 237L138 '+(y+2)+'Q126 '+(y+4)+' '+(114-flare)+' '+(y-3)+'L116 250Q116 236 128 232Z',b));
 if(o.lapel==='notch')a+=d13Mirror(d13P('M129 232L141 237L144 286L126 262L133 257L124 244Z',l,D13_INK,2.2));
 if(o.lapel==='collar')a+=d13Mirror(d13P('M129 232L143 240L134 258L123 240Z',l,D13_INK,2.2));
 if(o.lapel==='hood')a+=d13Mirror(d13P('M128 232L141 237L139 256Q126 258 120 244Z',s,D13_INK,2.2))+d13L('M136 252v26M164 252v26',l,3);
 if(o.extra==='puff')a+=d13Mirror([262,282,302].map(v=>d13L('M118 '+v+'H137',s,4)).join(''));
 if(o.extra==='zip')a+=d13Mirror(d13L('M138 260V'+(y-2),l,3)+d13L('M121 292l10 8',l,3));
 if(o.extra==='buttons')a+=[272,290,308].map(v=>d13C(133,v,3,l,D13_INK,1.4)).join('');
 if(o.extra==='pockets')a+=d13Mirror(d13R(119,286,16,18,3,s,D13_INK,2));
 if(o.extra==='letter')a+=d13Mirror(d13L('M'+(116)+' '+(y-8)+'H136',l,5))+'<text x="128" y="282" font-family="Arial,sans-serif" font-weight="bold" font-size="17" text-anchor="middle" fill="'+l+'">D</text>'+'<text x="172" y="282" font-family="Arial,sans-serif" font-weight="bold" font-size="17" text-anchor="middle" fill="'+l+'">F</text>';
 if(o.extra==='trim')a+=d13Mirror(d13L('M138 240V'+y,l,5.5));
 if(o.extra==='flowers')a+=d13Mirror([[126,268],[121,306],[131,340],[116,366],[128,376]].filter(([,v])=>v<y).map(([x,v])=>d13Star(x,v,6,l)).join(''));
 if(o.long&&o.extra!=='flowers')a+=d13Mirror(d13R(110,302,28,9,3,s,D13_INK,2));
 return a;
}
const D18_OUTER={
 100:{color:'denim',lapel:'collar',extra:'pockets'},101:{color:'black',lapel:'notch',extra:'zip',short:true},102:{color:'camel',lapel:'notch',long:true},103:{color:'pink',extra:'buttons'},
 104:{color:'lilac',extra:'puff',sleeve:'puff'},105:{color:'navy',lapel:'notch',extra:'buttons'},106:{color:'green',sleeve:'none',extra:'pockets'},107:{color:'grey',lapel:'hood',extra:'zip'},
 108:{color:'wine',extra:'letter',sleeve:'long'},109:{color:'cream',long:true,sleeve:'puff',extra:'flowers'},110:{color:'red',extra:'puff',sleeve:'none'},111:{color:'yellow',lapel:'hood',long:true},
 112:{color:'brown',lapel:'collar',extra:'trim'},113:{color:'white',lapel:'notch',long:true,extra:'buttons'},114:{color:'teal',sleeve:'short',extra:'trim'}};

/* ---------- abajo ---------- */
// Pantalón o short: o,i = medio ancho exterior e interior en la orilla; y = largo.
function d18Legged(o,b,s,l,p){
 const y=o.y||426,out=o.o||42,inn=o.i||6,flare=o.kind==='flare';
 const side=q=>flare?'L'+(150+q*27)+' 372L'+(150+q*46)+' '+y:'L'+(150+q*out)+' '+y;
 const hem=flare?[46,6]:[out,inn];
 let a=d13P('M121 306Q150 312 179 306'+side(1)+'Q'+(150+(hem[0]+hem[1])/2)+' '+(y+5)+' '+(150+hem[1])+' '+y+'L150 350L'+(150-hem[1])+' '+y+'Q'+(150-(hem[0]+hem[1])/2)+' '+(y+5)+' '+(150-hem[0])+' '+y+(flare?'L123 372':'')+'Z',b);
 if(p){const end=Math.min(y-4,y>380?392:y-4),w=Math.min(out,hem[0])-4;a+=[-1,1].map(q=>{const x0=150+q*5,x1=150+q*25,x2=150+q*(o.y&&o.y<380?(out-5):10),x3=150+q*(o.y&&o.y<380?(inn+4):22);return d18Print(p,q<0?[318,end,x1,x0,Math.min(x2,x3),Math.max(x2,x3)]:[318,end,x0,x1,Math.min(x2,x3),Math.max(x2,x3)],d18Ink(b,l))}).join('')}
 a+=d13L('M121 308q29 6 58 0',s,6)+d13L('M150 312v34',s,2.4);
 if(o.extra==='cuff')a+=d13Mirror(d13R(150-out-1,y-9,out-inn+2,11,4,s,D13_INK,2.4));
 if(o.extra==='pockets')a+=d13Mirror(d13R(112,358,23,27,4,b,D13_INK,2.4)+d13L('M112 366h23',s,3));
 if(o.extra==='rips')a+=d13Mirror(d13L('M118 368l18 2M120 374l13 1M124 396l14-2',l,3));
 if(o.extra==='side')a+=d13Mirror(d13L('M123 312L'+(150-out+5)+' '+(y-3),l,4.5));
 if(o.extra==='belt')a+=d13R(122,303,56,9,3,'#5c3b2e',D13_INK,2)+d13R(144,302,12,11,2,'#f0c878',D13_INK,2);
 if(o.extra==='lace')a+=d13L('M145 312q-5 14-9 18M155 312q5 14 9 18',l,2.6);
 return a;
}
function d18Skirt(o,b,s,l,p){
 const y=o.y||360,w=o.w||46;
 let a=d13P('M123 304Q150 310 177 304L'+(150+w)+' '+y+'Q150 '+(y+13)+' '+(150-w)+' '+y+'Z',b)+d18Print(p,[314,y-3,127,173,155-w,145+w],d18Ink(b,l));
 if(o.extra==='pleats')a+=[-2,-1,0,1,2].map(i=>d13L('M'+(150+i*11)+' 314L'+(150+i*w*.42)+' '+(y+4),s,2.6)).join('');
 if(o.extra==='tiers')a+=[.34,.67].map(k=>{const v=304+(y-304)*k,h=27+(w-27)*k;return d13L('M'+(150-h)+' '+v+'q'+h+' 12 '+(2*h)+' 0',l,4)}).join('');
 if(o.extra==='buttons')a+=d13L('M150 310V'+(y+4),s,2.4)+[322,340,358,376].filter(v=>v<y).map(v=>d13C(150,v,3,l,D13_INK,1.4)).join('');
 if(o.extra==='slit')a+=d13P('M168 '+(y+7)+'L164 '+(y-60)+'L180 '+(y+5)+'Z',l,D13_INK,2);
 if(o.extra==='tulle')a+=[-.6,0,.6].map(k=>d13L('M'+(150+k*20)+' 316Q'+(150+k*w)+' '+(y-30)+' '+(150+k*w*1.3)+' '+(y+4),l,6,.7)).join('');
 return a+d13L('M122 308q28 6 56 0',s,7);
}
const d18Lower=(o,b,s,l,p)=>o.kind==='skirt'?d18Skirt(o,b,s,l,p):d18Legged(o,b,s,l,p);
const d18Bare=o=>!!o&&(o.kind==='skirt'||(o.y||426)<400);
function d18Bottom(n,t,p){const o=D18_BOTTOMS[n],[b,s,l]=d18Pal(t,D18[o.color]);return d18Lower(o,b,s,l,p)}
const D18_BOTTOMS={
 100:{color:'black',o:30,i:8},101:{color:'denim',kind:'flare'},102:{color:'cream',o:52,i:4},103:{color:'grey',o:32,i:8,extra:'cuff'},104:{color:'denim',o:38,i:7,extra:'rips'},105:{color:'olive',o:44,i:5,extra:'pockets'},
 106:{color:'brown',o:38,i:7,extra:'belt'},107:{color:'pink',o:42,i:6,extra:'side'},108:{color:'black',y:354,o:36,i:4},109:{color:'camel',y:384,o:38,i:6,extra:'belt'},110:{color:'white',y:360,o:36,i:5,extra:'lace'},
 111:{color:'black',kind:'skirt',y:352,w:40},112:{color:'denim',kind:'skirt',y:358,w:40,extra:'buttons'},113:{color:'red',kind:'skirt',y:362,w:52,extra:'pleats'},114:{color:'white',kind:'skirt',y:396,w:58,extra:'tiers'},
 115:{color:'wine',kind:'skirt',y:420,w:44,extra:'slit'},116:{color:'lilac',kind:'skirt',y:380,w:66,extra:'tulle'},117:{color:'camel',kind:'skirt',y:410,w:58,extra:'buttons'},
 118:{color:'navy',o:42,i:6},119:{color:'navy',o:32,i:8,extra:'side'},120:{color:'red',y:366,o:38,i:4,extra:'side'}};

/* ---------- conjuntos ---------- */
// Vestido = top + falda; mono = top + pantalón. o.top y o.low comparten el color si no dicen otro.
function d18Outfit(n,t,p,d){
 const o=D18_OUTFITS[n],color=o.color,top={color,...o.top},low={color,...o.low};
 const [b,s,l]=d18Pal(t,D18[low.color]);
 let a=d18Top(top,o.top.color?0:t,o.top.color?0:p,d)+d18Lower(low,...d18Pal(o.low.color?0:t,D18[low.color]),o.low.color?0:p);
 if(o.sash)a+=d13P('M123 296Q150 304 177 296L178 310Q150 318 122 310Z',D18[o.sash][0],D13_INK,2.4);
 if(o.extra==='cape')a=d13P('M128 236Q96 250 74 402Q96 414 120 400L124 300L176 300L180 400Q204 414 226 402Q204 250 172 236Z',D18.red[0])+a+d13L('M130 236q20 14 40 0','#e8c15a',5);
 if(o.extra==='sequins')a+=[[134,262],[162,256],[150,282],[138,300],[170,296],[128,330],[158,338],[142,360],[176,368],[122,380],[160,392]].map(([x,v])=>d13Star(x,v,3.6,'#fff6d8')).join('');
 if(o.extra==='belt')a+=d13R(120,302,60,14,4,D18.gold[0],D13_INK,2.4)+d13C(150,309,9,D18.gold[2],D13_INK,2)+d13Star(150,309,6,'#c9374a');
 if(o.extra==='apron')a+=d13P('M132 268H168L174 372Q150 380 126 372Z',D18.white[0],D13_INK,2.4)+d13L('M132 268L140 236M168 268L160 236',D18.white[1],4)+d13R(138,316,24,18,4,D18.white[1],D13_INK,2);
 if(o.extra==='space')a+=d13R(131,260,38,30,5,'#e8ebf2')+d13C(141,270,4,'#e4575f')+d13C(153,270,4,'#5fe0a8')+d13L('M137 281h26','#31466f',4)+d13Mirror(d13L('M90 304l20 8M108 250l18 8','#e4575f',5));
 if(o.extra==='charro')a+=d13Mirror([330,352,374,396].map(v=>d13C(150-10-(v-306)*.17,v,3,D18.silver[2],D13_INK,1.2)).join('')+d13L('M121 250q10 8 4 20t4 16',D18.silver[0],3))+d13P('M150 246q-20-12-20 4t20-4q20-12 20 4t-20-4l-9 20M150 246l9 20',D18.red[0],D13_INK,2);
 if(o.extra==='kigu')a+=d13C(150,286,24,D18.cream[0],D13_INK,2.4)+d13L('M144 280l2 4M156 280l-2 4M143 296q7 6 14 0',D13_INK,3);
 return a;
}
const D18_OUTFITS={
 // vestidos y monos
 100:{color:'red',top:{shape:'strap',sleeve:'none'},low:{kind:'skirt',y:372,w:54},sash:'red'},
 101:{color:'black',top:{sleeve:'long',neck:'turtle'},low:{kind:'skirt',y:358,w:38},sash:'black'},
 102:{color:'yellow',top:{shape:'tank',sleeve:'none'},low:{kind:'skirt',y:396,w:62,extra:'tiers'}},
 103:{color:'wine',top:{shape:'bare',sleeve:'none'},low:{kind:'skirt',y:438,w:72},extra:'sequins'},
 104:{color:'white',top:{shape:'bare',sleeve:'none',extra:'ruffle'},low:{kind:'skirt',y:438,w:80,extra:'tulle'},sash:'silver'},
 105:{color:'pink',top:{sleeve:'puff',neck:'round'},low:{kind:'skirt',y:436,w:78,extra:'tulle'},sash:'gold',extra:'sequins'},
 106:{color:'green',top:{sleeve:'long',neck:'turtle'},low:{kind:'skirt',y:420,w:40,extra:'slit'}},
 107:{color:'white',top:{shape:'bare',sleeve:'none',extra:'ruffle'},low:{kind:'skirt',y:402,w:66,color:'red',extra:'tiers'},sash:'green'},
 108:{color:'denim',top:{sleeve:'short',neck:'collar',extra:'buttons'},low:{o:42,i:6},sash:'brown'},
 109:{color:'olive',top:{shape:'tank',sleeve:'none'},low:{y:362,o:36,i:5},sash:'brown'},
 110:{color:'lilac',top:{sleeve:'puff',neck:'v'},low:{o:54,i:4},sash:'lilac'},
 111:{color:'red',top:{sleeve:'long',neck:'turtle',chest:'star'},low:{kind:'skirt',y:358,w:48,color:'green',extra:'pleats'}},
 112:{color:'teal',top:{shape:'strap',sleeve:'none'},low:{kind:'skirt',y:418,w:56,extra:'slit'}},
 113:{color:'navy',top:{sleeve:'long',neck:'collar',extra:'bow'},low:{kind:'skirt',y:356,w:48,extra:'pleats'}},
 114:{color:'silver',top:{shape:'tank',sleeve:'none'},low:{kind:'skirt',y:352,w:42},extra:'sequins'},
 115:{color:'pink',top:{shape:'bare',sleeve:'none'},low:{y:372,o:30,i:6},extra:'belt'},
 // disfraces compartidos
 130:{color:'white',top:{sleeve:'long',neck:'round'},low:{o:38,i:8,extra:'cuff'},extra:'space'},
 131:{color:'green',top:{sleeve:'puff',neck:'hood'},low:{o:42,i:6,extra:'cuff'},extra:'kigu'},
 132:{color:'brown',top:{sleeve:'puff',neck:'hood'},low:{o:42,i:6,extra:'cuff'},extra:'kigu'},
 133:{color:'white',top:{sleeve:'long',neck:'collar',extra:'buttons'},low:{o:36,i:7,color:'black'},extra:'apron'},
 134:{color:'black',top:{sleeve:'long',neck:'collar'},low:{o:34,i:7},extra:'charro'},
 135:{color:'red',top:{sleeve:'long',neck:'round',chest:'star'},low:{o:40,i:7,color:'white',extra:'side'},sash:'white'},
 // para Dani
 150:{color:'navy',top:{sleeve:'long',neck:'collar',extra:'tie'},low:{o:36,i:7},sash:'navy'},
 151:{color:'grey',top:{sleeve:'long',neck:'collar',extra:'buttons'},low:{o:36,i:7},sash:'black'},
 152:{color:'green',top:{sleeve:'short',neck:'v',chest:'29'},low:{y:368,o:36,i:5,color:'white',extra:'side'}},
 153:{color:'red',top:{sleeve:'long',neck:'round',extra:'stripe'},low:{o:34,i:8,color:'green',extra:'cuff'}},
 154:{color:'teal',top:{sleeve:'short',neck:'v',extra:'pocket'},low:{o:38,i:8,extra:'lace'}},
 155:{color:'white',top:{sleeve:'short',neck:'round',chest:'sun'},low:{y:368,o:38,i:4,color:'teal'}},
 156:{color:'grey',top:{sleeve:'long',neck:'hood',extra:'pocket'},low:{o:32,i:8,extra:'cuff'}},
 157:{color:'camel',top:{sleeve:'short',neck:'collar',extra:'buttons'},low:{y:380,o:38,i:6,extra:'pockets'},sash:'brown'},
 158:{color:'blue',top:{sleeve:'long',neck:'round',chest:'code'},low:{o:40,i:6,extra:'lace'}},
 // luchadores
 170:{color:'silver',top:{shape:'tank',sleeve:'none',neck:''},low:{y:358,o:34,i:5},extra:'belt'},
 171:{color:'red',top:{shape:'bare',sleeve:'none'},low:{y:356,o:34,i:4},extra:'cape'}};
const d18Legs=n=>{const o=D18_OUTFITS[n];return d18Bare({kind:o.low.kind,y:o.low.y})};
const d18Over=n=>{const o=D18_OUTFITS[n];return o.low.kind!=='skirt'&&!d18Legs(n)};

/* ---------- zapatos ---------- */
function d18Shoes(n,t){
 const o=D18_SHOES[n],[b,s,l]=d18Pal(t,D18[o.color]),k=o.kind;
 const foot='M123 424Q136 418 147 424L149 438Q149 446 134 446H122Q112 445 114 438Q116 432 123 430Z',boot=y=>'M122 '+y+'Q136 '+(y-4)+' 148 '+y+'L149 438Q149 446 134 446H122Q112 445 114 438Q116 431 122 429Z';
 let a;
 if(k==='sneaker')a=d13P(foot,b)+d13L('M116 440q16 5 32 0',l,4)+d13L('M126 427l15 3M126 434l15 2',s,2.6);
 else if(k==='high')a=d13P(boot(410),b)+d13L('M116 440q16 5 32 0',l,4)+d13L('M127 417l15 2M126 425l16 2M126 433l15 1',l,2.4)+d13C(127,414,3,s);
 else if(k==='boot')a=d13P(boot(398),b)+d13L('M123 405h25M116 440q16 5 32 0',s,3.4);
 else if(k==='tall')a=d13P(boot(366),b)+d13L('M123 374h25M116 440q16 5 32 0',s,3.4)+d13L('M128 380v46',l,3,.8);
 else if(k==='cowboy')a=d13P(boot(386),b)+d13L('M123 394q12 12 25 0M128 404q8 14 15 0M116 440q16 5 32 0',l,2.8);
 else if(k==='sandal')a=d13E(132,437,15,9,D13_SKINS[1][0],D13_INK,2.4)+d13P('M114 440Q132 446 149 440L148 447Q132 452 115 447Z',b,D13_INK,2.4)+d13L('M118 434l14 5 14-7',b,5);
 else if(k==='heel')a=d13P('M122 432Q134 440 148 430L149 440Q136 448 118 446Q114 438 122 432Z',b)+d13P('M143 440l5 10h-7Z',s,D13_INK,2)+d13L('M124 430q11-6 22-2',b,3.6);
 else if(k==='platform')a=d13P(foot,b)+d13R(113,440,37,11,4,l,D13_INK,2.4)+d13L('M124 427q12-6 23 0',s,4);
 else if(k==='loafer')a=d13P(foot,b)+d13P('M123 428q12 5 23 0l1 8q-12 5-25 0Z',s,D13_INK,2)+d13L('M128 433h13',l,3);
 else a=d13P(foot,b)+d13C(122,422,6,b,D13_INK,2)+d13C(144,421,6,b,D13_INK,2)+d13C(128,431,2,D13_INK)+d13C(139,430,2,D13_INK)+d13E(134,437,4,3,s);
 return d13Mirror(a);
}
const D18_SHOES={
 100:{kind:'high',color:'red'},101:{kind:'high',color:'black'},102:{kind:'sneaker',color:'lilac'},103:{kind:'sneaker',color:'navy'},104:{kind:'sneaker',color:'green'},105:{kind:'boot',color:'black'},106:{kind:'tall',color:'black'},
 107:{kind:'tall',color:'white'},108:{kind:'cowboy',color:'camel'},109:{kind:'sandal',color:'brown'},110:{kind:'sandal',color:'gold'},111:{kind:'heel',color:'red'},112:{kind:'heel',color:'black'},113:{kind:'heel',color:'silver'},
 114:{kind:'platform',color:'pink'},115:{kind:'platform',color:'black'},116:{kind:'loafer',color:'brown'},117:{kind:'loafer',color:'black'},118:{kind:'plush',color:'grey'},119:{kind:'plush',color:'yellow'},120:{kind:'boot',color:'camel'},121:{kind:'high',color:'white'}};

/* ---------- prendas de arriba ---------- */
const D18_TOPS={
 100:{color:'white'},101:{color:'black'},102:{color:'white',shape:'crop'},103:{color:'pink',shape:'crop',sleeve:'long'},104:{color:'white',shape:'tank',sleeve:'none'},105:{color:'black',shape:'strap',sleeve:'none'},106:{color:'red',shape:'bare',sleeve:'none'},
 107:{color:'cream',sleeve:'long',neck:'turtle'},108:{color:'pink',chest:'heart'},109:{color:'navy',chest:'29'},110:{color:'white',chest:'fd'},111:{color:'black',chest:'bolt'},112:{color:'yellow',chest:'flower'},113:{color:'lilac',chest:'cat'},
 114:{color:'white',sleeve:'puff',neck:'v',extra:'ruffle'},115:{color:'blue',sleeve:'long',neck:'collar',extra:'buttons'},116:{color:'cream',sleeve:'puff',neck:'collar',extra:'bow'},117:{color:'green',shape:'long',sleeve:'long',neck:'hood',extra:'pocket'},
 118:{color:'red',sleeve:'long',extra:'stripe'},119:{color:'teal',neck:'v'},120:{color:'orange',shape:'crop',chest:'sun'},121:{color:'black',chest:'code'},122:{color:'grey',chest:'rocket'},123:{color:'black',chest:'pixel'},
 124:{color:'grey',shape:'long',sleeve:'long',extra:'band'},125:{color:'white',shape:'tank',sleeve:'none',chest:'star'},126:{color:'white',sleeve:'long',neck:'collar',extra:'tie'},127:{color:'camel',neck:'collar',extra:'buttons'},128:{color:'navy',sleeve:'long',neck:'hood',extra:'pocket'},129:{color:'green',neck:'v',chest:'29',extra:'band'}};

/* ---------- catálogo ---------- */
(()=>{
 const add=(g,slot,list)=>D17_CAT[g][slot].push(...list);
 add('fer','top',[[100,'Playera blanca'],[101,'Playera negra'],[102,'Top corto'],[103,'Crop de manga'],[104,'Tirantes anchos'],[105,'Tirantes finos'],[106,'Strapless'],[107,'Cuello alto'],[108,'Playera corazón'],[109,'Playera del 29'],[110,'Playera F y D'],[111,'Rayo'],[112,'Margarita'],[113,'Gatito'],[114,'Blusa de olanes'],[115,'Camisa azul'],[116,'Blusa con moño'],[117,'Sudadera larga'],[118,'Suéter marinero'],[119,'Cuello en V'],[120,'Crop de sol'],[122,'Cohete'],[123,'Pixel corazón'],[124,'Suéter gigante'],[125,'Tank estrella']]);
 add('dani','top',[[100,'Playera blanca'],[107,'Cuello alto'],[109,'Playera del 29'],[110,'Playera F y D'],[111,'Rayo'],[121,'Playera de código'],[122,'Cohete'],[123,'Pixel corazón'],[104,'Tank blanca'],[115,'Camisa azul'],[126,'Camisa con corbata'],[127,'Camisa camel'],[117,'Sudadera verde'],[128,'Sudadera marino'],[118,'Suéter marinero'],[119,'Cuello en V'],[124,'Suéter gigante'],[129,'Jersey del 29']]);
 const outer=[[100,'Mezclilla'],[101,'Piel negra'],[102,'Gabardina'],[105,'Blazer'],[106,'Chaleco'],[107,'Sudadera abierta'],[108,'Universitaria'],[104,'Chamarra inflada'],[110,'Chaleco inflado'],[111,'Impermeable'],[112,'Gamuza'],[114,'Camisa abierta']];
 D17_CAT.fer.outer=[...outer,[103,'Cárdigan rosa'],[109,'Kimono'],[113,'Abrigo blanco']];
 D17_CAT.dani.outer=[...outer,[113,'Bata de laboratorio']];
 add('fer','bottom',[[100,'Skinny'],[101,'Acampanado'],[102,'Palazzo'],[103,'Jogger'],[104,'Jeans rotos'],[105,'Cargo'],[106,'Con cinturón'],[107,'Deportivo'],[118,'Marino'],[108,'Shorts negros'],[109,'Bermuda'],[110,'Short blanco'],[111,'Mini negra'],[112,'Mini mezclilla'],[113,'Falda roja'],[114,'Falda de olanes'],[115,'Falda larga'],[116,'Tutú'],[117,'Falda midi']]);
 add('dani','bottom',[[100,'Entubado'],[102,'Muy ancho'],[103,'Jogger'],[104,'Jeans rotos'],[105,'Cargo olivo'],[106,'Con cinturón'],[118,'Marino'],[119,'Pants con franja'],[108,'Short negro'],[109,'Bermuda'],[110,'Short blanco'],[120,'Short rojo']]);
 add('fer','dress',[[100,'Vestido rojo'],[101,'Negro de cuello alto'],[102,'Amarillo de verano'],[103,'Gala vino'],[104,'Vestido blanco'],[105,'Princesa'],[106,'Tubo verde'],[107,'Fiesta mexicana'],[108,'Mono de mezclilla'],[109,'Mono corto'],[110,'Mono lila'],[111,'Navideño'],[112,'Satín'],[113,'Colegiala'],[114,'Brillos'],[115,'Heroína'],[170,'Luchadora plateada'],[130,'Astronauta'],[131,'Pijama dino'],[132,'Pijama osito'],[133,'Chef'],[134,'Charra'],[135,'Invierno']]);
 add('dani','dress',[[150,'Traje marino'],[151,'Traje gris'],[152,'Uniforme de fut'],[153,'Navideño'],[154,'Doctor'],[155,'Verano'],[156,'Pants completo'],[157,'Explorador'],[158,'Hackatón'],[171,'Luchador con capa'],[130,'Astronauta'],[131,'Pijama dino'],[132,'Pijama osito'],[133,'Chef'],[134,'Charro'],[135,'Invierno']]);
 add('fer','shoes',[[100,'Botitas rojas'],[101,'Botitas negras'],[121,'Botitas blancas'],[102,'Tenis lila'],[104,'Tenis verdes'],[105,'Botines negros'],[120,'Botines camel'],[106,'Botas altas'],[107,'Botas blancas'],[108,'Vaqueras'],[109,'Huaraches'],[110,'Sandalias doradas'],[111,'Tacones rojos'],[112,'Tacones negros'],[113,'Tacones plata'],[114,'Plataformas rosas'],[115,'Plataformas negras'],[116,'Mocasines'],[118,'Pantuflas gato'],[119,'Pantuflas pollito']]);
 add('dani','shoes',[[100,'Botitas rojas'],[101,'Botitas negras'],[121,'Botitas blancas'],[103,'Tenis marino'],[104,'Tenis verdes'],[105,'Botines negros'],[120,'Botines camel'],[108,'Vaqueras'],[109,'Huaraches'],[116,'Mocasines cafés'],[117,'Mocasines negros'],[118,'Pantuflas gato'],[119,'Pantuflas pollito']]);
})();
