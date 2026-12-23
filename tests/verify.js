(function(){
'use strict';
const $=s=>document.getElementById(s);
const snapshot=s=>({tick:s.tick,x:+s.x.toFixed(2),footY:+s.y.toFixed(2),surface:s.ground,
  airborne:s.ground<0,vy:+s.vy.toFixed(2),bells:Flight.count(s),mask:s.mask,open:s.mask===7,
  won:s.won,settlements:s.settlements,falls:s.falls,checkpoint:s.checkpoint,jumps:s.jumps});
function replay(inputs){
 const s=Flight.create(),log=[],frames=[],errors=[];
 let step=0;
 for(const [mask,n] of inputs)for(let j=0;j<n;j++){
  Flight.tick(s,mask);step++;
  if(s.ground>=0&&Math.abs(s.y-Chart.top(Chart.route[s.ground],s.tick))>.001)errors.push({step,reason:'落脚高度与表面不符'});
  if(!!s.won&&(s.mask!==7||s.ground!==11))errors.push({step,reason:'未集齐三铃或不在终点却结算'});
  frames.push({...s});
  if(s.events.length||step%60===0)log.push({step,mask,events:s.events,...snapshot(s)});
 }
 return {frames,log,errors}
}
function run(){
 $('cases').replaceChildren();const cases=[];const pictures={};
 function check(id,title,score,inputs,expected,verify){
  const {frames,log,errors}=replay(inputs);
  const test=(ok,step,reason)=>{if(!ok)errors.push({step,reason})};
  let {actual,shot}=verify(frames,test);
  const result={id,title,score,passed:errors.length===0,expected,actual,errors,inputs,steps:frames.length,log,screenshot:id+'.png'};
  cases.push(result);
  const canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720;const c=canvas.getContext('2d');Paint.use(c);
  Harbor.view(shot,Math.max(0,Math.min(2430,shot.x-420)),shot.tick/60);
  Paint.box(28,26,445,56,28,Paint.ink);Paint.text(id+'   /   第 '+shot.tick+' 帧     风铃 '+Flight.count(shot)+'/3     '+(shot.won?'抵达云门':shot.ground<0?'腾空':'着地'),250,54,21,Paint.paper);
  pictures[id]=canvas.toDataURL();
  const card=document.createElement('article');
  card.innerHTML='<section><div><h2>'+id+'　'+title+'　<b class="'+(result.passed?'':'fail')+'">'+(result.passed?'通过':'失败')+' · '+(result.passed?score:0)+' 分</b></h2><p>预期　'+expected+'</p><p>实测　'+actual+'</p><p>'+(result.passed?'无失败步骤':'首次失败在第 '+errors[0].step+' 步，'+errors[0].reason)+'</p></div><figure><img alt="'+title+'回放截图"><a download="'+id+'.png">保存截图 ↓</a></figure></section><details><summary>查看输入、事件和断言结果</summary><pre></pre></details>';
  card.querySelector('img').src=card.querySelector('a').href=pictures[id];card.querySelector('pre').textContent=JSON.stringify(result,null,2);$('cases').append(card)
 }
 check('A','同一风铃只记一次',40,Inputs.a.slice(0,8),'首铃处连续接触至少 30 帧，计数保持 1，云门关闭。',
 (f,test)=>{
  let length=0,streak=0,rings=0;
  f.forEach((s,i)=>{
   const b=Flight.ring(0,s.tick);
   const contact=Math.abs(s.x-b.x)<32&&Math.abs(s.y-30-b.y)<39;
   if(s.events.includes('bell0'))rings++;
   length=contact?length+1:0;streak=Math.max(streak,length);
   if(contact)test(s.mask===1&&!s.won,i+1,'接触期间计数或结算错误')
  });
  let shot=f.at(-1);test(streak>=30&&rings===1&&shot.mask===1&&shot.ground===2,f.length,'首铃触发次数、连续帧数或落点不符');
  return {actual:'连续接触 '+streak+' 帧；触发 '+rings+' 次，计数 '+Flight.count(shot)+'，脚底高度 '+shot.y+'。',shot}
 });
 check('B','三铃开门，结算一次',40,[...Inputs.a,[0,120]],'依次拾取三铃，落在终点才结算。再等 120 帧，胜利事件仍只有一次。',
 (f,test)=>{
  let win=0,seq=[],platforms=new Set();f.forEach((s,i)=>{
   if(s.events.includes('win'))win++;
   if(s.ground>=0)platforms.add(s.ground);
   if(s.events.some(e=>e.startsWith('bell')))seq.push(s.mask);
   if(s.won)test(s.settlements===1&&Math.abs(s.x-Chart.gate)<48,i+1,'结算次数或位置错误');
  });
  let shot=f.at(-1);test(seq.join()==='1,3,7'&&shot.mask===7&&shot.won&&win===1&&shot.settlements===1&&platforms.size===12&&shot.falls===0,f.length,'风铃顺序、落点覆盖或最终胜利不符');
  return {actual:'经过 '+platforms.size+' 个落点，风铃状态 '+seq.join(' → ')+'。第 '+shot.tick+' 帧抵港，胜利事件 '+win+' 次，落空 '+shot.falls+' 次。',shot}
 });
 check('C','另一次航程与重开',20,[...Inputs.b,[0,24],[8,1]],'延迟 86 帧出发，再次通关。按 R 后位置、速度、风铃、存档、计时和结算全部复位。',
 (f,test)=>{
  const end=f.at(-2),shot=f.at(-1),start=Flight.create();
  test(end.won&&end.settlements===1&&end.mask===7,f.length-1,'第二条路线没有通关');
  for(const k of Object.keys(start).filter(k=>!['events','prev'].includes(k)))test(shot[k]===start[k],f.length,k+' 未恢复');
  return {actual:'第 '+end.tick+' 帧通关。重开后坐标 ('+shot.x+', '+shot.y+')，风铃 '+Flight.count(shot)+'，计时 '+shot.tick+'，结算 '+shot.settlements+'。',shot}
 });
 // Non-scoring regression checks use complete input streams, without editing state.
 const supplemental=[];
 function extra(title,inputs,accept){
  const {frames,errors,log}=replay(inputs);
  const final=frames.at(-1),passed=!!accept(frames,final)&&errors.length===0;
  supplemental.push({title,passed,inputs,actual:snapshot(final),errors,log});
 }
 extra('绕过第三铃，抵达云门后仍不结算',[...Inputs.a.slice(0,30),[2,26],[0,10],[6,1],[2,62],[0,18],...Inputs.a.slice(36),[0,120]],
  (frames,s)=>s.ground===11&&Math.abs(s.x-Chart.gate)<48&&s.mask===3&&!s.won&&!s.settlements&&frames.some(f=>f.events.includes('locked')));
 extra('站在云鲸背上完整起伏一周期',[...Inputs.a.slice(0,4),[0,216]],
  (frames,s)=>frames.slice(-217).every(f=>f.ground===1)&&Math.abs(s.y-frames.at(-217).y)<.001);
 extra('带着首铃落空，回到第一停靠岛',[...Inputs.a.slice(0,8),[2,27],[0,80]],
  (frames,s)=>s.falls===1&&s.mask===1&&s.ground===2&&s.x===852);
 const summary=document.createElement('details'),head=document.createElement('summary'),body=document.createElement('pre');
 head.textContent='附加检查（不计分）　'+supplemental.map(e=>e.title+(e.passed?' ✓':' ✗')).join('　');
 body.textContent=JSON.stringify(supplemental,null,2);summary.append(head,body);$('cases').append(summary);
 const score=cases.reduce((n,r)=>n+(r.passed?r.score:0),0);
 const report={title:'云鲸航程',fixedHz:60,score,passed:cases.every(r=>r.passed)&&supplemental.every(r=>r.passed),cases,supplemental};
 window.qaResult={report,pictures};
 $('status').textContent=(report.passed?'全部通过':'存在失败')+'　'+score+' / 100';$('status').className=report.passed?'':'fail';
}
$('run').onclick=run;
$('save').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(window.qaResult.report,null,2)],{type:'application/json'}));a.download='report.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)};
run()
})();
