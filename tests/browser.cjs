// Exercise the actual scenes with a deterministic browser clock and DOM key events.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { chromium } = require('playwright');
const [channel, root] = process.argv.slice(2);
require('./inputs.js');
async function check() {
  assert(['chrome','msedge'].includes(channel) && /^http:\/\/127\.0\.0\.1:\d+\/$/.test(root));
  const browser = await chromium.launch({ channel, headless: true });
  try {
    console.log('Node', process.version, '| Playwright',require('playwright/package.json').version,'|',channel,browser.version());
    const page = await browser.newPage({viewport:{width:1280,height:720}});
    const errors = [];
    page.on('pageerror', e=>errors.push(String(e)));
    page.on('response', r=>{ if(r.status()>=400)errors.push(r.url()); });
    await page.route('**/*',route=>{
      const url = route.request().url();
      if(url.startsWith(root))return route.continue();
      errors.push(url);return route.abort();
    });
    await page.goto(root+'tests/');
    const report = await page.evaluate(()=>window.qaResult.report);
    assert.deepEqual(report,JSON.parse(fs.readFileSync('evidence/report.json','utf8')));
    assert(report.passed && report.score===100 && report.supplemental.length===3);
    for(const q of report.cases)console.log(q.id, q.score+'/'+q.score, q.actual);
    console.log('Supplemental: locked gate, moving support, checkpoint PASS | report.json MATCH');
    await page.goto(root+'starter/');
    await page.waitForFunction(()=>document.querySelector('canvas')?.toDataURL().length>100000);
    assert.equal(await page.evaluate(()=>typeof window.Flight),'undefined');
    await page.keyboard.down('ArrowRight');await page.keyboard.press('Space');
    await page.waitForTimeout(170);await page.keyboard.up('ArrowRight');
    console.log('Starter: rendered independently without reference rules PASS');
    await page.addInitScript(()=>{
      let t=performance.now(),seq=0,queue=new Map();
      Object.defineProperty(performance,'now',{value:()=>t});
      window.requestAnimationFrame=fn=>{queue.set(++seq,fn);return seq};
      window.cancelAnimationFrame=n=>queue.delete(n);
      window.advanceFrame=()=>{
        t+=1000/60;
        const now=queue;queue=new Map();
        now.forEach(fn=>fn(t));
      };
    });
    await page.goto(root+'reference/');
    await page.waitForFunction(()=>!!window.flightStatus, null, {polling:50});
    const facts=await page.evaluate(()=>{
      for(let i=0;i<150;i++)advanceFrame();
      const canvas=document.createElement('canvas');
      return {phaser:Phaser.VERSION,webgl2:!!canvas.getContext('webgl2'),scene:flightStatus().scene}
    });
    assert.equal(facts.scene,'Port');assert.equal(facts.phaser,'3.90.0');
    console.log('Phaser',facts.phaser,'| WebGL2 available:',facts.webgl2,'| 1280x720');
    await page.keyboard.press('Enter');
    await page.evaluate(()=>{advanceFrame();advanceFrame();advanceFrame()});
    await page.keyboard.press('KeyP');
    const paused=await page.evaluate(()=>{
      const a=flightStatus();for(let i=0;i<30;i++)advanceFrame();
      return a.paused && a.state.tick===flightStatus().state.tick
    });
    assert(paused);await page.keyboard.press('KeyP');
    const result=await page.evaluate(inputs=>{
      function send(code,down){
        window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,key:code,bubbles:true,cancelable:true}));
      }
      let prior=0;
      for(let i=0;i<1100;i++){
        const snap=flightStatus();
        if(snap.scene==='Arrival')break;
        const current=inputs[snap.state.tick]||0;
        for(const [bit,code] of [[1,'ArrowLeft'],[2,'ArrowRight'],[4,'Space']]){
          if((current&bit)!==(prior&bit))send(code,!!(current&bit));
        }
        prior=current;advanceFrame();
      }
      for(let i=0;i<121;i++)advanceFrame();
      return flightStatus()
    },Inputs.b.flatMap(([m,n])=>Array(n).fill(m)));
    const s=result.state;
    assert.equal(result.scene,'Arrival');assert(s.won && s.mask===7 && s.settlements===1 && !s.falls && s.jumps===11);
    console.log('Port > Play > Arrival | tick='+s.tick,'jumps='+s.jumps,'bells=3 falls='+s.falls,'settlements='+s.settlements);
    await page.keyboard.press('KeyR');
    const reset=await page.evaluate(()=>{for(let i=0;i<4;i++)advanceFrame();return flightStatus()});
    assert(reset.scene==='Play' && reset.state.x===184 && reset.state.y===492 && !reset.state.mask && !reset.state.settlements);
    assert.deepEqual(errors,[]);
    console.log('Pause/resume, restart (184,492), no external requests or page errors PASS');
  } finally { await browser.close(); }
}
check().catch(e=>{console.error(e);process.exitCode=1});
