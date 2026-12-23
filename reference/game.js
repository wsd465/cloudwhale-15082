(function(){
'use strict';
const {at,line,path,box,oval,text,star,ink,paper,red,gold,grad}=Paint;
const {sin,cos,PI}=Math;
const touch=navigator.maxTouchPoints>0||matchMedia('(pointer:coarse)').matches;
let live=null;
function button(x,y,label,w=238,hot=false){
 box(x-w/2,y-31,w,71,36,ink);
 box(x-w/2,y-36,w,68,34,hot?'#ffe08b':'#ffc656',ink,3);
 box(x-w/2+6,y-30,w-12,56,29,null,'#fff3ba',2);
 text(label,x-13,y-2,26,ink);
 at(x+w/2-39,y-2,1,()=>path('M-7 -9L6 0L-7 9Z',ink))
}
function icon(x,y,kind){
 oval(x,y,24,24,'#103f53e6',paper,1.5);
 at(x,y,1,()=>{
 if(kind==='pause'){box(-9,-10,6,20,2,paper);box(3,-10,6,20,2,paper)}
 else if(kind==='play')path('M-6 -11L10 0L-6 11Z',paper);
 else{path('M-13 -4H-8L-1 -11V11L-8 4H-13Z',paper);
 if(Chime.enabled)path('M4 -6 Q10 0 4 6 M9 -10Q19 0 9 10',null,paper,2.4);
 else path('M4 -5L13 5M13 -5L4 5',null,paper,2.6)}
 })
}
function hint(){
 box(361,631,558,55,28,'#133e51ed',paper,1.5);
 text(touch?'按住左右方向移动　 ·　 轻触右侧起跳':'← →  移动　　 空格  跳跃　　 P  暂停　　 R  重开',640,659,19,paper)
}
function title(t,hot){
 Paint.sky(t,610);
 const y=351+12*sin(t*1.32);
 at(943,y,1,()=>{
  Paint.whale(0,0,1.96,t);
  Paint.hero(18,0,1.85,t,1,false,0);
  Paint.bell(177,-101+9*sin(t*1.6),1.32,t)
 },-.075);
 for(let j=0;j<8;j++)star(612+53*j,240+114*sin(j*8.1+t*.28),.48+.32*sin(t*3+j),paper);
 Paint.mist(t,0);
 at(339,275,1,()=>{
   line(-217,-126,-151,-126,ink,1.8);line(151,-126,217,-126,ink,1.8);
   star(-232,-126,.9,ink);star(232,-126,.9,ink);
   text('C L O U D W H A L E',0,-125,23,ink,'center',800,'Georgia,serif');
   const c=Paint.ctx();c.save();c.font='900 114px "Microsoft YaHei",sans-serif';c.textAlign='center';c.textBaseline='middle';
   const name='云鲸航程';
   for(let j=0;j<4;j++){
    at((j-1.5)*121,-26+[3,-6,-2,5][j],1,()=>{
      c.lineWidth=13;c.strokeStyle=ink;c.strokeText(name[j],0,7);c.strokeText(name[j],0,0);
      c.fillStyle=paper;c.fillText(name[j],0,0)
    },[-.09,.025,-.035,.09][j])
   }c.restore();
   path('M-230 45Q-111 60 0 48T232 43Q160 45 5 61T-230 45',ink);star(5,56,1.4,gold);
   box(-199,77,398,46,23,'#fff6daf2',ink,1.7);
   text('踏鲸逐风，集齐三铃开启云门',0,100,22,ink);
   button(0,197,'开始航程',254,hot)
 });hint();icon(1220,53,'sound')
}
function hud(s,t,paused,note){
 box(28,26,207,61,31,'#123c50ec',paper,2);
 for(let n=0;n<3;n++){
   if(s.mask&(1<<n))Paint.bell(62+n*43,57,.69,t,false);
   else at(62+n*43,57,.72,()=>{path('M-17 11Q-12 7 -12 -4A12 12 0 0 1 12 -4Q12 7 17 11Z',null,'#94b5bc',2.7);oval(0,16,3,3,'#94b5bc');line(0,-19,0,-16,'#94b5bc',3)})
 }
 text(Flight.count(s)+'/3',198,57,20,paper);
 box(484,32,312,45,24,'#123c50df',paper,1.4);line(511,54,768,54,'#6596a1',3);
 const pos=511+257*Math.max(0,Math.min(1,(s.x-184)/(Chart.gate-184)));
 line(511,54,pos,54,gold,3);
 for(let p of [2,5,8,11]){let u=511+257*(Chart.route[p].x-184)/(Chart.gate-184);star(u,54,.73,u<=pos+3?gold:paper)}
 oval(pos,54,6,6,red,paper,2);
 icon(1157,53,paused?'play':'pause');icon(1220,53,'sound');
 if(s.x<340&&s.tick<440&&!touch&&!note){box(37,560,355,46,23,'#133f52df');text('← →  移动　　空格跳上云鲸背',214,583,19,paper)}
 if(note){let w=note.length*22+52;box(640-w/2,99,w,48,24,ink);text(note,640,123,20,paper)}
 if(touch&&!paused){
  for(let [x,d] of [[84,-1],[215,1],[1183,0]])at(x,622,1,()=>{
   oval(0,0,53,53,'#17415bb5',paper,2);
   if(d)at(0,0,d,()=>path('M-9 -17L10 0L-9 17',null,paper,6));else text('跳',0,0,32,paper)
  })
 }
 if(paused){
  box(0,0,1280,720,0,'#0d354977');box(408,209,464,298,36,ink,paper,3);text('航程暂停',640,274,42,paper);
  text('R  重新启航　 ·　 M  音效',640,346,21,paper);button(640,430,'继续航程')
 }
}
function finish(s,t){
 Harbor.view(s,2430,t);box(0,0,1280,720,0,'#092d4099');
 for(let i=0;i<66;i++)star((i*821+31*t)%1280,(i*167+46*t)%720,.38+i%5*.16,i%2?gold:paper);
 box(360,114,560,492,38,ink,paper,4);box(370,124,540,472,32,null,'#7399a0',1.5);
 for(let n=0;n<3;n++)Paint.bell(640+(n-1)*82,195+(n!==1?12:0),1.02,t+n,false);
 text('三铃齐鸣',640,286,59,paper);text('云门已开，领航员顺利抵港！',640,352,22,paper);
 line(443,392,837,392,'#789899',1.5);text('航时  '+(s.tick/60).toFixed(1)+' 秒    ·    跳跃  '+s.jumps+' 次    ·    落空  '+s.falls+' 次',640,437,21,paper);
 button(640,527,'再航一次');icon(1220,53,'sound')
}
class Illustration extends Phaser.GameObjects.GameObject{
 constructor(scene,draw){super(scene,'Illustration');this.draw=draw;scene.add.existing(this)}
 renderCanvas(renderer){const c=renderer.currentContext;c.save();Paint.use(c);this.draw();c.restore()}
}
class Base extends Phaser.Scene{
 init(){
  live=this;this.t=0;this.held=new Set();this.fingers=new Map();this.press=false;
  const kb=this.input.keyboard;
  kb.addCapture('LEFT,RIGHT,UP,SPACE,ENTER');
  const down=e=>{
   if(e.repeat)return;
   Chime.unlock();this.held.add(e.code);
   if(e.code==='KeyM')Chime.toggle();else this.key(e.code)
  },up=e=>this.held.delete(e.code);
  window.addEventListener('keydown',down);window.addEventListener('keyup',up);
  this.input.on('pointerdown',p=>{Chime.unlock();if(Math.hypot(p.x-1220,p.y-53)<31)Chime.toggle();else this.tap(p)});
  this.input.on('pointerup',p=>this.fingers.delete(p.id));this.input.on('pointerupoutside',p=>this.fingers.delete(p.id));
  const blur=()=>{this.held.clear();this.fingers.clear();this.press=false;if(this.scene.key==='Play')this.paused=true};
  this.game.events.on('blur',blur);
  this.events.once('shutdown',()=>{window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);this.game.events.off('blur',blur)})
 }
 start(){Chime.play('start');this.scene.start('Play')}
}
class Port extends Base{
 constructor(){super('Port')}
 create(){new Illustration(this,()=>{let p=this.input.activePointer;title(this.t,Math.abs(p.x-339)<130&&Math.abs(p.y-472)<39)})}
 key(k){if(['Space','Enter','KeyW','ArrowUp'].includes(k))this.start()}
 tap(p){if(Math.abs(p.x-339)<138&&Math.abs(p.y-472)<51)this.start()}
 update(_,delta){this.t+=delta/1000}
}
class Play extends Base{
 constructor(){super('Play')}
 create(){
  this.s=Flight.create();this.cam=0;this.acc=0;this.paused=false;this.fx=[];this.until=0;
  new Illustration(this,()=>{
   let s=this.s;Harbor.view(s,this.cam,this.t);
   for(let {x,y,birth,color} of this.fx){
    let a=(s.tick-birth)/34;
    for(let i=0;i<12;i++)star(x-this.cam+sin(i*2.4)*a*103,y+cos(i*2.4)*a*89+a*a*30,1.1*(1-a),color)
   }
   const miss=Chart.bells.findIndex((v,n)=>!(s.mask&(1<<n))&&s.x>Chart.route[v].x+165);
   hud(s,this.t,this.paused,s.tick<this.until?this.note:miss>=0?'←  回头找第 '+(miss+1)+' 枚风铃':'')
  })
 }
 key(k){
  if(k==='KeyP'||k==='Escape'){this.paused=!this.paused;this.press=false;this.fingers.clear()}
  if(k==='KeyR'){this.scene.restart();Chime.play('restart')}
  if(!this.paused&&['Space','KeyW','ArrowUp'].includes(k))this.press=true
 }
 tap(p){
  if(this.paused){if(Math.abs(p.x-640)<134&&Math.abs(p.y-430)<48||Math.hypot(p.x-1157,p.y-53)<34)this.key('KeyP');return}
  if(Math.hypot(p.x-1157,p.y-53)<34){this.key('KeyP');return}
  if(touch&&p.y>526){if(p.x<300)this.fingers.set(p.id,p.x<149?1:2);else if(p.x>1060)this.press=true}
 }
 frame(mask){
  const s=Flight.tick(this.s,mask);
  for(let event of s.events){
   Chime.play(event);
   if(event.startsWith('bell')||event==='land'){
    const pick=event!=='land';this.fx.push({x:s.x,y:s.y-(pick?44:4),birth:s.tick,color:pick?gold:paper});
    if(pick){this.note=s.mask===7?'三铃齐鸣，向右穿过云门！':'收集风铃  '+Flight.count(s)+' / 3';this.until=s.tick+85}
   }
   if(event==='fall'){this.note='已返回停靠岛，风铃保留';this.until=s.tick+94;this.fx=[]}
   if(event==='locked'){this.note='云门未开，还差 '+(3-Flight.count(s))+' 枚风铃';this.until=s.tick+60}
  }
  this.fx=this.fx.filter(e=>s.tick-e.birth<34);
  const target=Phaser.Math.Clamp(s.x-398,0,2430);
  this.cam=s.events.includes('fall')?target:this.cam+(target-this.cam)*.126;
  this.t=s.tick/60;
  if(s.won)this.scene.start('Arrival',s)
 }
 update(_,delta){
  if(this.paused)return;
  this.acc+=Math.min(delta,100)*.06;
  while(this.acc>=1&&!this.s.won){
   const h=this.held;let bits=(h.has('ArrowLeft')||h.has('KeyA')?1:0)|(h.has('ArrowRight')||h.has('KeyD')?2:0)|(this.press?4:0);
   for(let value of this.fingers.values())bits|=value;
   this.press=false;this.frame(bits);this.acc--
  }
 }
}
class Arrival extends Base{
 constructor(){super('Arrival')}
 create(data){this.s=data;new Illustration(this,()=>finish(this.s,this.t))}
 key(k){if(['KeyR','Enter','Space'].includes(k))this.start()}
 tap(p){if(Math.abs(p.x-640)<138&&Math.abs(p.y-527)<51)this.start()}
 update(_,d){this.t+=d/1000}
}
new Phaser.Game({type:Phaser.CANVAS,width:1280,height:720,parent:'game',backgroundColor:'#81c9d4',banner:false,
 scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},input:{activePointers:3},audio:{noAudio:true},scene:[Port,Play,Arrival]});
// Read-only diagnostic snapshot for QA. No position setters or shortcuts.
window.flightStatus=()=>live&&({scene:live.scene.key,paused:!!live.paused,state:live.s?JSON.parse(JSON.stringify(live.s)):null});
})();
