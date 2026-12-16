// Mercante in Fiera: illustrazioni originali delle carte (SVG disegnati a mano, 100x100 per figura)
(function(){
const C={ink:'#3a2a1f',red:'#b0332f',dred:'#7a1f2b',gold:'#d6aa4c',dgold:'#a37b2c',green:'#2f7353',dgreen:'#1f4a37',blue:'#3d6690',lblue:'#a9cbe3',brown:'#7b5233',lbrown:'#b9895d',skin:'#f1d0ae',pink:'#e7a0a0',white:'#fbf1dc',gray:'#8f9490',lgray:'#d3d5d0',orange:'#e07b35',yellow:'#f2c94c',purple:'#6c4b7d',cream:'#f4e6c8'};
const R=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const O=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const E=(x,y,rx,ry,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${o}/>`;
const P=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const L=(d,s,w=2,o='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const star=(cx,cy,r1,r2,n=5,f=C.gold,rot=-90)=>{let d='';for(let i=0;i<n*2;i++){const r=i%2?r2:r1,a=(rot+i*180/n)*Math.PI/180;d+=(i?'L':'M')+(cx+r*Math.cos(a)).toFixed(1)+' '+(cy+r*Math.sin(a)).toFixed(1)}return P(d+'Z',f)};
const eyes=(y=44,dx=5.5,cx=50)=>O(cx-dx,y,1.8,C.ink)+O(cx+dx,y,1.8,C.ink);

// cappelli
const H={
  top:(b=C.red)=>R(38,12,24,20,C.ink,'rx="2"')+R(31,30,38,4.5,C.ink,'rx="2"')+R(38,25,24,3.5,b),
  cap:(c)=>P('M34 38 Q35 24 50 24 Q65 24 66 38Z',c)+P('M60 36 Q70 35 76 39 Q68 40 62 39Z',c)+O(50,24,2,c),
  beret:(c)=>E(50,30,18,6.5,c)+O(53,23.5,2.2,c),
  kerchief:(c)=>P('M33 46 Q32 24 50 24 Q68 24 67 46 Q64 36 50 33 Q36 36 33 46Z',c)+P('M64 40 L74 50 L66 50Z',c),
  chef:()=>R(38,24,24,9,C.white,'stroke="#ddd"')+O(41,21,7,C.white)+O(50,16,8.5,C.white)+O(59,21,7,C.white),
  wide:(c)=>E(50,32,24,5,c)+P('M38 32 Q38 18 50 18 Q62 18 62 32Z',c)+R(38,28,24,3,C.dred),
  jester:()=>P('M36 37 Q28 18 14 22 Q28 26 42 33Z',C.red)+P('M64 37 Q72 18 86 22 Q72 26 58 33Z',C.gold)+P('M35 37 Q50 18 65 37Z',C.green)+O(14,22,3,C.gold)+O(86,22,3,C.red),
  santa:()=>P('M34 36 Q40 14 62 12 Q76 14 80 30 Q70 22 64 24 Q66 30 66 36Z',C.red)+O(80,31,5,C.white)+R(31,32,38,7,C.white,'rx="3.5"'),
  elf:()=>P('M34 36 Q46 4 78 8 Q60 16 66 36Z',C.green)+O(78,8,4,C.red)+R(33,32,34,6,C.red,'rx="3"'),
  witch:()=>P('M36 30 L52 2 L62 30Z',C.ink)+E(50,31,26,5,C.ink)+P('M33 48 Q31 30 50 30 Q69 30 67 48 Q63 37 50 36 Q37 37 33 48Z',C.dred),
  shako:()=>R(37,4,26,30,C.ink,'rx="3"')+R(37,28,26,5,C.gold)+star(50,16,5,2.3,5,C.gold)+R(48,0,4,6,C.red),
  felt:(c)=>P('M38 32 L50 8 L62 32Z',c)+E(50,32,20,4.5,c)+L('M46 14 L54 14',C.red,2),
  halo:()=>E(50,22,15,4,'none',`stroke="${C.gold}" stroke-width="3"`),
};
// figura umana: busto, testa e accessori
function person(o){
  const sk=o.skin||C.skin,coat=o.coat||C.red;let s=o.back||'';
  s+=P('M22 100 Q24 66 50 61 Q76 66 78 100Z',coat);
  if(o.chest)s+=o.chest;
  if(o.hairBack)s+=o.hairBack;
  if(o.ears)s+=O(35,46,4,sk)+O(65,46,4,sk);
  if(o.elfEars)s+=P('M36 44 L24 36 L35 50Z',sk)+P('M64 44 L76 36 L65 50Z',sk);
  s+=O(50,45,15.5,sk);
  if(o.hair)s+=P('M34.5 44 Q34 28 50 28.5 Q66 28 65.5 44 Q61 35 50 35 Q39 35 34.5 44Z',o.hair);
  if(o.beard)s+=P('M35 47 Q36 68 50 70 Q64 68 65 47 Q60 56 50 56 Q40 56 35 47Z',o.beard);
  s+=eyes(45);
  s+=O(41.5,51,2.6,C.pink,'opacity=".55"')+O(58.5,51,2.6,C.pink,'opacity=".55"');
  s+=L(o.teeth?'M45 54 L55 54':'M46 53 Q50 56 54 53',C.ink,1.5);
  if(o.teeth)s+=R(44.5,54,11,5,C.white,`stroke="${C.ink}" stroke-width=".8"`)+L('M48 54 L48 59 M51.5 54 L51.5 59',C.ink,.7);
  if(o.must)s+=P('M41 52 Q46 48 50 51 Q54 48 59 52 Q54 54 50 52.5 Q46 54 41 52Z',o.must);
  if(o.nose)s+=o.nose;
  if(o.hat)s+=o.hat;
  if(o.prop)s+=o.prop;
  return s;
}
const coins=(x,y)=>[0,1,2].map(i=>E(x,y-i*4,8,3,C.gold,`stroke="${C.dgold}" stroke-width="1"`)).join('');

const ART={
  mercante:()=>person({coat:C.dgreen,hair:C.brown,must:C.brown,hat:H.top(C.gold),chest:P('M44 64 L50 76 L56 64Z',C.white)+O(50,72,1.5,C.gold),
    prop:P('M72 74 q-9 6 -7 16 q2 7 12 7 q10 0 12 -7 q2 -10 -7 -16z',C.gold,`stroke="${C.dgold}" stroke-width="1.2"`)+P('M72 74 l10 0 l-2.5 -5 l-5 0z',C.dgold)+star(77,87,4.5,2,5,C.dred)+coins(22,94)}),
  banditore:()=>person({coat:C.red,hair:C.ink,hat:H.cap(C.dred),chest:L('M40 70 L40 98 M60 70 L60 98',C.gold,2),
    prop:P('M60 49 L86 36 L86 64 Z',C.gold,`stroke="${C.dgold}" stroke-width="1.2"`)+R(55,46,7,8,C.dgold,'rx="1"')+L('M91 42 Q95 50 91 58 M95 37 Q101 50 95 63',C.dgold,1.8)}),
  indovina:()=>person({coat:C.purple,hat:H.kerchief(C.red),hairBack:P('M33 46 Q30 64 38 66 L40 46Z',C.ink)+P('M67 46 Q70 64 62 66 L60 46Z',C.ink),
    prop:O(36,58,2,C.gold)+O(64,58,2,C.gold)+O(50,80,13,C.lblue,`stroke="#fff" stroke-width="1"`)+E(46,76,4,3,'#fff','opacity=".7"')+P('M37 92 h26 l-4 7 h-18z',C.dgold)+star(22,70,4,1.6,4,C.yellow)+star(80,64,3,1.2,4,C.yellow)}),
  saltimbanco:()=>person({coat:C.gold,hat:H.jester(),chest:P('M22 100 Q24 66 50 61 L50 100Z',C.red)+P('M40 62 L50 72 L60 62 L56 66 L50 68 L44 66Z',C.white),
    prop:O(30,82,7,C.blue)+O(72,78,7,C.green)+O(51,88,6,C.red)}),
  mangiafuoco:()=>person({coat:C.dred,hair:C.ink,beard:C.ink,must:C.ink,
    prop:R(76,52,4.5,44,C.brown,'rx="2"')+P('M78 54 Q66 40 75 24 Q77 33 81 29 Q89 42 78 54Z',C.orange)+P('M78 51 Q72 42 76 33 Q79 40 80 38 Q83 45 78 51Z',C.yellow)}),
  palloncinaio:()=>person({coat:C.blue,hair:C.brown,hat:H.cap(C.gold),
    prop:L('M74 72 L66 26 M74 72 L80 16 M74 72 L90 32',C.ink,1)+E(66,22,7,8.5,C.red)+E(80,12,7.5,9,C.gold)+E(90,28,6.5,8,C.green)+O(74,73,3,C.skin)}),
  arrotino:()=>person({coat:C.brown,hair:C.ink,hat:H.beret(C.ink),must:C.ink,
    prop:O(76,80,13,C.gray,`stroke="${C.ink}" stroke-width="1.5"`)+O(76,80,3,C.ink)+L('M76 67 L76 93 M63 80 L89 80',C.ink,1)+L('M64 68 L58 62 M66 64 L62 56 M69 66 L68 58',C.orange,1.6)}),
  spazzacamino:()=>person({coat:C.ink,hat:H.top(C.ink),skin:'#e2c09e',chest:L('M50 64 L50 98',C.gray,1.4),
    nose:O(40,56,2.2,'#6b6b6b','opacity=".5"')+O(61,42,1.8,'#6b6b6b','opacity=".5"'),
    prop:L('M20 98 L20 30',C.brown,3)+[...Array(12)].map((_,i)=>{const a=i*30*Math.PI/180;return L(`M20 26 L${(20+11*Math.cos(a)).toFixed(1)} ${(26+11*Math.sin(a)).toFixed(1)}`,C.ink,2)}).join('')}),
  lavandaia:()=>person({coat:C.lblue,hat:H.kerchief(C.white),hairBack:P('M34 46 Q32 58 38 60 L40 46Z',C.brown),
    prop:P('M28 76 h44 l-6 22 h-32z',C.lbrown)+L('M30 84 h40 M32 91 h36',C.brown,1.2)+O(36,75,6,C.white)+O(47,73,7,C.white)+O(59,74,6.5,'#cfe3f1')+O(68,76,5,C.white)}),
  fornaio:()=>person({coat:C.white,must:C.brown,hat:H.chef(),chest:L('M50 64 L50 98',C.lgray,1.4)+O(46,74,1.3,C.lgray)+O(46,84,1.3,C.lgray),
    prop:E(50,86,26,10,C.lbrown,`stroke="${C.brown}" stroke-width="1.2"`)+L('M36 82 L40 90 M46 80 L50 90 M56 80 L60 90 M65 82 L68 88',C.brown,1.6)}),
  pescatore:()=>person({coat:C.blue,beard:C.lgray,must:C.lgray,hat:P('M32 38 Q34 22 50 22 Q66 22 68 38 L74 42 Q50 34 26 42Z',C.yellow),
    prop:E(76,80,13,7,C.orange,'transform="rotate(-20 76 80)"')+P('M64 86 L54 82 L58 92Z',C.orange)+O(83,76,1.6,C.ink)}),
  pastore:()=>person({coat:C.brown,beard:C.brown,hat:H.wide(C.dgreen),chest:P('M28 80 Q50 72 72 80 L74 92 Q50 86 26 92Z',C.cream),
    prop:L('M84 98 L84 34 Q84 22 76 24 Q70 26 72 32',C.lbrown,3.5)}),
  suonatore:()=>person({coat:C.green,must:C.ink,hat:H.beret(C.red),
    prop:R(26,72,10,22,C.red,'rx="2"')+R(64,72,10,22,C.red,'rx="2"')+P('M36 74 L40 92 L44 74 L48 92 L52 74 L56 92 L60 74 L64 92 L64 74Z',C.cream,`stroke="${C.ink}" stroke-width=".8"`)+R(36,72,28,2,C.ink)+R(36,92,28,2,C.ink)+O(31,78,1.4,C.white)+O(31,84,1.4,C.white)+O(31,90,1.4,C.white)}),
  fioraia:()=>person({coat:C.pink,hair:C.brown,hairBack:P('M33 44 Q28 70 38 72 L40 46Z',C.brown)+P('M67 44 Q72 70 62 72 L60 46Z',C.brown),
    prop:P('M44 98 L32 72 L58 72Z',C.cream,`stroke="${C.lbrown}" stroke-width="1"`)+O(36,68,5,C.red)+O(46,64,5,C.yellow)+O(56,68,5,C.purple)+O(41,58,4.5,C.orange)+O(52,58,4.5,C.red)+O(36,68,1.6,C.yellow)+O(56,68,1.6,C.yellow)+L('M28 70 Q24 66 26 62',C.green,2)}),
  calzolaio:()=>person({coat:C.lbrown,hair:C.lgray,must:C.lgray,chest:P('M34 70 L66 70 L68 100 L32 100Z',C.brown),nose:O(44,45,4.5,'none',`stroke="${C.ink}" stroke-width="1"`)+O(56,45,4.5,'none',`stroke="${C.ink}" stroke-width="1"`)+L('M48.5 45 L51.5 45',C.ink,1),
    prop:P('M66 62 L80 62 L80 84 Q92 84 94 92 L94 96 L66 96Z',C.dred,`stroke="${C.ink}" stroke-width="1"`)+L('M68 96 L94 96',C.ink,2.5)}),
  postino:()=>person({coat:C.blue,hair:C.ink,hat:H.cap(C.blue)+R(44,26,12,4,C.gold),chest:L('M30 66 L70 96',C.brown,4),
    prop:R(58,72,30,20,C.white,`stroke="${C.ink}" stroke-width="1" transform="rotate(-8 73 82)"`)+L('M58 74 L73 84 L88 70',C.ink,1,'transform="rotate(-8 73 82)"')+O(80,77,2.6,C.red)}),
  gatto:()=>{const f='#e08a3c';return P('M28 98 Q26 64 50 62 Q74 64 72 98Z',f)+L('M70 94 Q94 90 86 66',f,7)+P('M32 36 L31 12 L47 26Z',f)+P('M68 36 L69 12 L53 26Z',f)+P('M34 30 L34 18 L43 26Z',C.pink)+P('M66 30 L66 18 L57 26Z',C.pink)+O(50,44,20,f)+L('M44 27 L46 33 M50 26 L50 32 M56 27 L54 33',C.brown,1.8)+E(50,53,10,7,C.white)+E(42,43,3,4,'#5d9b4a')+E(58,43,3,4,'#5d9b4a')+E(42,43,1,3.4,C.ink)+E(58,43,1,3.4,C.ink)+P('M47 49 L53 49 L50 52Z',C.pink)+L('M50 52 L50 55 M50 55 Q47 58 45 56 M50 55 Q53 58 55 56',C.ink,1.1)+L('M40 52 L28 50 M40 55 L28 57 M60 52 L72 50 M60 55 L72 57',C.ink,.8)+L('M40 76 L44 80 M60 76 L56 80',C.brown,1.6)},
  cane:()=>{const f='#a6703f';return P('M28 98 Q26 66 50 64 Q74 66 72 98Z',f)+R(34,64,32,5,C.red,'rx="2.5"')+O(50,73,3,C.gold)+E(30,46,7,16,'#6e4527','transform="rotate(14 30 46)"')+E(70,46,7,16,'#6e4527','transform="rotate(-14 70 46)"')+O(50,43,18,f)+E(50,54,12,9,'#e8c9a2')+E(50,49,4.5,3.2,C.ink)+P('M47 59 Q50 68 53 59Z',C.pink)+L('M50 52 L50 56 M45 57 Q50 60 55 57',C.ink,1.2)+eyes(40,7)+E(57,38,5,4,'#6e4527','opacity=".6"')},
  asino:()=>{const f='#9a9a96';return E(39,20,6,18,f,'transform="rotate(-14 39 20)"')+E(61,20,6,18,f,'transform="rotate(14 61 20)"')+E(39,22,2.5,12,C.pink,'transform="rotate(-14 39 22)"')+E(61,22,2.5,12,C.pink,'transform="rotate(14 61 22)"')+P('M28 100 Q28 78 50 76 Q72 78 72 100Z',f)+E(50,50,16,24,f)+P('M46 26 L50 34 L54 26 L52 32 L50 30 L48 32Z',C.ink)+E(50,68,14,11,'#d5d4cf')+E(45,68,1.8,2.6,C.ink)+E(55,68,1.8,2.6,C.ink)+L('M45 74 Q50 77 55 74',C.ink,1.2)+eyes(46,7)},
  gallo:()=>L('M66 52 Q90 30 86 60 M68 58 Q94 46 88 72 M66 64 Q86 64 84 80',C.green,5)+L('M70 54 Q88 40 84 64',C.dgreen,3)+E(50,66,22,18,C.orange)+P('M38 60 Q52 54 64 66 Q54 76 40 72Z','#c8582a')+O(38,38,11,C.orange)+P('M32 30 Q32 20 37 26 Q38 16 42 26 Q46 18 46 30Z',C.red)+P('M27 38 L18 41 L27 43Z',C.yellow)+P('M29 44 Q26 52 31 52 Q33 48 32 44Z',C.red)+O(36,36,1.7,C.ink)+L('M44 82 L42 96 L36 98 M42 96 L46 98 M56 82 L58 96 L52 98 M58 96 L63 98',C.yellow,2.2),
  gallina:()=>E(46,64,24,20,C.white,`stroke="${C.lgray}" stroke-width="1.2"`)+P('M66 52 Q80 44 78 62 Q74 60 70 64Z',C.white,`stroke="${C.lgray}" stroke-width="1.2"`)+P('M34 62 Q48 56 58 66 Q48 74 36 70Z',C.lgray)+O(36,40,11,C.white,`stroke="${C.lgray}" stroke-width="1.2"`)+P('M32 31 Q33 24 37 29 Q39 23 42 30Z',C.red)+P('M25 40 L17 42 L25 44Z',C.yellow)+P('M27 45 Q25 51 29 51 Q31 48 30 45Z',C.red)+O(34,38,1.7,C.ink)+L('M42 83 L40 95 M54 83 L56 95',C.yellow,2.2)+E(80,88,8,10,C.cream,`stroke="${C.lbrown}" stroke-width="1"`)+R(10,96,82,2.5,C.lbrown,'rx="1"'),
  maiale:()=>{const f='#f0aeb2',d='#e08a92';return P('M28 28 L22 10 L42 22Z',d)+P('M72 28 L78 10 L58 22Z',d)+O(50,52,28,f)+E(50,62,12,8.5,d)+E(46,62,2,3,C.ink)+E(54,62,2,3,C.ink)+eyes(46,9)+O(36,56,3.5,d,'opacity=".6"')+O(64,56,3.5,d,'opacity=".6"')+L('M44 74 Q50 78 56 74',C.ink,1.3)},
  mucca:()=>P('M30 24 Q24 14 28 10 Q30 18 36 22Z',C.lgray)+P('M70 24 Q76 14 72 10 Q70 18 64 22Z',C.lgray)+E(24,36,9,5,C.white,`stroke="${C.ink}" stroke-width="1" transform="rotate(20 24 36)"`)+E(76,36,9,5,C.white,`stroke="${C.ink}" stroke-width="1" transform="rotate(-20 76 36)"`)+E(50,46,22,24,C.white,`stroke="${C.ink}" stroke-width="1"`)+P('M34 30 Q40 24 46 30 Q44 40 36 38Z',C.ink)+P('M60 44 Q70 40 70 52 Q62 56 58 50Z',C.ink)+E(50,66,18,11,'#f2b8b8')+E(44,66,2.2,3,C.ink)+E(56,66,2.2,3,C.ink)+eyes(46,8)+L('M38 78 Q50 86 62 78',C.red,3)+P('M45 84 L55 84 L57 94 L43 94Z',C.gold)+O(50,95,2,C.dgold),
  pecora:()=>{let w='';[[30,34],[42,26],[58,26],[70,34],[76,48],[72,62],[62,72],[50,76],[38,72],[28,62],[24,48]].forEach(([x,y])=>w+=O(x,y,10,C.white,`stroke="${C.lgray}" stroke-width="1.2"`));return w+E(30,52,7,4,'#3b3532','transform="rotate(-25 30 52)"')+E(70,52,7,4,'#3b3532','transform="rotate(25 70 52)"')+E(50,54,13,17,'#3b3532')+O(44,30,7,C.white)+O(50,27,7,C.white)+O(56,30,7,C.white)+O(45,50,2,C.white)+O(55,50,2,C.white)+O(45,50,1,C.ink)+O(55,50,1,C.ink)+L('M46 64 Q50 67 54 64',C.lgray,1.2)+L('M38 86 L38 98 M62 86 L62 98',C.ink,3)},
  cavallo:()=>{const f='#8a5a33';return P('M38 20 L36 8 L44 16Z',f)+P('M62 20 L64 8 L56 16Z',f)+P('M34 100 Q32 80 36 64 L64 64 Q68 80 66 100Z',f)+E(50,48,16,28,f)+P('M42 18 Q50 12 58 18 Q56 28 50 30 Q44 28 42 18Z','#3a2617')+P('M58 20 Q72 30 70 60 Q66 44 60 32Z','#3a2617')+P('M47 28 L53 28 L52 56 L48 56Z',C.white)+E(50,70,12,9,'#b48660')+E(45,70,1.8,3,C.ink)+E(55,70,1.8,3,C.ink)+eyes(42,10)},
  pappagallo:()=>L('M12 84 L88 84',C.brown,4)+P('M44 70 L36 100 L48 100 L54 74Z',C.blue)+P('M52 72 L54 100 L62 100 L58 72Z',C.red)+E(50,58,16,22,C.green)+P('M40 50 Q30 66 42 80 Q52 66 46 50Z','#25603f')+O(50,32,13,C.red)+P('M58 30 Q70 30 68 42 Q64 38 58 38Z',C.cream,`stroke="${C.ink}" stroke-width=".8"`)+O(49,29,4,C.white)+O(50,29,2,C.ink)+L('M42 82 L40 88 M54 82 L56 88',C.ink,1.8),
  orso:()=>{const f='#7b4f2e';return O(28,28,10,f)+O(72,28,10,f)+O(28,28,5,'#b48660')+O(72,28,5,'#b48660')+P('M24 100 Q24 74 50 72 Q76 74 76 100Z',f)+O(50,50,25,f)+E(50,60,13,10,'#c9a07a')+E(50,55,5,3.5,C.ink)+L('M50 58 L50 62 M45 63 Q50 66 55 63',C.ink,1.3)+eyes(44,9)+P('M38 80 L50 86 L38 92Z',C.red)+P('M62 80 L50 86 L62 92Z',C.red)+O(50,86,3,C.dred)},
  gufo:()=>L('M10 92 L90 92',C.brown,5)+P('M32 30 L28 14 L42 26Z',C.brown)+P('M68 30 L72 14 L58 26Z',C.brown)+E(50,58,24,32,C.brown)+E(50,68,15,20,C.cream)+L('M44 62 L47 65 L50 62 L53 65 L56 62 M44 72 L47 75 L50 72 L53 75 L56 72',C.lbrown,1.2)+O(40,44,10,C.white)+O(60,44,10,C.white)+O(40,44,6,C.yellow)+O(60,44,6,C.yellow)+O(40,44,3,C.ink)+O(60,44,3,C.ink)+P('M47 52 L53 52 L50 59Z',C.orange)+L('M42 90 L42 95 M58 90 L58 95',C.orange,2),
  lumaca:()=>P('M8 92 Q8 80 22 80 L82 82 Q94 84 92 92Z','#bcd27a')+L('M16 80 L10 62 M22 80 L22 62',C.ink,1.4)+O(10,61,2.5,C.ink)+O(22,61,2.5,C.ink)+O(17,85,1.5,C.ink)+O(58,56,25,C.lbrown,`stroke="${C.brown}" stroke-width="2"`)+L('M58 56 m0 0 q6 0 6 6 q0 10 -12 10 q-16 0 -16 -16 q0 -20 22 -20 q26 0 24 26',C.brown,2.4),
  pescerosso:()=>E(50,22,22,4,C.lblue,'opacity=".7"')+P('M28 22 Q8 46 22 78 Q36 96 64 96 Q86 92 84 60 Q82 36 72 22Z',C.lblue,'opacity=".55"')+P('M17 50 Q50 44 83 50 Q86 80 64 94 Q36 96 22 78 Q14 64 17 50Z','#7fb2d6','opacity=".55"')+E(50,68,14,9,C.orange)+P('M64 68 L76 60 L74 68 L76 76Z',C.orange)+O(43,66,1.8,C.ink)+P('M48 60 Q52 54 56 60Z','#c95b22')+O(30,40,2,C.white)+O(36,32,1.5,C.white)+L('M26 34 Q24 50 30 62',C.white,2,'opacity=".7"')+R(26,94,48,4,C.dgold,'rx="2"'),
  bilancia:()=>P('M34 96 L66 96 L58 88 L42 88Z',C.dgold)+R(48,26,4,62,C.gold)+O(50,22,4.5,C.gold)+R(16,28,68,4,C.gold,'rx="2"')+L('M20 32 L12 60 M20 32 L28 60 M80 32 L72 60 M80 32 L88 60',C.dgold,1.2)+P('M8 60 Q20 72 32 60Z',C.gold)+P('M68 60 Q80 72 92 60Z',C.gold)+O(16,57,3,C.red)+O(22,57,3,C.red)+R(76,54,8,6,C.lgray),
  lanterna:()=>L('M40 14 Q50 2 60 14',C.ink,2.5)+P('M34 24 L66 24 L60 14 L40 14Z',C.ink)+R(36,24,28,52,C.yellow,'opacity=".9"')+O(50,50,22,C.yellow,'opacity=".25"')+P('M50 40 Q42 52 50 60 Q58 52 50 40Z',C.orange)+L('M36 24 L36 76 M64 24 L64 76 M50 24 L50 34 M50 64 L50 76',C.ink,2)+P('M30 76 L70 76 L64 88 L36 88Z',C.ink)+R(42,88,16,6,C.dgold),
  ombrello:()=>P('M10 50 Q14 14 50 12 Q86 14 90 50 Q82 44 74 50 Q66 44 58 50 Q50 44 42 50 Q34 44 26 50 Q18 44 10 50Z',C.red)+L('M50 12 Q38 30 42 50 M50 12 Q62 30 58 50 M50 12 Q24 26 26 50 M50 12 Q76 26 74 50',C.dred,1.2)+O(50,10,2.5,C.gold)+L('M50 48 L50 86 Q50 94 42 94 Q36 94 36 88',C.ink,3.2),
  mongolfiera:()=>P('M50 6 Q84 6 84 38 Q84 58 60 72 L40 72 Q16 58 16 38 Q16 6 50 6Z',C.red)+P('M50 6 Q62 6 64 38 Q64 58 56 72 L44 72 Q36 58 36 38 Q38 6 50 6Z',C.gold)+P('M50 6 Q54 6 54 38 Q54 58 52 72 L48 72 Q46 58 46 38 Q46 6 50 6Z',C.red)+L('M40 72 L42 84 M60 72 L58 84',C.ink,1)+R(40,84,20,12,C.lbrown,'rx="2"')+L('M40 88 L60 88',C.brown,1)+E(14,84,8,4,C.white,'opacity=".9"')+E(88,70,8,4,C.white,'opacity=".9"'),
  giostra:()=>P('M50 6 L92 40 L8 40Z',C.red)+P('M50 6 L64 40 L36 40Z',C.white)+P('M50 6 L58 40 L42 40Z',C.red)+L('M50 6 L50 0',C.ink,1.5)+P('M50 0 L58 2 L50 4Z',C.gold)+P('M8 40 Q14 48 20 40 Q26 48 32 40 Q38 48 44 40 Q50 48 56 40 Q62 48 68 40 Q74 48 80 40 Q86 48 92 40Z',C.gold)+L('M24 44 L24 86 M50 44 L50 86 M76 44 L76 86',C.dgold,2.5)+P('M16 66 Q20 56 30 60 L32 70 L18 72Z',C.white,`stroke="${C.ink}" stroke-width=".8"`)+P('M68 62 Q72 52 82 56 L84 66 L70 68Z',C.white,`stroke="${C.ink}" stroke-width=".8"`)+P('M42 72 Q46 62 56 66 L58 76 L44 78Z',C.lbrown,`stroke="${C.ink}" stroke-width=".8"`)+E(50,90,44,7,C.dred)+E(50,87,44,6,C.red),
  zucchero:()=>L('M50 98 L50 50',C.cream,4)+L('M50 98 L50 50',C.lbrown,1)+[[50,30,20],[34,36,14],[66,36,14],[40,20,13],[60,20,13],[50,46,12],[30,26,9],[70,26,9]].map(([x,y,r])=>O(x,y,r,'#f3a6c4')).join('')+O(44,24,5,'#fbd0e0')+O(60,34,4,'#fbd0e0'),
  chiave:()=>O(26,50,17,C.gold,`stroke="${C.dgold}" stroke-width="1.5"`)+O(26,50,7,'none',`stroke="${C.dgold}" stroke-width="3"`)+star(26,50,4,2,6,C.dred)+R(42,46,48,8,C.gold,`stroke="${C.dgold}" stroke-width="1.2"`)+R(72,54,6,12,C.gold,`stroke="${C.dgold}" stroke-width="1.2"`)+R(82,54,6,8,C.gold,`stroke="${C.dgold}" stroke-width="1.2"`),
  campana:()=>L('M44 12 Q50 4 56 12',C.red,3)+P('M42 16 L46 10 L50 16 L54 10 L58 16Z',C.red)+P('M50 16 Q30 18 30 48 Q30 68 18 76 L82 76 Q70 68 70 48 Q70 18 50 16Z',C.gold,`stroke="${C.dgold}" stroke-width="1.5"`)+R(16,74,68,6,C.dgold,'rx="3"')+O(50,86,6,C.dgold)+L('M40 30 Q38 46 40 60',C.white,2.5,'opacity=".6"'),
  luna:()=>P('M62 12 A40 40 0 1 0 62 88 A30 30 0 1 1 62 12Z',C.yellow)+O(40,40,1.8,C.ink)+L('M32 58 Q38 62 44 58',C.ink,1.4)+O(30,50,3,C.orange,'opacity=".4"')+star(78,30,6,2.4,5,C.cream)+star(84,64,4,1.6,5,C.cream)+star(70,82,3,1.2,5,C.cream),
  sole:()=>[...Array(12)].map((_,i)=>`<path d="M50 4 L55 20 L45 20Z" fill="${i%2?C.yellow:C.orange}" transform="rotate(${i*30} 50 50)"/>`).join('')+O(50,50,26,C.yellow,`stroke="${C.orange}" stroke-width="2"`)+eyes(46,8)+O(38,55,3.5,C.orange,'opacity=".5"')+O(62,55,3.5,C.orange,'opacity=".5"')+L('M41 58 Q50 66 59 58',C.ink,1.8),
  botte:()=>E(50,94,34,4,'#000','opacity=".12"')+P('M24 20 Q16 55 24 90 L76 90 Q84 55 76 20Z','#a0612c')+L('M37 20 Q33 55 37 90 M50 20 L50 90 M63 20 Q67 55 63 90',C.brown,1.4)+L('M22 32 Q50 38 78 32 M19 55 Q50 61 81 55 M22 78 Q50 84 78 78',C.gray,4)+L('M22 32 Q50 38 78 32 M19 55 Q50 61 81 55 M22 78 Q50 84 78 78',C.lgray,1.2)+E(50,20,26,6,'#c0844a',`stroke="${C.brown}" stroke-width="1.5"`)+E(50,20,20,4,'#8a5228')+O(50,66,3.2,C.ink),
  // Natale
  babbo:()=>person({coat:C.red,beard:C.white,must:C.white,hat:H.santa(),chest:R(22,84,56,7,C.ink)+R(45,83,10,9,C.gold,'rx="1.5"')+R(48,64,4,20,C.white),beard2:1,
    prop:R(66,72,22,20,C.green,'rx="2"')+R(75,72,4,20,C.gold)+R(66,80,22,4,C.gold)+P('M77 72 Q70 64 74 62 Q78 64 77 72 Q84 64 82 62 Q78 64 77 72Z',C.gold)}),
  befana:()=>person({coat:'#5b4636',hat:H.witch(),skin:'#ecc9a2',nose:P('M49 46 L54 51 L49 52Z','#d4a77c'),chest:P('M30 76 Q50 70 70 76 L72 88 Q50 82 28 88Z','#8b6d4b'),
    prop:L('M12 96 L88 40',C.lbrown,3.2)+P('M80 46 L98 30 L96 40 L100 44 L90 52Z',C.yellow,`stroke="${C.dgold}" stroke-width="1"`)+L('M78 44 L86 52',C.red,2)}),
  renna:()=>{const f='#8d5b34';return L('M36 26 Q26 14 30 4 M30 14 L20 10 M33 20 L22 22 M64 26 Q74 14 70 4 M70 14 L80 10 M67 20 L78 22',C.lbrown,3.4)+E(30,34,8,4,f,'transform="rotate(-25 30 34)"')+E(70,34,8,4,f,'transform="rotate(25 70 34)"')+P('M30 100 Q30 80 50 78 Q70 80 70 100Z',f)+E(50,52,17,24,f)+E(50,66,12,10,'#c9a07a')+O(50,62,6.5,C.red)+O(48,60,2,'#fff','opacity=".7"')+L('M45 72 Q50 75 55 72',C.ink,1.2)+eyes(46,8)+R(38,82,24,5,C.green,'rx="2"')+O(50,88,3.5,C.gold)},
  elfo:()=>person({coat:C.green,elfEars:1,hair:'#c77a3a',hat:H.elf(),chest:P('M22 100 Q30 80 50 80 Q70 80 78 100Z',C.dgreen)+L('M36 66 L44 74 L50 66 L56 74 L64 66',C.red,2.5),
    prop:R(64,76,22,18,C.red,'rx="2"')+R(73,76,4,18,C.gold)+R(64,82,22,4,C.gold)}),
  pupazzo:()=>L('M28 64 L10 52 M16 56 L12 48 M72 64 L90 52 M84 56 L88 48',C.brown,2.4)+O(50,76,22,C.white,`stroke="${C.lgray}" stroke-width="1.2"`)+O(50,42,15,C.white,`stroke="${C.lgray}" stroke-width="1.2"`)+R(38,6,24,20,C.ink,'rx="2"')+R(32,24,36,4.5,C.ink,'rx="2"')+R(38,20,24,3.5,C.red)+eyes(39,5)+P('M50 43 L64 46 L50 47Z',C.orange)+[44,48,52,56].map(x=>O(x,51+Math.abs(x-50)*-.2,1.1,C.ink)).join('')+R(36,55,28,6,C.red,'rx="3"')+R(56,58,6,14,C.red,'rx="2"')+O(50,70,2,C.ink)+O(50,80,2,C.ink)+O(50,90,2,C.ink),
  zampognaro:()=>person({coat:'#6e5038',beard:C.ink,must:C.ink,hat:H.felt('#3b2e24'),chest:P('M22 100 Q24 66 50 61 Q40 80 34 100Z','#8b6d4b')+P('M78 100 Q76 66 50 61 Q60 80 66 100Z','#8b6d4b'),
    prop:E(58,82,16,12,C.lbrown,`stroke="${C.brown}" stroke-width="1.2"`)+L('M48 88 L40 100 M54 92 L52 100 M64 90 L70 100 M72 78 L86 96',C.ink,2.5)+L('M50 72 L56 60',C.ink,2)}),
  angelo:()=>person({coat:C.white,hair:C.yellow,hat:H.halo(),hairBack:O(38,38,6,C.yellow)+O(62,38,6,C.yellow)+O(36,48,5,C.yellow)+O(64,48,5,C.yellow),
    back:P('M38 70 Q8 50 6 76 Q14 90 36 86Z',C.cream,`stroke="${C.lgray}" stroke-width="1"`)+P('M62 70 Q92 50 94 76 Q86 90 64 86Z',C.cream,`stroke="${C.lgray}" stroke-width="1"`),chest:R(22,80,56,3,C.gold),
    prop:star(50,90,6,2.5,5,C.gold)}),
  schiaccianoci:()=>person({coat:C.red,hat:H.shako(),must:C.white,teeth:1,skin:'#f4d7b8',beard:C.white,chest:R(46,64,8,36,C.gold)+O(50,72,1.6,C.dred)+O(50,82,1.6,C.dred)+O(50,92,1.6,C.dred)+R(24,70,8,4,C.gold)+R(68,70,8,4,C.gold),
    prop:L('M84 98 L84 54',C.lgray,2.5)+R(80,54,8,4,C.gold)}),
  panettone:()=>P('M18 54 Q18 20 50 18 Q82 20 82 54Z','#c98a3e')+P('M24 50 Q26 26 50 24 Q74 26 76 50',C.cream,'opacity=".35"')+L('M40 22 L60 30 M60 22 L40 30',C.dred,2,'opacity=".6"')+P('M16 52 L84 52 L80 94 L20 94Z',C.cream,`stroke="${C.dgold}" stroke-width="1"`)+[24,32,40,48,56,64,72].map(x=>R(x,52,4,42,C.dred,'opacity=".85"')).join('')+R(16,70,68,7,C.gold)+O(34,40,2,C.dred)+O(52,34,2,C.dred)+O(64,42,2,C.dred)+O(44,46,2,'#5b3a1e'),
  stella:()=>P('M50 40 Q72 60 96 98 L84 98 Q64 66 46 46Z',C.gold,'opacity=".35"')+P('M50 40 Q66 62 80 98 L74 98 Q58 66 46 46Z',C.yellow,'opacity=".5"')+star(40,34,26,10,5,C.gold)+star(40,34,14,6,5,C.yellow)+star(76,20,4,1.6,4,C.cream)+star(16,72,3.5,1.4,4,C.cream)+star(84,56,3,1.2,4,C.cream),
  albero:()=>R(44,84,12,12,C.brown)+P('M50 44 L82 88 L18 88Z',C.green)+P('M50 28 L76 66 L24 66Z',C.green)+P('M50 14 L70 46 L30 46Z',C.green)+L('M30 46 Q50 56 70 44 M26 66 Q50 78 76 64',C.gold,1.6)+[[40,58,C.red],[62,54,C.gold],[34,80,C.gold],[56,76,C.red],[70,82,C.lblue],[48,38,C.lblue]].map(([x,y,c])=>O(x,y,3.5,c)).join('')+star(50,12,9,4,5,C.gold),
  zenzero:()=>{const f='#b9763e';return P('M50 10 A14 14 0 1 1 49.9 10Z',f)+P('M38 38 Q50 34 62 38 L84 46 Q90 52 84 58 L64 54 L66 70 L80 90 Q78 98 70 96 L50 76 L30 96 Q22 98 20 90 L34 70 L36 54 L16 58 Q10 52 16 46Z',f)+L('M78 50 Q80 52 78 54 M22 50 Q20 52 22 54 M26 90 Q28 92 30 90 M70 90 Q72 92 74 90',C.white,1.8)+O(45,22,1.8,C.ink)+O(55,22,1.8,C.ink)+L('M44 29 Q50 33 56 29',C.white,1.8)+O(50,48,2.5,C.red)+O(50,58,2.5,C.green)+O(50,68,2.5,C.red)},
};
// mazzo classico: 40 carte, come il Mercante in Fiera tradizionale
const CLASSIC=[['mercante','Il Mercante'],['banditore','Il Banditore'],['indovina',"L'Indovina"],['saltimbanco','Il Saltimbanco'],['mangiafuoco','Il Mangiafuoco'],['arrotino',"L'Arrotino"],['spazzacamino','Lo Spazzacamino'],
  ['suonatore','Il Suonatore'],['sarta','La Sarta'],['pagliaccio','Il Pagliaccio'],['cacciatore','Il Cacciatore'],['cappellaio','Il Cappellaio'],['lattante','Il Lattante'],
  ['gatto','Il Gatto'],['gallina','La Gallina'],['gallo','Il Gallo'],['asino',"L'Asino"],['oca',"L'Oca"],['scimmia','La Scimmia'],['cervo','Il Cervo'],['volpe','La Volpe'],['elefante',"L'Elefante"],
  ['pavone','Il Pavone'],['riccio','Il Riccio'],['orso',"L'Orso"],['civetta','La Civetta'],['leone','Il Leone'],['lepre','La Lepre'],
  ['forziere','Il Forziere'],['grammofono','Il Grammofono'],['ventaglio','Il Ventaglio'],['dirigibile','Il Dirigibile'],['fontana','La Fontana'],['nave','La Nave'],['botte','La Botte'],['lanterna','La Lanterna'],
  ['castello','Il Castello'],['campana','La Campana'],['violino','Il Violino'],['cesto','Il Cesto di frutta'],['castellana','La Castellana'],['bersagliere','Il Bersagliere'],['cuoco','Il Cuoco'],['barbiere','Il Barbiere'],['marinaio','Il Marinaio'],['moschettiere','Il Moschettiere'],['pittore','Il Pittore'],['prestigiatore','Il Prestigiatore'],['lavandaia','La Lavandaia'],['ballerina','La Ballerina'],['pescatore','Il Pescatore'],['fabbro','Il Fabbro'],['piramide','La Piramide'],['velocipede','Il Velocipede'],['bussola','La Bussola'],['clessidra','La Clessidra'],['locomotiva','La Locomotiva'],['carrozza','La Carrozza'],['gondola','La Gondola'],['corona','La Corona']];
// mazzo di Natale: dodici carte delle feste al posto delle figure disegnate e di cinque carte della fiera
const XMAS={1:['babbo','Babbo Natale'],2:['befana','La Befana'],3:['pupazzo','Il Pupazzo'],4:['schiaccianoci','Lo Schiaccianoci'],5:['presepe','Il Presepe'],6:['stella','La Stella cometa'],
  18:['albero',"L'Albero"],21:['ghirlanda','La Ghirlanda'],26:['calza','La Calza'],29:['regalo','Il Regalo'],30:['ceppo','Il Ceppo di Natale'],31:['tavola','Il Panettone']};
// varianti natalizie di alcune illustrazioni
const ALT={orso:'orso2',civetta:'civetta2',volpe:'volpe2'};
// mazzo di Natale: tutte le carte classiche (con le varianti natalizie) più le 12 delle feste
const XL=Object.values(XMAS);
function deck(type){const d=CLASSIC.map(c=>({k:c[0],n:c[1],x:0,f:type==='natale'&&ALT[c[0]]||c[0]}));return type==='natale'?d.concat(XL.map(x=>({k:x[0],n:x[1],x:1}))):d}
const sizeOf=t=>deck(t).length;
const cache={};
const IMG=['piramide','velocipede','bussola','clessidra','locomotiva','carrozza','gondola','corona','castellana','bersagliere','cuoco','barbiere','marinaio','moschettiere','pittore','prestigiatore','lavandaia','ballerina','pescatore','fabbro','saltimbanco','arrotino','mangiafuoco','indovina','banditore','spazzacamino','mercante','tv','telefono','sarta','pagliaccio','cacciatore','cappellaio','gatto','gallina','nave','botte','lanterna','babbo','befana','pupazzo','schiaccianoci','presepe','stella','albero','ghirlanda','calza','regalo','ceppo','tavola','suonatore','pavone','orso','civetta','dirigibile','fontana','oca','lattante','asino','gallo','scimmia','cervo','volpe','elefante','riccio','leone','lepre','forziere','grammofono','ventaglio','castello','campana','violino','cesto'];
const holly=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})">${P('M0 0 Q3 -3 7 -2 Q6 0 8 2 Q5 2 4 5 Q2 2 0 0Z','#3d6b2c',`stroke="#22401a" stroke-width=".3"`)}${P('M0 0 Q-1 4 1 8 Q-1 7 -3 9 Q-3 6 -6 5 Q-2 3 0 0Z','#4a7a34',`stroke="#22401a" stroke-width=".3"`)}${O(1.2,1.4,1.5,'#b3261e')}${O(3,.2,1.4,'#c8302a')}${O(.2,3,1.3,'#a01f18')}</g>`;
const curl=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})">${L('M0 9 Q0 0 9 0 M2 9 Q2 2 9 2',C.dgold,.6)}${L('M9 0 Q13 0 13 3 Q13 5 11 5',C.dgold,.6)}${L('M0 9 Q0 13 3 13 Q5 13 5 11',C.dgold,.6)}</g>`;
// faccia della carta: pergamena, cornice dorata, numero, illustrazione, cartiglio col nome in corsivo
function face(id,type){
  const key=type+id;if(cache[key])return cache[key];
  const c=deck(type)[id],nat=type==='natale';
  if(IMG.includes(c.k))return cache[key]=`<img src="img/${c.f||c.k}.webp" alt="${c.n}" draggable="false">`;
  const name=c.n,long=name.length>13;
  let s=`<svg viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${name}">`;
  s+=R(0,0,100,150,'#f3e1b6','rx="6"')+R(3,3,94,144,'none','rx="5" stroke="#c99a55" stroke-opacity=".28" stroke-width="8"')+R(1,1,98,148,'none','rx="6" stroke="#b5823e" stroke-opacity=".35" stroke-width="2"')+R(3.5,3.5,93,143,'none','rx="3" stroke="#c48f2e" stroke-width="1.1"')+R(5.6,5.6,88.8,138.8,'none','rx="2" stroke="#c48f2e" stroke-width=".4"');
  s+=nat?holly(9,9,0)+holly(91,9,90)+holly(91,141,180)+holly(9,141,270):curl(6.5,6.5,0)+curl(93.5,6.5,90)+curl(93.5,143.5,180)+curl(6.5,143.5,270);
  s+=`<text x="${nat?19:16}" y="${nat?21:18}" font-family="'IM Fell English',Georgia,serif" font-size="8.5" fill="#8e1c12" text-anchor="middle">${id+1}</text>`;
  if(c.x)s+=star(84,18,3.6,1.5,5,C.gold);
  s+=`<g class="art" transform="translate(7 15) scale(.86)">${ART[c.k]()}</g>`;
  s+=P('M14 124 Q14 112 25 113 L75 113 Q86 112 86 124 Q86 136 75 135 L25 135 Q14 136 14 124Z','#f8ebc9','stroke="#c48f2e" stroke-width="1"')+L('M14 124 Q8 124 8 119 Q8 116 11 116 M86 124 Q92 124 92 129 Q92 132 89 132',C.dgold,.8)+L('M44 113 Q50 108 56 113',C.dgold,.7)+O(50,109.6,1.1,'#5f8a3a');
  s+=`<text x="50" y="128.5" font-family="'Petit Formal Script','Great Vibes',cursive" font-size="${long?9.2:10}" font-weight="700" fill="#a41b05" stroke="#a41b05" stroke-width=".2" text-anchor="middle"${name.length>11?' textLength="'+Math.min(68,name.length*5.2)+'" lengthAdjust="spacingAndGlyphs"':''}>${name}</text></svg>`;
  return cache[key]=s;
}
function back(){return '<img src="img/retro.webp" alt="" draggable="false">'}
window.CARTE={deck,face,back,holly,sizeOf,get size(){return sizeOf('classico')},img:IMG};
})();
