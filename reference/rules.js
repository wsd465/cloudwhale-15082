(function(g){
'use strict';
const {route,bells,gate,width,top}=g.Chart;
const hz=60, keys={left:1,right:2,jump:4,restart:8};
function create(){
 return {tick:0,x:184,y:route[0].y,vx:0,vy:0,ground:0,dir:1,coyote:6,buffer:0,
         mask:0,checkpoint:0,falls:0,jumps:0,won:false,settlements:0,prev:0,events:[]};
}
function count(s){return (s.mask&1)+((s.mask>>1)&1)+((s.mask>>2)&1)}
function ring(n,t){const p=route[bells[n]];return {x:p.x,y:top(p,t)-48+4*Math.sin(t/16+n)}}
function tick(s,input=0){
 const edge=input&~s.prev;
 s.events=[];
 if(edge&keys.restart){Object.assign(s,create(),{prev:input,events:['restart']});return s}
 s.prev=input;
 if(s.won)return s;
 s.tick++;
 if(s.ground>=0){s.y=top(route[s.ground],s.tick);s.coyote=6}
 else s.coyote=Math.max(0,s.coyote-1);
 s.buffer=edge&4?7:Math.max(0,s.buffer-1);
 if(s.buffer&&s.coyote){
  s.vy=-748;s.ground=-1;s.coyote=s.buffer=0;s.jumps++;s.events.push('jump');
 }
 const dx=((input&2)?1:0)-((input&1)?1:0);
 if(dx)s.dir=dx;
 const accel=s.ground>=0?52:34;
 s.vx+=Math.max(-accel,Math.min(accel,dx*340-s.vx));
 s.x=Math.max(18,Math.min(width-12,s.x+s.vx/hz));
 const over=p=>Math.abs(p.x-s.x)<=p.w/2+7;
 if(s.ground>=0&&!over(route[s.ground]))s.ground=-1;
 if(s.ground<0){
  const from=s.y;
  s.vy+=1630/hz;s.y+=s.vy/hz;
  for(const p of route){
   const y=top(p,s.tick);
   if(over(p)&&s.vy>=0&&from<=top(p,s.tick-1)+0.01&&s.y>=y){
     s.y=y;s.vy=0;s.ground=p.i;s.events.push('land');break;
   }
  }
 }
 if(s.y>785){
  const p=route[s.checkpoint];s.x=p.x+(p.i===0?36:0);s.y=p.y;s.vx=s.vy=0;s.ground=p.i;
  s.coyote=6;s.buffer=0;s.falls++;s.events.push('fall');
 }
 for(let n=0;n<3;n++){
  const b=ring(n,s.tick);
  if(!(s.mask&(1<<n))&&Math.abs(s.x-b.x)<32&&Math.abs(s.y-30-b.y)<39){
   s.mask|=1<<n;s.events.push('bell'+n);
  }
 }
 if([2,5,9].includes(s.ground)&&s.ground>s.checkpoint){
  s.checkpoint=s.ground;s.events.push('anchor');
 }
 if(s.ground===11&&Math.abs(s.x-gate)<48){
  if(s.mask===7){s.won=true;s.settlements++;s.events.push('win')}
  else if((s.tick%60)===1)s.events.push('locked');
 }
 return s;
}
g.Flight={create,tick,keys,hz,count,ring};
})(globalThis);
