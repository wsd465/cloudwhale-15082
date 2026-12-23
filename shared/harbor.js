(function(g){
const {at,oval,line,box,text,path,star,grad,ink,paper,red,gold,rand}=Paint;
const {sin,cos,PI}=Math;
function flag(x,y,t,active){
 at(x,y,1,()=>{
  line(0,0,0,-89,ink,4);oval(0,-90,5,5,gold,ink,1.5);
  at(0,-84,1,()=>{path('M0 0Q14 -3 28 1T59 0L46 11L57 23Q40 27 26 23T0 23Z',active?'#e45235':'#5a8a89',ink,1.6);star(18,11,1,paper)},sin(t*3)*.05);
  box(-9,-8,18,8,2,'#9f6747',ink,2)
 })
}
function hut(x,y,t){
 at(x,y,1,()=>{
 box(-41,-113,76,114,4,'#f5d296',ink,3);box(-40,-103,25,101,1,'#dc9667');
 box(-20,-55,31,55,14,'#2b5860',ink,3);oval(3,-24,2,2,gold);
 box(-46,-69,87,8,3,'#874534',ink,2);
 for(let u=-32;u<34;u+=24)box(u,-99,16,26,7,'#4692a2',ink,2);
 box(-33,-153,16,40,2,'#7b4f44',ink,2);
 path('M-58 -108L-17 -169Q-5 -190 10 -169L54 -108Z','#d75b40',ink,3);
 path('M-56 -110L-16 -169Q-9 -181 0 -177L-20 -110Z','#923d36');
 path('M-57 -108H54',null,ink,6);line(-5,-181,-5,-214,ink,3);
 path('M-4 -213L35 -204L-4 -196Z',red,ink,1.6);
 oval(-4,-135,12,12,'#ffe491',ink,3);line(-4,-146,-4,-124,ink,2);line(-15,-135,7,-135,ink,2);
 for(let i=0;i<4;i++){let v=(t*.27+i*.25)%1;oval(-26-v*65,-160-v*78,5+v*12,6+v*7,'rgba(255,250,221,'+(1-v)*.8+')')}
 })
}
function island(p,x,t,active){
 const w=p.w,h=w/2;
 at(x,p.y,1,()=>{
 let r=rand(531+p.i);
 for(let j=0;j<19;j++){let u=(r()-.5)*(w-21);oval(u,-3,10+r()*14,7+r()*17,'#317a68')}
 if(p.i===0){hut(-87,0,t);flag(126,0,t,true)}
 else if(p.i!==11)flag(-h+26,0,t,active);
 at(0,0,w/224,()=>{
 path('M-110 0 L-97 46L-77 59L-62 104L-49 96L-15 159L-4 128L12 135L41 83L54 101L73 50L91 42L109 0Z','#315367',ink,2.5);
 path('M-109 8L-54 29L-63 75L-16 157L-49 95L-63 103L-78 59L-98 45Z','#4b7576');
 path('M-80 27L-42 26L-31 61L-49 85L-50 57Z M-21 35L19 15L11 77L-14 126L-9 65Z M40 29L93 22L71 48L54 95Z','#233f55');
 path('M-108 7L-88 44L-78 34L-61 45L-39 36L-15 43L11 32L34 40L47 30L70 38L97 26L108 5Z','#b57a53',ink,2);
 path('M-111 4L-100 21L-86 19L-79 28L-55 18L-39 27L-18 19L-8 31L12 21L30 24L50 16L71 26L85 17L99 20L112 6Z','#60a45c','#235d58',2);
 },0,1);
 for(let j=0;j<9;j++){
 let u=(r()-.5)*(w-34),len=r()*85+23;line(u,14,u-5,len,'#255951',2.6);
 for(let v=19;v<len;v+=10)oval(u-2+r()*7-5,v,4,7,r()>.5?'#409064':'#62a863',null,1,r()-.5)
 }
 box(-h,-3,w,13,6,'#9fc851',ink,2.4);line(-h+4,0,h-4,0,'#fff1a0',4);
 for(let j=0;j<Math.floor(w/6);j++){
  let u=r()*(w-15)-h+8;if(Math.abs(u)<34)continue;
  let v=4+r()*13;line(u,-2,u+4,-v,'#519755',2.4);
  if(j%3===0)oval(u+4,-v,3.4,3.6,j%2?'#fff1c3':'#ff8c41')
 }
 })
}
function gate(x,y,t,open){
 at(x,y,1,()=>{
 const a=grad(0,-154,0,0,open?'#fffad6':'#254257',open?'#6ae0c6':'#427d89');
 path('M-63 0V-99A63 63 0 0 1 63 -99V0Z',a,ink,8);
 path('M-56 0V-99A56 56 0 0 1 56 -99V0',null,'#f9c260',7);
 if(open){
  for(let i=0;i<12;i++){let q=(t*.6+i/12)%1;star(42*sin(i*57),-12-104*q,.3+.6*sin(q*PI))}
 }else{
  for(let i=-2;i<=2;i++)line(i*20,-120,i*20,0,ink,4);
  box(-16,-81,32,28,4,gold,ink,2);oval(0,-69,5,6,ink)
 }
 for(let i of [-1,1]){
  box(i*65-11,-102,22,102,3,'#e8b573',ink,3);box(i*65-16,-112,32,16,4,paper,ink,3);box(i*65-16,-16,32,16,3,paper,ink,3)
 }
 oval(0,-163,20,20,ink,gold,3);star(0,-163,1.45,open?gold:paper)
 })
}
function view(s,cam,t){
 const {route,top}=Chart;
 Paint.sky(t,cam);
 for(let p of route){
  let x=p.x-cam;if(x<-270||x>1560)continue;
  if(p.a)Paint.whale(x,top(p,s.tick),p.w/198,t+p.i);
  else island(p,x,t,p.i<=s.checkpoint);
 }
 gate(Chart.gate-cam,route[11].y,t,s.mask===7);
 for(let n=0;n<3;n++)if(!(s.mask&(1<<n))){
   let b=Flight.ring(n,s.tick);if(b.x-cam>-50&&b.x-cam<1330)Paint.bell(b.x-cam,b.y,1,t)
 }
 if(s.ground>=0)oval(s.x-cam,s.y+1,21,5,'#143e5448');
 Paint.hero(s.x-cam,s.y,.92,t,s.dir,Math.abs(s.vx)>10,s.ground<0);
 Paint.mist(t,cam)
}
g.Harbor={island,gate,view};
})(globalThis);
