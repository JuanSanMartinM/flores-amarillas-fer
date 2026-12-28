/* Fer y Dani (v17), dibujo chibi original sobre un mismo esqueleto.
   Lienzo 300x460: cabeza en (150,145), hombros y=236, cintura y=312, suelo y=446.
   Fer se dibuja un poco más baja y Dani más alto y ancho, como en sus fotos. */
const D13_INK='#43292a';
const D13_SKINS=[['#ffe2cf','#f2bfa6','#c4866d','#ff9d93'],['#f6cba8','#e2a883','#ac7053','#f4877a'],['#e3ab80','#c98d63','#925a3b','#e5735f'],['#bd8058','#a06643','#6d4029','#c85f4f'],['#8e5a3d','#74452d','#4e2c1c','#a94f43']];
// [contorno/base oscura, base, luz]
const D13_HAIRCOL=[['#2c1a18','#4a2c26','#80554a'],['#111014','#25222b','#514c60'],['#3f2418','#784528','#b87a50'],['#5f231b','#9c3f2c','#dc7a55'],['#6b4a22','#b08142','#e9bf78'],['#431f38','#7d3766','#c0699f'],['#1d2b4a','#2f477a','#6d8cc4'],['#4a4850','#8b8894','#cfccd6']];
const D13_FABRICS=[
 ['#f7ead0','#e2cda6','#fffaf0'],['#8a5a46','#6b4233','#b8866c'],['#7fa9cc','#5e88ad','#b4d0e6'],['#f2a9b8','#dc8699','#ffd3dc'],
 ['#8db4d8','#6b93bb','#c3daf0'],['#8b6452','#6c4a3c','#b79180'],['#f6e8cf','#ddc9a5','#fffaee'],['#6d6873','#524e59','#9b95a3'],
 ['#a9c49b','#87a57b','#d2e3c6'],['#c97f68','#aa624f','#efb39b'],['#e8cfa6','#cdb083','#fbebcb'],['#b9a6d6','#9985ba','#ded0f0'],
 null,null,null,null,['#86c4cf','#62a3b0','#c3e8ee'],['#b694cf','#9674b0','#dcc6ec'],['#8c3f57','#6b2c41','#c0728a']];
// El índice 0 es el color original de cada prenda.
const D13_COLORS=[null,['#d59d72','#b67d55','#f3cba6'],['#b8b0ab','#968d88','#e3ddd9'],['#a9b98b','#88996b','#d3dfbc'],['#ee9fae','#d37c8d','#ffd0d8'],['#8fb6dd','#6c93bd','#c8ddf3'],['#5d5970','#434055','#8a859f'],
 ['#2f2d35','#1d1b22','#5f5b6b'],['#fbf8f2','#ddd6ca','#ffffff'],['#d9534f','#b03a39','#f49894'],['#31466f','#22324f','#6680b0'],['#e8b84a','#c4932c','#ffdb8a']];
const D13_COLOR_NAMES=['Original','Camel','Piedra','Oliva','Rosa','Azul','Noche','Negro','Blanco','Rojo','Marino','Mostaza'];

const d13P=(d,f='none',s=D13_INK,w=3,more='')=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round" '+more+'/>';
const d13S=(d,f,o=1)=>'<path d="'+d+'" fill="'+f+'" opacity="'+o+'"/>';
const d13L=(d,c=D13_INK,w=2,o=1)=>d13P(d,'none',c,w,'opacity="'+o+'"');
const d13E=(x,y,rx,ry,f,s='none',w=0,o=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" opacity="'+o+'"/>';
const d13C=(x,y,r,f,s='none',w=0,o=1)=>d13E(x,y,r,r,f,s,w,o);
const d13R=(x,y,w,h,r,f,s=D13_INK,sw=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
const d13G=(a,t)=>'<g transform="'+t+'">'+a+'</g>';
const d13N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const d13Mirror=a=>a+d13G(a,'translate(300 0) scale(-1 1)');
const d13Blob=(list,f,s)=>list.map(([x,y,r])=>d13C(x,y,r,s,s,6)).join('')+list.map(([x,y,r])=>d13C(x,y,r,f)).join('');
const d13Star=(x,y,r,f)=>d13P('M'+x+' '+(y-r)+'L'+(x+r*.32)+' '+(y-r*.32)+' '+(x+r)+' '+y+' '+(x+r*.32)+' '+(y+r*.32)+' '+x+' '+(y+r)+' '+(x-r*.32)+' '+(y+r*.32)+' '+(x-r)+' '+y+' '+(x-r*.32)+' '+(y-r*.32)+'Z',f,D13_INK,1.6);

/* ---------- cara ---------- */
const D13_EYECOL=['#8a5540','#4a2b22','#b0772f','#5f8a5a','#56708f'];
function d13Head(d,male){
 const [skin,shade,dark,blush]=D13_SKINS[d.skin],hair=D13_HAIRCOL[d.hairTone]||D13_HAIRCOL[0],iris=D13_EYECOL[d.eyes]||D13_EYECOL[0];
 let a=d13Mirror(d13E(79,160,13,18,skin,D13_INK,3)+d13L('M76 153q8 5 3 15',dark,2,.6));
 a+=d13P(male?'M150 58C105 58 80 90 80 138C80 170 80 190 93 206Q110 227 134 231Q150 233 166 231Q190 227 207 206C220 190 220 170 220 138C220 90 195 58 150 58Z':'M150 58C105 58 80 90 80 138C78 168 80 189 101 207C115 221 132 229 150 229C168 229 185 221 199 207C220 189 222 168 220 138C220 90 195 58 150 58Z',skin,D13_INK,3);
 if(male){
  a+=d13S('M93 202Q110 227 134 231Q150 233 166 231Q190 227 207 202Q190 217 166 220Q150 222 134 220Q110 217 93 202Z',shade,.5);
  if(d.beard===1)a+=d13S('M88 184Q96 220 134 231Q150 233 166 231Q204 220 212 184Q196 204 176 200Q164 188 150 190Q136 188 124 200Q104 204 88 184Z',hair[0],.2);
  if(d.beard===2)a+=d13S('M130 193q20-10 40 0q-8-1-20-2q-12 1-20 2ZM135 214q15 7 30 0q0 15-15 15t-15-15Z',hair[0],.75);
  if(d.beard===3)a+=d13S('M86 176Q92 222 134 232Q150 234 166 232Q208 222 214 176Q206 200 182 198Q166 186 150 190Q134 186 118 198Q94 200 86 176Z',hair[0],.62);
 }else a+=d13Mirror(d13E(105,186,15,9,blush,'none',0,d.lip?.7:.38));
 // ojos
 const rx=male?8.5:13,ry=male?10:(d.eyeStyle===1?14:17),y=158;
 const open=x=>male?d13E(x,y,rx,ry,'#24150f')+d13E(x,y+3,rx*.62,ry*.5,iris,'none',0,.85)+d13C(x-2.5,y-3.5,2.8,'#fff')+d13L('M'+(x-13)+' '+(y-9)+'q13-7 27 0',D13_INK,3.6)
  :d13E(x,y,rx,ry,'#2e1c1a')+d13E(x,y+5,rx*.72,ry*.52,iris)+d13C(x,y-1,rx*.42,'#1d100f')+d13C(x-4.5,y-7,4.8,'#fff')+d13C(x+5,y+8,2.4,'#fff')+d13L('M'+(x-16)+' '+(y-ry+9)+'q6-15 19-13q10 1 14 10',D13_INK,4.6);
 const lash=male||d.eyeStyle===2?'':d13L('M103 '+(y-ry+10)+'l-8-4M106 '+(y-ry+3)+'l-6-7',D13_INK,2.8);
 if(d.mouth===3&&!male)a+=open(118)+lash+d13L('M168 160q14-12 28 0',D13_INK,4.6);
 else if(d.mouth===4)a+=d13Mirror(d13L('M104 162q14-15 28 0',D13_INK,male?4:4.8));
 else a+=open(118)+open(182)+(lash?d13Mirror(lash):'');
 // cejas
 const bw=male?[8.5,6,9.5]:[3.6,2.6,5];
 const brow=d.brows===1?'M100 133q18-4 34 0':d.brows===2?(male?'M99 140l37-8':'M101 132q14-10 32 2'):(male?'M99 138q17-8 37-1':'M102 130q14-9 30-3');
 a+=d13Mirror(d13L(brow,hair[0],bw[d.brows]||bw[0]));
 a+=male?d13L('M153 160q8 16-7 19',dark,3):d13L('M147 177q4 3 7 0',dark,2.4);
 // boca
 const lips=d.lip&&!male?'#c4304c':'#b4545a',m=d.mouth||0;
 if(m===1)a+=d13L('M135 197q15 11 31-1',D13_INK,3.6)+(d.lip&&!male?d13L('M140 200q10 6 21 0',lips,4):'');
 else if(m===2)a+=d13P('M143 196q10-7 12 2q6 3 0 8q-3 8-12 3q8-6 0-6q8-5 0-7Z',lips,D13_INK,2);
 else if(m===3)a+=d13P('M137 194q13 5 26 0q-3 13-13 13t-13-13Z',lips,D13_INK,2.4)+d13P('M145 204q8-2 12 1q0 11-7 11t-5-12Z','#f08a94',D13_INK,2);
 else if(male)a+=d13P('M134 195q16 7 32 0q-3 14-16 14t-16-14Z','#8f3f42',D13_INK,2.6)+d13S('M139 197q11 4 22 0l-2 4q-9 3-18 0Z','#fff');
 else a+=d13P('M137 194q13 4 26 0q-4 14-13 14t-13-14Z',lips,D13_INK,2.4)+d13S('M144 204q6-5 12 0q-6 4-12 0Z','#f7a0a4');
 if(d.marks===1)a+=d13Mirror([[100,177],[108,181],[115,176],[105,171]].map(([x,y])=>d13C(x,y,1.5,dark,'none',0,.7)).join(''));
 if(d.marks===2)a+=d13C(181,196,2.6,'#3c2420');
 if(d.marks===3)a+=d13C(112,176,2.6,'#3c2420');
 return a;
}

/* ---------- cabello ---------- */
function d13HairBack(h,t,male){
 if(male)return '';
 const [deep,mid,light]=D13_HAIRCOL[t]||D13_HAIRCOL[0],ink=D13_INK;
 if(h===0)return d13P('M150 46C98 46 70 82 71 136Q62 182 66 214Q48 240 62 262Q58 290 92 300Q116 306 126 284L174 284Q184 306 208 300Q242 290 238 262Q252 240 234 214Q238 182 229 136C230 82 202 46 150 46Z',mid)+d13L('M78 200q-10 28 4 46t-2 34M222 200q10 28-4 46t2 34M98 232q-8 22 4 36t0 24M202 232q8 22-4 36t0 24',light,3.6,.7);
 if(h===1)return d13Blob([[150,36,31],[124,46,21],[176,46,21],[150,18,20]],mid,ink)+d13E(150,128,78,80,mid,ink,3);
 if(h===2)return d13P('M150 45C95 45 66 85 68 140C70 170 54 188 64 210C74 228 96 230 112 218L188 218C204 230 226 228 236 210C246 188 230 170 232 140C234 85 205 45 150 45Z',mid);
 if(h===3)return d13P('M150 46C96 46 70 84 70 140L62 292Q84 306 124 294L176 294Q216 306 238 292L230 140C230 84 204 46 150 46Z',mid)+d13L('M82 170L74 282M218 170L226 282M98 200L94 290M202 200L206 290',light,3,.6);
 if(h===4)return d13P('M196 68Q272 62 262 150Q254 196 276 240Q236 248 228 204Q218 160 224 120Z',mid)+d13E(150,126,76,78,mid,ink,3)+d13L('M238 100q20 40 4 76t14 58',light,3.6,.7)+d13R(204,72,22,16,7,'#f590a6');
 if(h===5){const braid=d13Blob([[82,190,19],[76,214,17],[74,236,16],[73,257,14],[73,275,12]],mid,ink)+d13R(63,283,20,10,5,'#f590a6')+d13L('M68 204l14 8M66 228l14 8M66 250l13 8',light,3);return d13E(150,126,76,78,mid,ink,3)+d13Mirror(braid);}
 if(h===6)return d13P('M150 46C98 46 72 82 72 138Q70 200 60 250Q92 276 124 258L176 258Q208 276 240 250Q230 200 228 138C228 82 202 46 150 46Z',mid)+d13Blob([[150,34,23]],mid,ink)+d13R(131,50,38,11,5,'#f590a6');
 return d13Blob([[150,96,72],[100,104,36],[200,104,36],[78,142,30],[222,142,30],[70,182,29],[230,182,29],[72,222,30],[228,222,30],[92,252,28],[208,252,28],[112,200,34],[188,200,34]],mid,ink)+[[74,186,1],[226,186,-1],[76,226,-1],[224,226,1],[98,252,1],[202,252,-1],[80,148,1],[220,148,-1]].map(([x,y,q])=>d13L('M'+(x-10*q)+' '+y+'q'+q+'-12 '+(12*q)+' -9q'+(10*q)+' 4 '+(6*q)+' 13q'+(-5*q)+' 7 '+(-11*q)+' 2',light,3,.85)).join('');
}
function d13HairFront(h,t){
 const [deep,mid,light]=D13_HAIRCOL[t]||D13_HAIRCOL[0];
 const shine=d=>d13L(d,light,4,.85);
 // Mechones que caen por delante de los hombros.
 const locks=d13P('M84 128Q66 170 80 200Q96 226 80 250Q72 272 94 282Q90 262 104 250Q122 232 104 204Q90 184 100 140Z',mid,D13_INK,2.6)+d13P('M216 128Q234 170 220 200Q204 226 220 250Q228 272 206 282Q210 262 196 250Q178 232 196 204Q210 184 200 140Z',mid,D13_INK,2.6)+shine('M88 170q-8 22 6 38t-4 32M212 170q8 22-6 38t4 32');
 const sidePart=d13P('M76 152C68 90 102 50 154 50C206 50 236 88 224 156Q212 142 210 116Q194 106 180 82Q160 70 130 74Q138 80 124 96Q108 114 92 118Q84 132 76 152Z',mid)+d13L('M132 74q-8 20-40 42',deep,3)+shine('M100 92q24-28 58-30M180 68q22 10 32 30');
 if(h===0)return locks+sidePart;
 if(h===1)return d13P('M79 140C74 88 104 54 150 54C196 54 226 88 221 140C213 112 196 96 168 84C160 100 118 118 92 116Q84 126 79 140Z',mid)+shine('M112 76q22-14 46-12M104 90q14-8 28-20')+d13Mirror(d13L('M86 122q-16 16-3 29q12 13-3 27q-10 12 4 21',D13_INK,9)+d13L('M86 122q-16 16-3 29q12 13-3 27q-10 12 4 21',mid,5));
 if(h===2)return d13P('M70 168C58 90 100 52 150 52C204 52 242 90 230 168Q214 150 212 116Q180 108 158 76Q134 112 88 122Q84 146 70 168Z',mid)+shine('M100 90q22-24 50-24M172 78q22 10 34 30');
 if(h===3)return d13P('M72 224C66 150 68 106 88 80Q112 50 150 52Q188 50 212 80C232 106 234 150 228 224Q214 218 210 194L212 128Q180 114 150 68Q120 114 88 128L90 194Q86 218 72 224Z',mid)+shine('M82 196L80 140Q82 108 100 86M218 196L220 140Q218 108 200 86M108 88q20-20 34-24');
 if(h===4||h===6)return sidePart+(h===4?locks.replace(/Q96 226[^Z]*Z/,'Q90 190 92 150Z').replace(/Q204 226[^Z]*Z/,'Q210 190 208 150Z'):'');
 if(h===5)return d13P('M78 150C72 90 104 52 150 52C196 52 228 90 222 150Q210 140 210 112Q176 108 150 66Q124 108 90 112Q90 140 78 150Z',mid)+shine('M100 92q18-26 44-30M200 92q-18-26-44-30');
 return d13Blob([[150,70,24],[122,74,25],[178,74,25],[99,92,23],[201,92,23],[85,116,18],[215,116,18],[80,142,12],[220,142,12]],mid,mid)+d13L('M80 148q-8-24 6-36q-4-22 22-30q4-22 34-22q8-6 16 0q30 0 34 22q26 8 22 30q14 12 6 36',D13_INK,3)+d13L('M150 58q-4 20-30 30q-20 8-26 28M150 58q8 20 32 30q18 8 24 28',deep,3)+shine('M106 74q10-10 20-6M178 68q12 2 16 10');
}
function d14MaleHair(n,t){
 const [deep,mid,light]=D13_HAIRCOL[t]||D13_HAIRCOL[1];
 const shine=d=>d13L(d,light,3.4,.95);
 // costados pegados al contorno de la cabeza (sin huecos en las sienes)
 const sides=d13Mirror(d13P('M80 156Q72 96 106 72L122 90Q100 104 97 128Q96 146 90 166Q82 164 80 156Z',mid,D13_INK,2.4));
 if(n===0) // El suyo: mucho volumen, despeinado, con el fleco cayendo sobre la frente.
  return d13P('M80 164C66 130 64 88 90 66Q94 44 122 44Q136 24 162 34Q190 26 206 48Q232 56 230 88Q240 118 220 164Q212 162 209 148Q212 128 204 110Q204 128 192 134Q192 120 184 108Q178 126 160 132Q166 116 160 104Q148 122 126 126Q136 114 136 102Q122 118 104 120Q108 112 106 104Q94 116 92 134Q92 150 90 164Q85 168 80 164Z',mid)+shine('M96 74q14-20 38-24M128 46q28-12 54 0M196 56q18 10 24 30M112 98q20-4 34-20M152 100q16-8 22-24')+d13L('M168 62q4 24-12 40M136 66q-6 24-30 38M194 76q8 18-2 40',deep,2.8);
 if(n===1)return sides+d13P('M84 120C70 98 74 80 90 70L84 52L108 56L114 36L136 48L154 26L170 46L194 34L196 58L222 60L212 78Q232 96 216 128Q208 108 196 104Q182 114 170 100Q158 112 146 100Q132 116 118 102Q98 108 84 120Z',mid)+shine('M108 76q26-20 66-18');
 if(n===2)return sides+d13P('M84 122C76 80 106 52 150 52C194 52 224 80 216 122Q206 96 188 90Q150 80 112 90Q94 98 84 122Z',mid)+shine('M112 74q30-16 66-8');
 if(n===3)return sides+d13Blob([[92,96,21],[110,74,25],[136,60,26],[168,58,28],[196,72,26],[210,98,20],[108,104,17],[134,96,19],[164,94,18],[190,102,17]],mid,D13_INK)+[[96,94],[122,66],[158,54],[192,68],[134,92],[176,92]].map(([x,y])=>d13L('M'+(x-9)+' '+y+'q0-11 11-9q9 2 7 11q-3 7-10 4',light,3,.9)).join('');
 if(n===4)return sides+d13P('M84 128C68 80 96 42 142 44Q210 16 232 72Q242 100 218 130Q214 98 192 86Q152 100 116 86Q94 100 84 128Z',mid)+shine('M102 72q40-32 98-22M122 80q40-6 70-20');
 if(n===5)return d13Mirror(d13P('M81 156Q74 112 92 88L106 100Q96 118 93 160Z',deep,'none',0,'opacity=".55"'))+d13P('M96 100C88 60 112 32 150 32Q204 28 208 100Q194 78 176 76Q140 88 116 78Q102 84 96 100Z',mid)+shine('M122 50q20-10 48-6M118 66q30-6 60-2');
 return d13P('M80 172C66 92 100 46 150 46C200 46 234 92 220 172Q206 168 206 146Q206 116 190 100Q170 94 152 66Q134 98 110 104Q94 118 94 146Q94 168 80 172Z',mid)+shine('M102 86q16-26 42-30M198 86q-16-26-42-30')+d13L('M152 50v18',deep,2.6);
}

/* ---------- cuerpo ---------- */
const d13ARM='M126 236Q112 238 106 252L86 308Q84 318 94 321Q104 324 108 314L128 266Z';
function d13Neck(d){const [skin,shade]=D13_SKINS[d.skin];return d13P('M137 214V240Q150 250 163 240V214Z',skin,D13_INK,3)+d13S('M139 225q11 7 22 0v7q-11 7-22 0Z',shade);}
function d13Legs(d){const [skin,shade]=D13_SKINS[d.skin];return d13Mirror(d13P('M126 320H148L146 428Q136 434 128 428Z',skin)+d13S('M140 330h6l-2 92h-4Z',shade,.7));}
function d14SkinArms(d){const [skin]=D13_SKINS[d.skin];return d13Mirror(d13P(d13ARM,skin));}
function d13Hands(d){const [skin,,dark]=D13_SKINS[d.skin];return d13Mirror(d13E(95,321,11,12,skin,D13_INK,3)+d13L('M101 316q5 5 1 11',dark,2,.8));}
const d13Sleeves=(b,s,puff)=>d13Mirror(d13P(puff?'M128 234Q108 236 100 256Q88 282 82 304Q84 316 96 317Q110 318 112 306L130 264Z':d13ARM,b)+d13L(puff?'M85 302q11 7 27 4':'M88 303q10 6 21 3',s,5));
const d13Short=(b,s,d)=>d14SkinArms(d)+d13Mirror(d13P('M128 234Q108 238 101 266L121 274L132 252Z',b)+d13L('M103 264l17 7',s,3));
const d13TORSO='M128 232Q150 244 172 232Q184 236 184 250L180 314Q150 322 120 314L116 250Q116 236 128 232Z';
const D14_TOPS={0:['#f4efe4','#d8d0bf','#34405c'],1:['#33333b','#1f1f26','#6a6a78'],2:['#2f2d34','#1d1b22','#5c5966'],3:['#f6c4bf','#dda39e','#d6ecec'],30:['#4a5568','#343d4d','#7ee0b0'],31:['#b4474c','#8c343b','#e9c9a0']};
const D13_TOPX={20:['#fbf8f2','#ddd6ca','#f590a6'],21:['#c3aee0','#a48fc6','#e6dbf5']};
const D14_BOTTOMS={4:['#93b4d3','#7495b6','#c3d8ea'],5:['#4d4a55','#35333d','#77737f'],6:['#8fc0cf','#6a9dae','#e3f3f5'],7:['#5c6168','#42464d','#c3d94e'],32:['#8a8a68','#6c6c4e','#b5b592']};
const d13Pal=(t,base)=>D13_COLORS[t]||base;
function d13Top(n,t=0,male=false,d={skin:1},p=0){
 if(n>=100)return d18Top(D18_TOPS[n],t,p,d);
 const a=d13TopBase(n,t,male,d);
 return p?a+d18Print(p,[262,304,126,174,126,174],'#fff8ec'):a;
}
function d13TopBase(n,t,male,d){
 const [b,s,l]=d13Pal(t,male?D14_TOPS[n]:(D13_TOPX[n]||D13_FABRICS[n]));
 if(male){
  if(n===0)return d13Sleeves(b,s)+d13P(d13TORSO,b)+d13N(7,i=>d13L('M119 '+(246+i*10)+'q31 6 62 0',l,3.6))+d13Mirror(d13L('M110 260l17 8M103 276l17 8M97 292l16 8',l,3.6))+d13L('M136 234q14 12 28 0',s,5);
  if(n===1)return d13Sleeves(b,s,true)+d13P(d13TORSO,b)+d13P('M134 232L150 246L139 256L128 238Z',s,D13_INK,2.4)+d13P('M166 232L150 246L161 256L172 238Z',s,D13_INK,2.4)+d13L('M150 246V312',l,3)+d13L('M127 280l8 16M173 280l-8 16',l,2.6)+d13R(118,305,64,11,5,s,D13_INK,2.4);
  if(n===2)return d13Short(b,s,d)+d13P(d13TORSO,b)+d13L('M136 236q14 12 28 0',s,4)+d13L('M160 262h12',l,3);
  if(n===3)return d13Sleeves('#2f2d34','#4b4854')+d13P(d13TORSO,'#2f2d34')+d13Mirror(d13P('M128 232L140 236L136 320Q126 320 116 316L118 254Q116 238 128 232Z',b)+d13P('M128 234Q108 238 101 268L122 276L132 252Z',b)+d13L('M121 262h14M119 286h16M119 300h16',l,3.2))+d13L('M137 236q13 9 26 0','#77737f',2.6);
  if(n===30)return d13Sleeves(b,s,true)+d13P(d13TORSO,b)+d13P('M126 236Q150 268 174 236L166 232Q150 248 134 232Z',s,D13_INK,2.4)+d13L('M138 272l-12 9 12 9M162 272l12 9-12 9M154 268l-8 28',l,3.6)+d13R(119,307,62,10,5,s,D13_INK,2.4);
  return d13Sleeves(b,s)+d13P(d13TORSO,b)+d13N(4,i=>d13L('M'+(128+i*15)+' 244v68',l,2.4,.85))+d13N(4,i=>d13L('M118 '+(256+i*17)+'h64',s,3.4,.9))+d13Mirror(d13L('M108 262l17 9M99 286l17 8',l,2.4))+d13P('M134 232L150 248L137 256L128 238Z',l,D13_INK,2)+d13P('M166 232L150 248L163 256L172 238Z',l,D13_INK,2)+d13L('M150 248v68');
 }
 if(n===20)return d13Short(b,s,d)+d13P(d13TORSO,b)+d13L('M136 236q14 12 28 0',s,4)+d13P('M134 268q4-16 24-12q18 6 9 20q-3 2-9 0q-7 0-4 8q-2 6-9 4q-12-5-11-20Z','#f6dcae',D13_INK,2)+[['#e4575f',141,266],['#f0b53c',150,262],['#5f9fd6',160,266],['#6cb884',142,278]].map(([c,x,y])=>d13C(x,y,3.2,c)).join('');
 if(n===21)return d13Sleeves(b,s,true)+d13P(d13TORSO,b)+d13P('M126 236Q150 268 174 236L166 232Q150 248 134 232Z',s,D13_INK,2.4)+d13L('M141 254v24M159 254v24',l,3.2)+d13P('M130 288H170L176 308H124Z',b,D13_INK,2.4)+d13R(119,307,62,10,5,s,D13_INK,2.4);
 if(n===1)return d13Sleeves(b,s,true)+d13P(d13TORSO,b)+d13S('M140 234L150 250L160 234Z','#2b2024')+d13P('M133 232L150 250L136 260L124 238Z',s,D13_INK,2.4)+d13P('M167 232L150 250L164 260L176 238Z',s,D13_INK,2.4)+d13L('M150 250V308','#e0c48a',3)+d13L('M124 284l14 8M176 284l-14 8M124 250q-3 20 2 34',l,3)+d13R(118,303,64,13,5,s,D13_INK,2.4);
 let a=d13Sleeves(b,s,n===0)+d13P(d13TORSO,b)+d13S('M170 244q10 34 4 68l6-1l4-60Z',s);
 if(n===0)return a+d13P('M133 232q17 17 34 0l5 5q-22 24-44 0Z',l,D13_INK,2.4)+d13N(3,i=>d13L('M'+(134+i*16)+' 260q-7 8 0 14t0 14t0 12',s,2.6))+d13R(118,305,64,11,5,l,D13_INK,2.4);
 if(n===2)return a+d13S('M138 236H162V316H138Z','#fffaf0')+d13P('M134 232L150 248L138 260L126 238Z',l,D13_INK,2.4)+d13P('M166 232L150 248L162 260L174 238Z',l,D13_INK,2.4)+d13L('M138 248V316M162 248V316')+d13R(119,264,16,16,3,l,D13_INK,2)+d13R(165,264,16,16,3,l,D13_INK,2)+d13N(3,i=>d13C(143,274+i*15,2.8,'#e9c77d',D13_INK,1.4))+d13R(118,305,64,11,4,s,D13_INK,2.4);
 return a+d13P('M135 233L150 272L165 233q-15 9-30 0Z','#fffaf2',D13_INK,2.4)+d13L('M150 272V316')+d13N(3,i=>d13C(156,278+i*13,3.4,l,D13_INK,1.6))+d13R(122,292,18,14,4,l,D13_INK,2)+d13R(166,292,16,14,4,l,D13_INK,2)+d13L('M121 314h58',s,4);
}
function d13Bottom(n,t=0,male=false,p=0){
 if(n>=100)return d18Bottom(n,t,p);
 const a=d13BottomBase(n,t,male);
 return p?a+d18Print(p,[318,346,127,173,124,176],'#fff8ec'):a;
}
function d13BottomBase(n,t,male){
 const [b,s,l]=d13Pal(t,male?D14_BOTTOMS[n]:(n===22?['#8db4d8','#6b93bb','#dbeaf7']:D13_FABRICS[n]));
 const shorts=()=>d13P('M121 306Q150 312 179 306L187 '+(male?372:356)+'Q170 '+(male?378:362)+' 155 '+(male?373:357)+'L150 342L145 '+(male?373:357)+'Q130 '+(male?378:362)+' 113 '+(male?372:356)+'Z',b)+d13L('M121 310q29 6 58 0',s,7);
 if(n===4||n===5||n===32){const w=n!==5;
  let a=d13P('M121 306Q150 312 179 306L'+(w?'192 426Q174 432 156 427':'181 426Q168 431 156 427')+'L150 350L144 427Q'+(w?'126 432 108 426':'132 431 119 426')+'Z',b)+d13S('M150 318V348l-7 74-6 1 6-85Z',s,.8)+d13L('M121 316q10 10 22 3M179 316q-10 10-22 3M150 309v30',s,2.4)+d13L(w?'M126 334l-7 82M174 334l7 82':'M133 334l-4 84M167 334l4 84',l,3)+d13L('M121 307q29 6 58 0',s,6)+d13C(150,310,3.2,'#f0c878',D13_INK,1.4);
  if(n===32)a+=d13Mirror(d13R(112,358,24,28,4,b,D13_INK,2.4)+d13L('M112 366h24',s,3));
  return a;}
 if(male)return shorts()+d13L('M145 312q-4 12-8 14M155 312q4 12 8 14',l,2.4)+d13L('M117 358l24 5M183 358l-24 5',l,4);
 if(n===22)return shorts()+d13L('M117 348l24 4M183 348l-24 4',l,4)+d13C(150,310,3.2,'#f0c878',D13_INK,1.4)+d13L('M150 314v24',s,2.4);
 const y=n===6?388:358,x=n===6?100:104;
 return d13P('M121 306Q150 312 179 306L'+(300-x)+' '+y+'Q'+(300-x-12)+' '+(y+9)+' '+(300-x-24)+' '+y+'Q162 '+(y+10)+' 150 '+(y+1)+'Q138 '+(y+10)+' '+(x+24)+' '+y+'Q'+(x+12)+' '+(y+9)+' '+x+' '+y+'Z',b)+d13N(5,i=>d13L('M'+(127+i*11.5)+' 318L'+(113+i*18.5)+' '+(y-2),s,2.8))+d13L('M121 309q29 6 58 0',s,7);
}
const D13_DRESSBASE={8:'#a9c49b',9:'#c97f68',10:'#e8cfa6',11:'#b9a6d6',16:'#86c4cf',17:'#b694cf',18:'#2c2830'};
function d13FerDress(n,t,d,p=0){
 if(n>=100)return d18Outfit(n,t,p,d);
 const a=d13FerDressBase(n,t,d);
 return p?a+d18Print(p,[318,370,128,172,118,182],'#fff8ec'):a;
}
function d13FerDressBase(n,t,d){
 const dot=(list,f,r)=>list.map(([x,y])=>d13C(x,y,r,f)).join('');
 if(n===11){const [b,s,l]=d13Pal(t,D13_FABRICS[11]);return d13Sleeves(b,s,true)+d13P(d13TORSO,b)+d13P('M121 310Q150 316 179 310L188 424Q170 432 155 426L150 356L145 426Q130 432 112 424Z',b)+d13P('M134 232L150 250L139 258L128 238Z',l,D13_INK,2.4)+d13P('M166 232L150 250L161 258L172 238Z',l,D13_INK,2.4)+d13L('M150 250V312')+d13N(3,i=>d13C(156,266+i*15,3,l,D13_INK,1.5))+[[130,276],[168,296],[134,350],[166,338],[128,398],[173,388]].map(([x,y])=>d13Star(x,y,6,'#fff3c4')).join('')+d13L('M113 416q14 6 31 2M187 416q-14 6-31 2',l,5);}
 const [b,s,l]=d13Pal(t,n===18?['#2c2830','#1d1a21','#fff6ee']:D13_FABRICS[n]);
 const skirt=(y,w,c)=>d13P('M126 298Q150 304 174 298Q'+(150+w*.7)+' '+(y-44)+' '+(150+w)+' '+y+'Q150 '+(y+20)+' '+(150-w)+' '+y+'Q'+(150-w*.7)+' '+(y-44)+' 126 298Z',c)+d13L('M138 312Q128 '+(y-30)+' '+(150-w*.55)+' '+(y+4)+'M162 312Q172 '+(y-30)+' '+(150+w*.55)+' '+(y+4)+'M150 318V'+(y+6),s,2.6,.85);
 const bodice=c=>d13P('M129 232Q140 236 150 252Q160 236 171 232Q182 238 180 254L174 302Q150 308 126 302L120 254Q118 238 129 232Z',c);
 const belt=c=>d13P('M125 292Q150 300 175 292L175 306Q150 314 125 306Z',c,D13_INK,2.4);
 if(n===8)return d13Short(b,s,d)+skirt(398,56,b)+bodice(b)+belt(s)+d13L('M150 300q-13-9-13 1t13-1q13-9 13 1t-13-1l-7 20M150 300l8 20',l,3.4)+d13L('M99 392q51 20 102 0',l,3);
 if(n===9){const flower=(x,y)=>d13N(5,i=>d13C(x+Math.cos(i*1.257)*4,y+Math.sin(i*1.257)*4,3,'#fff0dc'))+d13C(x,y,2.4,'#f2b84b');return d13Sleeves(b,s,true)+skirt(398,56,b)+bodice(b)+belt(s)+[[134,262],[166,276],[138,330],[170,348],[118,370],[150,378],[186,382],[152,338]].map(([x,y])=>flower(x,y)).join('')+d13L('M131 236l19 22 19-22',l,3);}
 if(n===10)return d13Sleeves('#fff5e6','#e3d2bb',true)+d13P(d13TORSO,'#fff5e6')+d13P('M133 232l17 14-11 9-12-15ZM167 232l-17 14 11 9 12-15Z','#fffdf7',D13_INK,2)+skirt(392,52,b)+d13P('M133 256H167L172 306H128Z',b)+d13Mirror(d13P('M130 234l9-2 4 26h-10Z',b,D13_INK,2.4)+d13C(137,260,3.6,'#f0c878',D13_INK,1.6))+d13R(137,270,26,20,6,l,D13_INK,2);
 if(n===16)return d14SkinArms(d)+skirt(386,58,b)+bodice(b)+d13Mirror(d13L('M131 234L127 256',b,6))+belt(l)+d13N(7,i=>d13C(108+i*14,381+Math.sin(i/6*3.14)*11,3.4,'#fffaf0'))+d13L('M130 252q20 8 40 0',l,3);
 if(n===17)return d14SkinArms(d)+d13P('M122 304Q150 310 178 304L182 424Q170 430 157 424L150 348L143 424Q130 430 118 424Z',s)+d13P('M130 234Q150 250 170 234L174 278Q150 286 126 278Z',b)+d13R(123,302,54,14,6,b,D13_INK,2.4)+d13L('M128 322l-4 96M172 322l4 96',l,3.6);
 return d14SkinArms(d)+skirt(418,54,b)+d13P('M136 234L150 270L164 234L176 246L174 302Q150 308 126 302L124 246Z',b)+d13L('M136 234L145 222M164 234L155 222',b,6)+belt(s)+dot([[132,262],[168,262],[140,284],[160,284],[130,330],[150,322],[170,334],[120,366],[142,356],[162,362],[182,372],[112,398],[134,392],[156,400],[176,396]],l,2.2)+d13L('M139 225q11 7 22 0','#c9374a',4);
}
function d14MaleOutfit(n,t,d,p=0){
 if(n>=100)return d18Outfit(n,t,p,d);
 const a=d14MaleOutfitBase(n,t,d);
 return p?a+d18Print(p,[262,304,126,174,126,174],'#fff8ec'):a;
}
function d14MaleOutfitBase(n,t,d){
 if(n===8)return d13Legs(d)+d13Bottom(6,t,true)+d13Top(2,t,true,d)+d13L('M128 260q22 8 44 0','#f2a65a',5);
 if(n===9){const [b,s,l]=d13Pal(t,['#4f5b6e','#3a4453','#c3d94e']);return d14SkinArms(d)+d13Legs(d)+d13Bottom(7,t,true)+d13P('M132 232Q150 250 168 232L180 250L178 312Q150 320 122 312L120 250Z',b)+d13L('M124 270q10-4 14-26M176 270q-10-4-14-26M136 290h28',l,4);}
 if(n===10)return d13Bottom(5,7,true)+d13Top(31,t,true,d);
 if(n===11)return d13FerDress(11,t,d);
 if(n===16){const [b,s,l]=d13Pal(t,['#383a4d','#272838','#5b5e78']);return d13Bottom(5,6,true)+d13Sleeves(b,s)+d13P(d13TORSO,b)+d13S('M136 236L150 292L164 236q-14 8-28 0Z','#fffaf2')+d13P('M135 234L150 292L136 282L127 258L134 255L127 245Z',l,D13_INK,2.4)+d13P('M165 234L150 292L164 282L173 258L166 255L173 245Z',l,D13_INK,2.4)+d13P('M145 245h10l-3 8l5 24l-7 9l-7-9l5-24Z','#a8455a',D13_INK,2);}
 if(n===17){const [b,s,l]=d13Pal(t,['#7a2338','#57182a','#a8485e']);return d13Bottom(5,7,true)+d13Sleeves(b,s,true)+d13P(d13TORSO,'#fdfbf6')+d13L('M136 236q14 12 28 0','#cfc8ba',4)+d13Mirror(d13P('M128 232L140 236L142 300L136 372Q122 374 108 368L118 254Q116 238 128 232Z',b)+d13P('M128 233L140 236L143 296L131 260Z',l,D13_INK,2.2));}
 const [b,s,l]=d13Pal(t,['#c98b5d','#a66f45','#f0d0ae']);
 return d13Bottom(4,0,true)+d13Sleeves(b,s,true)+d13P(d13TORSO,b)+d13P('M126 236Q150 268 174 236L166 232Q150 248 134 232Z',s,D13_INK,2.4)+d13L('M141 254v24M159 254v24',l,3.2)+d13P('M130 288H170L176 308H124Z',b,D13_INK,2.4)+d13R(119,307,62,10,5,s,D13_INK,2.4);
}
function d13Shoes(n,male=false,t=0){
 if(n>=100)return d18Shoes(n,t);
 const base=male&&n>=14?(n===14?['#c79c74','#8d6a4c']:['#8fb0ac','#698a86']):[['#fbf6ee','#d3c4ae'],['#8a5a40','#64402e'],['#4d414c','#332b34'],['#f4aebb','#d9899a']][n-12];
 const [b,s]=d13Pal(t,base);
 let a=d13P('M123 424Q136 418 147 424L149 438Q149 446 134 446H122Q112 445 114 438Q116 432 123 430Z',b)+d13L('M116 440q16 5 32 0',s,3.4);
 if(n===12)a+=d13L('M126 428l15 3M126 434l15 2',s,2.6);
 if(n===13)a=d13P('M122 400Q136 396 148 400L149 438Q149 446 134 446H122Q112 445 114 438Q116 431 122 429Z',b)+d13L('M123 407h25M116 440q16 5 32 0',s,3.4);
 if(n===14&&!male)a+=d13L('M124 427q12-6 23 0',s,4.5)+d13C(127,426,2.6,'#f0c878',D13_INK,1.2);
 if(n===14&&male)a+=d13L('M118 434l28-10M146 434l-24-9',s,5);
 if(n===15)a+=d13Blob([[124,426,6],[136,424,7],[146,427,5]],b,D13_INK)+d13C(135,427,3,'#fff');
 return d13Mirror(a);
}

/* ---------- accesorios de la cabeza ---------- */
function d13Glasses(n){
 if(n<0)return '';
 const bridge=c=>d13L('M142 154q8-6 16 0',c,3.6);
 if(n===4)return d13Mirror(d13C(118,158,24,'#ffffff','#c89a45',3.6,.22)+d13C(118,158,24,'none','#c89a45',3.6)+d13L('M94 154L82 150','#c89a45',3.4)+d13L('M107 144q7-6 15-5','#fff',3))+bridge('#c89a45');
 if(n===5)return d13Mirror(d13C(118,158,21,'#2e2630','#c9a15a',3.6)+d13L('M101 153q6-5 14-5','#fff',3.4,.8)+d13L('M97 150L82 147','#c9a15a',3.4))+bridge('#c9a15a');
 if(n===20)return d13Mirror(d13P('M88 140Q112 140 142 150Q140 178 119 180Q94 178 88 140Z','#ffffff','#7a2b4a',5,'fill-opacity=".18"')+d13L('M90 141L82 136','#7a2b4a',4))+bridge('#7a2b4a');
 if(n===21)return d13Mirror(d13P('M118 180Q88 162 93 148Q100 134 118 148Q136 134 143 148Q148 162 118 180Z','#f2889f','#c2415f',3.6,'fill-opacity=".75"')+d13L('M94 150L82 146','#c2415f',3.4))+bridge('#c2415f');
 return d13Mirror(d13R(92,141,50,35,10,'#ffffff1f','#1e1a20',5)+d13L('M92 150L81 148','#1e1a20',4.5))+bridge('#1e1a20');
}
function d13Mask(main,trim,d){
 const eye=d13P('M94 158Q112 136 140 156Q126 182 108 176Q96 170 94 158Z','#fff8ee',D13_INK,3)+d13E(119,160,7,9,'#24150f')+d13C(117,157,2.4,'#fff');
 return d13P('M150 52C102 52 76 90 78 142C80 196 110 234 150 236C190 234 220 196 222 142C224 90 198 52 150 52Z',main)+d13P('M150 56L164 112L150 130L136 112Z',trim,D13_INK,2.4)+d13Mirror(d13P('M86 112Q116 118 144 150Q108 126 84 142Z',trim,D13_INK,2.4)+eye)+d13E(150,205,25,15,D13_SKINS[d.skin][0],D13_INK,3)+d13L('M137 204q13 9 26 0',D13_INK,3.4);
}
function d13HeadExtra(n,d){
 if(n<0)return '';
 const h=d.hair;
 if(n===8&&d.gender!=='dani')return d13G(d13P('M0 0Q-20-22-31-11Q-36 4-23 17Q-10 16 0 5Q10 16 23 17Q36 4 31-11Q20-22 0 0Z','#f590a6')+d13P('M-6 6L-17 30L-7 25L-1 33L3 8ZM6 6L17 30L7 25Z','#f590a6',D13_INK,2.4)+d13R(-8,-7,16,17,6,'#ffb6c5'),'translate(203 '+(h===1?74:80)+') rotate(18) scale(.85)');
 if(n===9&&d.gender!=='dani')return d13L('M88 108Q150 36 212 108',D13_INK,17)+d13L('M88 108Q150 36 212 108','#f6b9c2',12)+[[104,90],[134,75],[167,75],[197,90]].map(([x,y])=>d13C(x,y,4.5,'#fff6ec')+d13C(x,y,2,'#e79a5b')).join('');
 if(n===10&&d.gender!=='dani')return d13G(d13Star(0,-9,9,'#ffd66b')+d13Star(2,11,9,'#ffd66b'),'translate(204 106) rotate(-18)');
 const cap=(b,s,badge)=>d13P('M76 108C74 62 108 34 150 34C192 34 226 62 224 108Q150 88 76 108Z',b)+d13P('M76 106Q150 84 224 106Q230 118 214 121Q150 100 86 121Q70 118 76 106Z',s)+d13L('M150 36Q118 54 116 94M150 36Q182 54 184 94',s,3)+d13C(150,35,6,s,D13_INK,2.4)+badge;
 const logo=d13E(150,70,11,9,'#fff6e4',D13_INK,2.2);
 if(n===8)return cap('#5b79a0','#425c80',logo);
 if(n===9)return cap('#e4d3ae','#c4ae83',logo);
 if(n===10)return cap('#3f434c','#2b2e36',logo);
 if(n===24)return cap('#c7413f','#9c2e30',logo);
 const phones=(c,c2)=>d13L('M74 150C66 20 234 20 226 150',D13_INK,15)+d13L('M74 150C66 20 234 20 226 150',c,9)+d13Mirror(d13R(62,136,28,48,13,c)+d13R(70,146,13,28,6,c2,D13_INK,2));
 if(n===22)return phones('#f7b3c4','#fff0f4');
 if(n===33)return phones('#33333d','#5fe0a8');
 if(n===21)return d13Mask('#d9dce6','#c9a542',d);
 if(n===34)return d13Mask('#b9303b','#e6b84a',d);
 if(n===23)return d13P('M78 96Q74 44 140 40Q226 34 230 84Q232 102 210 100Q150 74 92 108Q78 112 78 96Z','#a8455a')+d13L('M140 40q2-14 12-14',D13_INK,5);
 return d13P('M78 118C70 56 112 28 150 28C188 28 230 56 222 118Q150 92 78 118Z','#5a6472')+d13P('M76 108Q150 84 224 108L222 128Q150 102 78 128Z','#474f5c')+d13N(9,i=>d13L('M'+(90+i*15)+' '+(106-Math.sin(i/8*3.14)*9)+'v14','#8b94a3',2.4));
}
function d13Jewels(n){ // aretes: coordenadas de cabeza
 if(n===6)return d13Mirror(d13E(77,184,7,9,'none','#e0ad48',4)+d13C(77,173,3,'#ffe19a'));
 if(n===23)return d13Mirror(d13C(77,190,14,'none','#e0ad48',4));
 return '';
}
function d13Neckwear(n){ // collares y gafete: coordenadas del cuerpo
 if(n===7)return d13N(11,i=>d13C(131+i*3.8,240+Math.sin(i*Math.PI/10)*17,3.4,'#fffaf0','#a8957a',1.4));
 if(n===22)return d13L('M139 227q11 8 22 0','#c9374a',5)+d13C(150,233,3.6,'#f0c878',D13_INK,1.2);
 if(n===35)return d13L('M134 234q16 44 32 0','#aeb4c0',3.6)+d13C(150,259,4.5,'#d8dde6',D13_INK,1.6);
 if(n===36)return d13L('M134 232L148 280M166 232L152 280','#3f6ad8',4.5)+d13R(136,278,28,34,4,'#fdfdfd')+d13C(150,289,6,'#f0c3a0')+d13L('M142 302h16M145 307h10','#59607a',2.4);
 return '';
}
function d13Wrist(n){
 if(n===25)return d13G(d13L('M84 306q10 8 22 3','#f590a6',6)+d13C(90,310,3,'#ffd66b')+d13C(100,311,3,'#9cc3ea'),'');
 if(n===37)return d13G(d13L('M194 309q12 5 22-3','#25232b',7)+d13R(198,300,15,17,5,'#25232b')+d13R(201,303,9,11,3,'#5fe0a8','none',0),'');
 return '';
}

/* ---------- bolsas y cosas en las manos ---------- */
const d13Backpack=n=>n===31?d13R(96,238,108,104,28,'#3f4a63')+d13R(108,300,84,34,10,'#313a50',D13_INK,2.4):'';
function d13Bag(n){
 if(n<0)return '';
 if(n===31)return d13Mirror(d13L('M128 236q-12 30-4 62','#2d3447',9))+d13C(125,296,4,'#f0c878',D13_INK,1.4);
 if(n===32)return d13L('M129 236L186 318',D13_INK,9)+d13L('M129 236L186 318','#7a6a52',5)+d13R(168,308,50,40,8,'#8d7a5c')+d13P('M168 318q25 16 50 0v-4q0-6-8-6h-34q-8 0-8 6Z','#a8936f');
 const tote=(c,art)=>d13L('M192 344q0-30 14-30t14 30',D13_INK,8)+d13L('M192 344q0-30 14-30t14 30','#d9c29c',4)+d13P('M180 340H232L238 392H174Z',c)+art;
 if(n===20)return tote('#f6ecd8',d13C(196,362,7,'#f2889f')+d13R(204,358,16,16,2,'#8fb4d6',D13_INK,2)+d13P('M200 386l9-15 9 15Z','#ffd66b',D13_INK,2));
 const [b,s,l]=[['#f3ddb8','#d3b488','#fff3da'],['#9a6445','#764a32','#c9936f'],['#8fb4d6','#6b91b5','#c6dcf0'],['#c99a72','#a47a55','#e9c6a2']][n]||['#f3ddb8','#d3b488','#fff3da'];
 return d13L('M189 346Q188 314 205 314Q222 314 222 346',D13_INK,8)+d13L('M189 346Q188 314 205 314Q222 314 222 346',s,4)+d13P('M182 342H230L236 382Q236 390 227 390H185Q176 390 176 382Z',b)+d13P('M181 343H231L229 360Q206 374 183 360Z',l,D13_INK,2.4)+(n===0?d13N(5,i=>d13C(206+Math.cos(i*1.257)*5,378+Math.sin(i*1.257)*5,3.4,'#ef8fa2'))+d13C(206,378,2.8,'#ffd66b'):d13R(200,361,12,13,3,'#f0c878',D13_INK,2));
}
function d13Prop(n){
 if(n<0)return '';
 if(n===12||n===35)return d13L('M87 308L96 290',D13_INK,7)+d13L('M87 308L96 290','#7d9b5f',4)+d13P('M68 310H104L99 356Q86 362 73 356Z','#eef5e2')+d13S('M72 330H100L97 354Q86 359 75 354Z','#9fc276')+d13R(65,304,42,10,4,'#fffaf0')+d13C(80,342,3,'#fff')+d13C(91,349,2.4,'#fff');
 if(n===13)return d13P('M62 308L112 304L94 366Q88 372 82 366Z','#f3d9ae')+[[68,300,12],[89,290,14],[108,302,11],[84,310,10]].map(([x,y,r])=>d13N(8,i=>d13E(x+Math.cos(i*.785)*r*.6,y+Math.sin(i*.785)*r*.6,r*.42,r*.42,'#9cc3ea','#5f86b0',1.4))+d13C(x,y,r*.38,'#ffd66b',D13_INK,1.4)).join('');
 if(n===14)return d13Blob([[70,313,10],[104,313,10],[87,328,23],[86,358,21],[68,371,10],[104,371,10]],'#d6a574',D13_INK)+d13E(87,336,10,8,'#f6ddb8')+d13C(78,325,2.8,D13_INK)+d13C(96,325,2.8,D13_INK)+d13E(87,333,3.4,2.6,D13_INK)+d13P('M87 348q-14-8-14 2t14-2q14-8 14 2t-14-2','#8fb0d9',D13_INK,2);
 if(n===20)return d13G(d13R(0,0,54,70,8,'#3b3846')+d13R(5,6,44,58,3,'#fdf7ee','none',0)+d13C(20,26,9,'#f2889f')+d13R(26,30,16,16,2,'#8fb4d6','none',0)+d13L('M12 52q10-9 18 0t14-4','#c49b3f',3),'translate(54 298) rotate(-10)')+d13L('M106 292l-12 46',D13_INK,9)+d13L('M106 292l-12 46','#f4f4f4',5);
 if(n===21)return d13P('M50 330q2-34 40-30q34 6 26 30q-4 10-16 6q-12-2-8 10q2 14-14 14q-28-2-28-30Z','#e8c48e')+[['#e4575f',66,320],['#f0b53c',82,311],['#6cb884',98,315],['#5f9fd6',66,340],['#a47ad0',80,350]].map(([c,x,y])=>d13C(x,y,6.5,c,D13_INK,1.6)).join('');
 if(n===22)return d13R(60,310,56,40,8,'#3b3846')+d13R(72,302,20,10,3,'#55515f')+d13C(88,330,15,'#d8dde6',D13_INK,3)+d13C(88,330,8,'#314a72',D13_INK,2)+d13C(85,327,3,'#fff')+d13R(101,315,9,6,2,'#ff8db4','none',0);
 if(n===23)return [[-14,'#e4575f'],[0,'#5f9fd6'],[14,'#f0b53c']].map(([r,c])=>d13G(d13R(-3,-4,6,46,3,'#d9a86c',D13_INK,2)+d13R(-4,-16,8,12,2,'#c9ccd6',D13_INK,2)+d13P('M-5-16Q-8-30 0-36Q8-30 5-16Z',c,D13_INK,2),'translate(90 320) rotate('+r+')')).join('')+d13R(72,334,36,30,6,'#f3d9ae');
 if(n===30)return d13G(d13R(0,0,74,48,6,'#8d93a3')+d13R(5,5,64,38,3,'#1d2233','none',0)+d13L('M12 14h20M18 22h34M18 30h24M12 37h14','#5fe0a8',3)+d13L('M36 14h16M46 30h14','#f2889f',3)+d13P('M-6 48H80L74 60H0Z','#b9bfcc'),'translate(36 298) rotate(-8)');
 if(n===31)return d13P('M54 316Q68 304 88 312Q108 304 122 316Q134 348 118 354Q108 356 100 342H76Q68 356 58 354Q42 348 54 316Z','#33333d')+d13L('M66 322v14M59 329h14','#d8dde6',4)+d13C(104,322,3.6,'#5fe0a8')+d13C(112,330,3.6,'#f2889f')+d13C(96,330,3.6,'#5f9fd6')+d13C(104,338,3.6,'#ffd66b');
 if(n===32)return d13P('M66 306H106L102 352Q86 358 70 352Z','#fdfbf6')+d13P('M106 316q18 2 14 14t-17 10','none',D13_INK,5)+d13L('M76 298q-6-8 0-15M90 298q-6-8 0-15','#b7a9a0',3)+d13E(86,306,20,5,'#7a4a32',D13_INK,2)+d13L('M76 328l-6 6 6 6M96 328l6 6-6 6M90 325l-8 18','#5a6472',2.6);
 if(n===33)return d13G(d13R(0,0,88,38,7,'#2f2e38')+d13N(18,i=>d13R(6+(i%6)*13,5+Math.floor(i/6)*10,9,7,2,i===7?'#f2889f':i===3?'#5fe0a8':'#d8dde6','none',0)),'translate(38 312) rotate(-9)');
 if(n===34)return d13G(d13R(0,0,32,56,7,'#25232b')+d13R(3,6,26,42,3,'#7fc6e8','none',0)+d13C(16,23,7,'#fff')+d13R(11,2,10,2,1,'#66626e','none',0),'translate(76 296) rotate(8)');
 return d13G(d13R(0,0,42,54,5,'#f2b6c0')+d13R(6,5,32,44,3,'#fff6e8','none',0)+d13C(22,22,8,'none','#b79a88',2.4)+d13L('M12 38q10-8 22 0','#b79a88',2.4)+d13N(5,i=>d13L('M-4 '+(8+i*9)+'h9',D13_INK,2.6)),'translate(68 300) rotate(-9)');
}

/* ---------- catálogos: cada quien con sus cosas ---------- */
const D17_CAT={
 fer:{
  hair:['Ondas largas','Chongo','Corto','Lacio largo','Cola alta','Dos trenzas','Media cola','Rizos'],
  top:[[0,'Suéter tejido'],[1,'Chamarra de piel'],[2,'Chamarra mezclilla'],[3,'Cárdigan'],[20,'Playera paleta'],[21,'Sudadera lila']],
  bottom:[[4,'Jeans amplios'],[5,'Pantalón'],[6,'Falda plisada'],[7,'Minifalda'],[22,'Shorts']],
  dress:[[8,'Vestido salvia'],[9,'Vestido de flores'],[10,'Vestido de peto'],[11,'Pijama'],[16,'Playa'],[17,'Gym'],[18,'Cita de noche']],
  shoes:[[12,'Tenis'],[13,'Botines'],[14,'Merceditas'],[15,'Pantuflas']],
  glasses:[[4,'Dorados'],[5,'Redondos oscuros'],[20,'Ojo de gato'],[21,'De corazón']],
  head:[[8,'Moño'],[9,'Diadema'],[10,'Estrellitas'],[22,'Audífonos rosas'],[23,'Boina'],[24,'Gorra roja'],[21,'Máscara plateada']],
  jewel:[[6,'Aretes'],[23,'Arracadas'],[7,'Collar de perlas'],[22,'Choker rojo']],
  wrist:[[25,'Pulsera']],
  bag:[[20,'Tote de diseño'],[0,'Bolsa de flores'],[1,'Bolsa chocolate'],[2,'Bolsa azul'],[3,'Bandolera']],
  prop:[[20,'Tableta y lápiz'],[21,'Paleta de colores'],[22,'Cámara'],[23,'Pinceles'],[15,'Bitácora de bocetos'],[12,'Matcha'],[13,'Ramo azul'],[14,'Osito']]},
 dani:{
  hair:['Despeinado con fleco','Picos','Corto','Rizado','Peinado arriba','Degradado alto','Cortina larga'],
  top:[[3,'Camisa rosa abierta'],[0,'Suéter de rayas'],[1,'Chamarra negra'],[2,'Playera negra'],[30,'Sudadera </>'],[31,'Camisa de cuadros']],
  bottom:[[4,'Jeans baggy'],[5,'Pantalón negro'],[32,'Cargo'],[6,'Short de playa'],[7,'Short deportivo']],
  dress:[[8,'Playa'],[9,'Gym'],[10,'Salir juntos'],[11,'Pijama'],[16,'Traje de gala'],[17,'Bata guinda'],[18,'Look urbano']],
  shoes:[[12,'Tenis'],[13,'Botines'],[14,'Sandalias'],[15,'Pantuflas']],
  glasses:[[30,'De pasta'],[4,'Dorados'],[5,'Redondos oscuros']],
  head:[[33,'Audífonos gamer'],[10,'Gorra negra'],[8,'Gorra azul'],[9,'Gorra crema'],[35,'Gorro tejido'],[34,'Máscara de luchador']],
  jewel:[[36,'Gafete de la oficina'],[35,'Cadena']],
  wrist:[[37,'Reloj inteligente']],
  bag:[[31,'Mochila de laptop'],[32,'Mensajera']],
  prop:[[30,'Laptop con código'],[33,'Teclado mecánico'],[31,'Control'],[32,'Café programador'],[34,'Celular'],[35,'Matcha']]}
};

/* ---------- escenas ---------- */
function d13Person(d,male){
 const t1=d.topTint??0,t2=d.bottomTint??0,t3=d.dressTint??0,t4=d.shoeTint??0;
 let body=d13Neck(d);
 if(d.dress<0){const bare=d.bottom>=100?d18Bare(D18_BOTTOMS[d.bottom]):male?[6,7].includes(d.bottom):[6,7,22].includes(d.bottom);if(bare)body+=d13Legs(d);
  // Las botas altas van encima del pantalón corto, y el pantalón largo encima del zapato.
  const low=d13Bottom(d.bottom,t2,male,d.bottomPrint),feet=d13Shoes(d.shoes,male,t4);body+=(bare?low+feet:feet+low)+d13Top(d.top,t1,male,d,d.topPrint);}
 else{const n=d.dress,made=n>=100,legs=made?d18Legs(n):male?[8,9].includes(n):[8,9,10,16,17,18].includes(n);
  if(legs&&(made||(!male&&n!==17)))body+=d13Legs(d);
  const outfit=male?d14MaleOutfit(n,t3,d,d.dressPrint):d13FerDress(n,t3,d,d.dressPrint);
  const over=made?(d18Over(n)||legs):male?!legs:(n===11||n===17);
  body+=over?outfit+d13Shoes(d.shoes,male,t4):d13Shoes(d.shoes,male,t4)+outfit;}
 if(d.outer>=0)body+=d18Outer(d.outer,d.outerTint??0,d);
 body+=d13Neckwear(d.jewel);
 const hairStyle=[8,9,10,24,35].includes(d.hairExtra)&&male?2:d.hair;
 let head=d13Head(d,male)+d13Jewels(d.jewel)+(male?d14MaleHair(hairStyle,d.hairTone):d13HairFront(d.hair,d.hairTone));
 head+=[21,34].includes(d.hairExtra)?d13HeadExtra(d.hairExtra,d)+d13Glasses(d.glasses):d13Glasses(d.glasses)+d13HeadExtra(d.hairExtra,d);
 const held=d13Bag(d.bag)+d13Prop(d.prop)+d13Hands(d)+d13Wrist(d.wrist);
 const floor=d13E(150,446,male?88:66,8,'#6c4a44','none',0,.16);
 const wide=[.9,1,1.12][d.build??1];
 if(male){const big=x=>d13G(x,'translate(150 446) scale('+(1.2*wide)+' 1.12) translate(-150 -446)');return floor+big(d13Backpack(d.bag)+body)+d13G(head,'translate(150 205) scale(.9) translate(-150 -231)')+big(held);}
 const slim=x=>d13G(x,'translate(150 0) scale('+wide+' 1) translate(-150 0)');
 return floor+d13G(d13HairBack(d.hair,d.hairTone,false)+slim(body)+head+slim(held),'translate(150 446) scale(.92) translate(-150 -446)');
}
const d13HeadOnly=(d,male)=>male?d13Head(d,true)+d14MaleHair(d.hair,d.hairTone):d13HairBack(d.hair,d.hairTone)+d13Neck(d)+d13Head(d,false)+d13HairFront(d.hair,d.hairTone);
function d13Scene(d,mode='full'){return mode==='head'?d13HeadOnly(d,false):d13Person(d,false)}
function d14Scene(d,mode='full'){const male=d.gender==='dani';return mode==='head'?d13HeadOnly(d,male):d13Person(d,male)}
// Miniaturas del catálogo: se dibujan con las mismas piezas del personaje.
function d14Thumbnail(part,n,d){
 const male=d.gender==='dani',plain={...d,hairExtra:-1,glasses:-1,jewel:-1};
 if(part==='top')return {box:n>=100||n===20||n===21?'74 218 152 124':'74 222 152 106',art:d13Top(n,d.topTint??0,male,d,d.topPrint)};
 if(part==='outer')return {box:'70 222 160 176',art:d18Outer(n,d.outerTint??0,d)};
 if(part==='bottom')return {box:'86 296 128 138',art:d13Bottom(n,d.bottomTint??0,male,d.bottomPrint)};
 if(part==='dress')return {box:'64 222 172 228',art:male?d14MaleOutfit(n,d.dressTint??0,d,d.dressPrint):d13FerDress(n,d.dressTint??0,d,d.dressPrint)};
 if(part==='shoes')return {box:n>=100?'106 360 88 94':'106 394 88 58',art:d13Shoes(n,male,d.shoeTint??0)};
 if(part==='heads')return {box:male?'62 20 176 222':'40 -2 220 250',art:d13HeadOnly({...plain,hair:n},male)};
 if(part==='face')return {box:'86 108 128 116',art:d13Head(plain,male)};
 if(part==='clothing'){
  const isDress=(n>=8&&n<=11)||(n>=16&&n<=18);
  if(isDress)return {box:'72 222 156 212',art:male?d14MaleOutfit(n,d.dressTint??0,d):d13FerDress(n,d.dressTint??0,d)};
  if(n>=12&&n<=15)return {box:'106 394 88 58',art:d13Shoes(n,male,d.shoeTint??0)};
  if((n>=4&&n<=7)||n===22||n===32)return {box:'96 298 108 136',art:d13Bottom(n,d.bottomTint??0,male)};
  return {box:'74 222 152 106',art:d13Top(n,d.topTint??0,male,d)};
 }
 if([4,5,20,21,30].includes(n)&&part==='glasses')return {box:'78 126 144 64',art:d13Glasses(n)};
 if(part==='head')return {box:'58 14 184 '+([21,34].includes(n)?236:176),art:d13HeadExtra(n,plain)};
 if(part==='jewel')return [6,23].includes(n)?{box:'58 164 40 46',art:d13Jewels(n)}:{box:n===36?'120 228 60 90':'118 216 64 52',art:d13Neckwear(n)};
 if(part==='wrist')return {box:n===37?'188 294 34 30':'80 296 32 24',art:d13Wrist(n)};
 if(part==='bag')return {box:n===31?'92 230 116 118':n===32?'124 232 98 122':'166 308 80 90',art:d13Backpack(n)+d13Bag(n)};
 return {box:'32 278 112 100',art:d13Prop(n)};
}
const d13Thumbnail=(part,n,d)=>part==='extras'?d14Thumbnail(n<4?'bag':n<6?'glasses':n<8?'jewel':n<11?'head':'prop',n,d):d14Thumbnail(part,n,d);
const D14_DANI_INITIAL={gender:'dani',skin:1,hair:0,hairTone:0,eyes:0,eyeStyle:0,brows:0,mouth:0,marks:0,beard:0,build:1,top:3,bottom:4,dress:-1,shoes:12,bag:-1,glasses:-1,jewel:-1,wrist:-1,hairExtra:-1,prop:-1,lip:false,back:3,topTint:0,bottomTint:0,dressTint:0,shoeTint:0,outer:-1,outerTint:0,topPrint:0,bottomPrint:0,dressPrint:0};
