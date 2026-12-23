// Short original synthesized cues. No samples or remote audio.
(function(g){
let ctx,enabled=true;
function unlock(){
 if(!enabled)return;
 try{ctx ||= new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume().catch(()=>{})}catch{}
}
function play(kind){
 if(!ctx||!enabled)return;
 let notes=({start:[392,523,659],jump:[392,587],bell0:[659,988],bell1:[784,1175],bell2:[988,1319,1568],win:[523,659,784,1047,1319],fall:[330,247,196],restart:[440,660],locked:[165,156]})[kind];
 if(!notes)return;
 notes.forEach((f,i)=>{
 let t=ctx.currentTime+i*(kind==='jump'?.045:.105),o=ctx.createOscillator(),a=ctx.createGain();
 o.frequency.value=f;o.type=kind==='jump'?'triangle':'sine';
 a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(.075,t+.012);a.gain.exponentialRampToValueAtTime(.0001,t+(kind==='jump'?.14:.79));
 o.connect(a);a.connect(ctx.destination);o.start(t);o.stop(t+.81)
 })
}
g.Chime={unlock,play,get enabled(){return enabled},toggle(){enabled=!enabled;if(enabled){unlock();play('bell0')}}}
})(globalThis);
