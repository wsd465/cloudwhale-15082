// Starter: walk and jump on the launch island. The other surfaces are visible only.
// Replace the boundaries and flat-floor test in step() to extend the prototype.
class Workshop extends Phaser.Scene{
 create(){
  this.player={x:184,y:492,vy:0,dir:1,dx:0};this.tick=0;this.debt=0;
  this.keys=this.input.keyboard.createCursorKeys();
  this.input.keyboard.on('keydown-SPACE',e=>{if(!e.repeat)this.jump=true;Chime.unlock()});
  const art=new Phaser.GameObjects.GameObject(this,'StarterArt');
  art.renderCanvas=renderer=>{
   const c=renderer.currentContext;c.save();Paint.use(c);
   const t=this.tick/60,p=this.player;
   Paint.sky(t,0);Harbor.island(Chart.route[0],148,t,true);
   Paint.whale(538,Chart.top(Chart.route[1],this.tick),208/198,t+1);
   Harbor.island(Chart.route[2],852,t,false);Paint.bell(852,341,1,t);
   Paint.hero(p.x,p.y,.92,t,p.dir,p.dx!==0,p.y<492);Paint.mist(t,0);
   Paint.box(36,35,534,123,24,Paint.ink);Paint.text('起始工程   /   出发岛',66,76,29,Paint.paper,'left');
   Paint.text('← →  移动　 空格跳跃　 云鲸与风铃仅作展示',66,122,20,Paint.paper,'left');c.restore()
  };this.add.existing(art)
 }
 step(){
  this.tick++;
  const p=this.player;
  p.dx=Number(this.keys.right.isDown)-Number(this.keys.left.isDown);
  if(p.dx)p.dir=p.dx;
  p.x=Phaser.Math.Clamp(p.x+p.dx*340/60,18,330);
  if(this.jump&&p.y===492){p.vy=-748;Chime.play('jump')}
  this.jump=false;p.vy+=1630/60;p.y+=p.vy/60;
  if(p.y>=492){p.y=492;p.vy=0}
 }
 update(_,dt){this.debt+=Math.min(dt,100)*.06;while(this.debt>=1){this.step();this.debt--}}
}
new Phaser.Game({type:Phaser.CANVAS,parent:'game',width:1280,height:720,banner:false,audio:{noAudio:true},
 scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:[Workshop]});
