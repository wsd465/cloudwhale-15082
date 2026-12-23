// Editable vector artwork. Coordinates are local to each illustration.
(function(g){
'use strict';
const {sin,cos,PI}=Math, tau=PI*2, ink='#153f52', gold='#ffbe42', paper='#fff4ce', red='#db5437';
let c;
const paths=new Map();
function fill(f,s,w=1,p){
 if(f){c.fillStyle=f;p?c.fill(p):c.fill()}
 if(s){c.strokeStyle=s;c.lineWidth=w;p?c.stroke(p):c.stroke()}
}
function path(d,f,s,w){
 let p=paths.get(d);if(!p){p=new Path2D(d);if(paths.size<600)paths.set(d,p)}fill(f,s,w,p)
}
function oval(x,y,a,b,f,s,w,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,tau);fill(f,s,w)}
function box(x,y,w,h,r,f,s,l){c.beginPath();c.roundRect(x,y,w,h,r);fill(f,s,l)}
function line(x,y,u,v,s,w){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);fill(null,s,w)}
function at(x,y,k,fn,rot=0,ky=k){c.save();c.translate(x,y);c.rotate(rot);c.scale(k,ky);fn();c.restore()}
function grad(x,y,u,v,...colors){let a=c.createLinearGradient(x,y,u,v);colors.forEach((f,i)=>a.addColorStop(i/(colors.length-1),f));return a}
function text(t,x,y,size,f,align='center',weight=700,font='"Microsoft YaHei", "PingFang SC", sans-serif'){
 c.font=weight+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillStyle=f;c.fillText(t,x,y)
}
function star(x,y,k,f=paper){at(x,y,k,()=>path('M0 -10 Q1 -1 7 0 Q1 1 0 10 Q-1 1 -7 0 Q-1 -1 0 -10Z',f))}
function rand(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
function cloud(x,y,k,base,light){
 at(x,y,k,()=>{
  path('M-168 23Q-150 12 -114 11Q-94 -17 -68 -13Q-34 -77 18 -34Q66 -52 85 -8Q126 -14 143 11L196 20Q127 25 67 22Q0 33 -168 23',base);
  path('M-142 18Q-118 15 -110 10Q-92 -15 -64 -8Q-31 -65 18 -28Q59 -45 82 -5Q114 -12 135 9Q102 -2 70 10Q51 -13 25 -7Q-5 -30 -43 -1Q-72 -5 -79 10Z',light);
  oval(145,29,72,2,base);oval(-110,33,34,1.6,base)
 })
}
function mill(x,y,k,t,f){
 at(x,y,k,()=>{
 path('M-14 0L-8 -59H8L15 0Z',f);path('M-14 -57L0 -78L14 -57Z',f);
 at(0,-50,1,()=>{for(let n=0;n<4;n++){c.rotate(PI/2);line(0,0,0,-45,f,2);path('M0 -16L10 -22L10 -46L0 -46Z',f)}},t*.24)
 })
}
function spire(x,y,k,f,seed){
 const r=rand(seed);
 at(x,y,k,()=>{
 for(let i=0;i<8;i++){let u=r()*136-68,h=r()*55;oval(u,-h,12+r()*24,16+r()*17,f);box(u-12,-h,25,65+h,9,f)}
 path('M-85 -4L-53 102L-44 80L-17 181L0 125L12 147L37 41L49 68L83 0Z',f);
 for(let i=0;i<5;i++){let a=r()*110-55;line(a,0,a-7,r()*126,f,1+r()*3)}
 })
}
const back=[];
function layer(i,draw){
 if(!back[i]){let a=document.createElement('canvas');a.width=1664;a.height=720;let old=c;c=a.getContext('2d');draw();c=old;back[i]=a}
 return back[i]
}
function sky(t,cam=0){
 c.drawImage(layer(0,()=>{
  box(0,0,1664,720,0,grad(0,0,0,720,'#54b3cf','#91d7e0','#ffe5b0','#fff1d0'));
  const halo=c.createRadialGradient(956,172,55,956,172,338);halo.addColorStop(0,'#fff5c6bc');halo.addColorStop(1,'#fff5c600');box(590,0,708,600,0,halo);
  oval(956,172,86,86,'#fff3c5');oval(956,172,97,97,null,'#fff4c392',1.6);oval(956,172,124,124,null,'#fff4c35a',1);
  for(let i=0;i<12;i++){let a=i*tau/12;line(956+cos(a)*106,172+sin(a)*106,956+cos(a)*114,172+sin(a)*114,'#fff5cc9a',1.7)}
  const r=rand(20);
  for(let i=0;i<12500;i++)box(r()*1380,r()*720,r()*2+0.3,1,0,'#ffffed14');
 }),0,0);
 let slow=cam*.075;
 c.drawImage(layer(1,()=>{
  const r=rand(982);
  for(let i=0;i<21;i++){let x=r()*1670,y=54+r()*348;cloud(x,y,.24+r()*.74,'#fff9e26e','#fffbe78f')}
  for(let i=0;i<15;i++)spire(r()*1690,370+r()*143,.6+r()*.93,'#79b6bb80',i+7);
  for(let i=0;i<16;i++)cloud(i*117,446+r()*79,.7+r()*1.6,'#bde0d8','#fff6d6')
 }),-slow,0);
 for(let i=0;i<5;i++){
  const x=405+i*509-cam*.265,y=342-86*sin(i*8.4);
  if(x<-140||x>1450)continue;
  spire(x,y,.7,'#64a6ad',7+i);mill(x-4,y-42,.81,t,'#4e909c');mill(x+39,y-12,.44,t*.8,'#589aa2');
  cloud(x-30+9*sin(t*.22),y+65,.64,'#d2e6d9','#fff4d0');
 }
 for(let i=0;i<11;i++){
  let x=((i*293-19*t-cam*.34)%2200+2200)%2200-410;
  cloud(x,593+46*sin(i*19),1.2+(i%4)*.27,'#98cdd0','#f9f4d9')
 }
 for(let i=0;i<9;i++){
  const x=(2140+i*181-t*22-cam*.15)%1890-180,y=96+90*(1+sin(i*5.3))+.5*i+9*sin(t+i);
  at(x,y,.55+.18*(i%3),()=>{let h=6*sin(3*t+i);c.beginPath();c.moveTo(-13,h-4);c.quadraticCurveTo(-5,-4,0,3);c.quadraticCurveTo(5,-4,13,h-4);fill(null,'#337587ae',2.1)})
 }
}
function mist(t,cam){
 for(let i=0;i<9;i++){
 let x=((i*313-26*t-cam*.6)%2400+2400)%2400-480;
 cloud(x,734+25*sin(i*4),1.65+i%3*.34,'#87c0c7','#cde6dc')
 }
}
function whale(x,y,k,t,flip=1){
 at(x,y,k*flip,()=>{
  // Far flipper, forked fluke and a level, broad back
  at(-32,50,1,()=>path('M-19 -8 Q-53 61 -100 71 Q-59 77 22 24Z','#286782',ink,2),.15*sin(t*2));
  at(-131,46,1,()=>{
   path('M7 11 Q-31 4 -40 -27 Q-78 -32 -79 -65 Q-46 -63 -35 -46 Q-30 -70 1 -80 Q5 -46 -24 -30 Q-12 0 14 -3Z','#256881',ink,2.2);
   path('M-78 -64 Q-50 -60 -38 -44 Q-61 -48 -78 -64 M-33 -42 Q-24 -66 -2 -77 Q-12 -57 -33 -42','#7fd6d4')
  },.15*sin(t*2.35));
  path('M-156 26 Q-125 40 -105 10 Q-99 0 -83 0 L67 0 Q108 -1 126 25 Q142 57 110 78 Q68 110 2 96 Q-66 86 -96 71 Q-137 64 -156 26Z',grad(0,0,0,92,'#419aaf','#206884','#123c62'),ink,2.5);
  path('M-139 47 Q-85 77 -40 58 Q29 30 70 55 Q100 73 129 44 Q124 82 59 97 Q-47 111 -139 47Z',grad(0,47,0,104,'#fff0c5','#ffd398','#e39f71'));
  path('M-24 62 Q41 109 99 82 M9 56 Q64 93 112 71 M42 56 Q90 81 121 61 M-62 69 Q-18 95 38 99',null,'#ce885d',1.65);
  path('M-104 10Q-98 0 -83 0H68Q103 0 115 15Q83 3 34 8Q-25 14 -104 10','#93ded6');
  path('M-103 7Q-96 -1 -83 -1H76Q94 0 105 6',null,'#fff0bb',3.5);
  path('M-124 39Q-86 44 -60 28T-9 27Q21 41 57 20',null,'#a3e2d7',1.6);
  for(let j=0;j<10;j++)oval(-110+j*16,42-14*sin(j*.75),1.5+(j%3)*.66,1.4+(j%3)*.62,'#8ed8cb');
  for(let [u,v,a] of [[-59,22,.75],[-16,34,.53],[25,22,.84],[-88,45,.42],[7,44,.36]])star(u,v,a,paper);
  at(-22,58,1,()=>{
   path('M21 -6Q-2 -18 -30 3Q-58 27 -84 36Q-35 53 12 20Q26 8 21 -6',grad(0,0,5,43,'#2d8499','#16486d'),ink,2);
   path('M5 -4Q-26 2 -45 24Q-27 19 5 -4 M-7 12Q-40 33 -67 35Q-29 37 -7 12','#70c1c2')
  },.22*sin(t*1.8));
  oval(85,35,8,8.4,'#ffde96');oval(85,35,6.4,6.5,ink);oval(87,32,2.2,2.1,'white');
  oval(72,45,8,3,'#f79879');path('M98 52 Q114 57 127 45',null,ink,2);
  // Brass harness
  path('M51 0 Q67 37 44 61',null,ink,8);path('M51 0 Q67 37 44 61',null,'#d9993b',5);oval(55,35,8.5,8.5,ink,gold,2.5);star(55,35,.56,gold);
  for(let j=0;j<3;j++){
    let a=(t*.38+j*.33)%1;oval(-145-60*a,46+22*sin(a*5+j),5*a,5*a,null,'#fff8dcaa',1.4)
  }
 },0,k)
}
function bell(x,y,k,t,glow=true){
 at(x,y,k,()=>{
  if(glow){const a=c.createRadialGradient(0,0,10,0,0,54);a.addColorStop(0,'#fff3a5ef');a.addColorStop(1,'#fff3a500');oval(0,0,54,54,a);oval(0,0,32,32,null,'#fff4ba',1.6);
    for(let i=0;i<3;i++)star(36*sin(t*1.3+i*2.1),36*cos(t*1.3+i*2.1),.5+.26*sin(t*3+i))}
  oval(0,-19,5,5,null,'#94572c',3);
  path('M-3 -18Q-21 -33 -17 -14L-3 -12L15 -13Q24 -31 3 -18Z',red,'#98402b',1.6);
  oval(0,13,5.5,6,'#ee922d','#86422b',2.5);
  path('M-18 10C-8 3 -17 -15 0 -16C17 -15 8 3 18 10L18 13H-18Z',grad(-15,0,14,0,'#df751d','#ffe681','#ffb423','#eb792b'),'#914223',2.4);
  line(-14,8,14,8,'#b85b1c',1.7);oval(-5,-6,3,5,'#fff9bd',null,1,.48)
 },.13*sin(t*3))
}
function hero(x,y,k,t,dir=1,moving=false,air=0){
 at(x,y,k*dir,()=>{
  const swing=moving?sin(t*18):0,dy=air?0:moving?-Math.abs(swing*3):sin(t*3)*1.3;
  at(0,dy,1,()=>{
  // Boots, long scarf, backpack and pilot's cap
  for(let i of [-1,1])at(i*6,-16,1,()=>{
    box(-4,-2,9,14,3,'#294961',ink,2);box(-5,8,14,7,3,'#663e2d',ink,2);line(-3,9,3,9,'#ecaa4b',2)
  },air?i*.69:i*swing*.72);
  at(-6,-34,1,()=>{path('M0 -4Q-17 -14 -28 -9T-54 -13L-48 -5L-55 -1Q-35 5 -26 1T0 6Z','#e45335','#903e30',1.6);path('M-30 -8L-28 1M-36 -8L-34 1',null,'#ffb449',2.5)},(moving||air?.12:-.45)+sin(t*6)*.11);
  box(-18,-33,15,21,4,'#a45b2d',ink,2);box(-20,-33,16,8,3,'#e8a44f',ink,2);
  path('M-8 -35Q-17 -20 -13 -14Q0 -9 14 -14L9 -34Z','#ffc451',ink,2.5);line(4,-28,5,-15,'#bd6e32',2);line(-11,-15,12,-15,'#f27e37',3);
  at(-7,-30,1,()=>{box(-5,-2,10,16,5,'#e09132',ink,2);oval(0,13,5.5,5,'#763f31',ink,1.7)},air?1.8:swing*-.72+.29);
  oval(0,-47,18,17,'#443339',ink,2);oval(5,-45,14,13,'#ffc08a',ink,1.7);
  oval(11,-45,2.2,3.6,'#322e37');oval(4,-41,3.8,2,'#ed8062');
  path('M-18 -46Q-26 -64 -7 -70Q14 -77 20 -56L-7 -49L-8 -39L-17 -39Z',paper,ink,2.5);
  path('M-12 -67Q7 -70 10 -54L16 -56Q12 -72 -8 -70Z','#ec7340');
  path('M-20 -54 Q6 -67 23 -57L24 -51 Q6 -56 -18 -47Z','#9e5934',ink,2);
  oval(11,-59,10,6.9,'#74cdd6',ink,2.6,-.05);line(9,-62,6,-57,'#fff8cf',2.2);
  oval(-13,-46,6.6,7,'#e7a342',ink,2);oval(-13,-46,3.4,4,'#ffedaf');
  box(-13,-37,28,8,4,red,'#91372a',1.6);line(-10,-35,8,-35,'#ff9258',2)
  })
 },0,k)
}
g.Paint={use:v=>{c=v;c.lineJoin=c.lineCap='round'},ctx:()=>c,ink,gold,paper,red,at,box,line,path,oval,grad,text,star,sky,mist,hero,whale,bell,rand};
})(globalThis);
