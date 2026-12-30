import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const html=fs.readFileSync(fileURLToPath(new URL('./Lane Lab.html',import.meta.url)),'utf8'),script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const store=new Map(),nodes=new Map(),draws={n:0};
const canvas=new Proxy({createLinearGradient:()=>({addColorStop(){}})}, {get:(o,k)=>k in o?o[k]:(()=>draws.n++),set:(o,k,v)=>(o[k]=v,true)});
const get=id=>{if(!nodes.has(id)){let c=new Set();nodes.set(id,{dataset:{lane:id},style:{},classList:{add:k=>c.add(k),remove:k=>c.delete(k),toggle:(k,v)=>v?c.add(k):c.delete(k)},getContext:()=>canvas,addEventListener(){},getBoundingClientRect:()=>({left:0,width:450}),setPointerCapture(){}})}return nodes.get(id)};
const ctx=vm.createContext({console,performance:{now:()=>0},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},document:{getElementById:get,querySelectorAll:()=>[0,1,2].map(get),addEventListener(){}},window:{addEventListener(){}},requestAnimationFrame(){}});
vm.runInContext(script,ctx);const run=s=>vm.runInContext(s,ctx);
get('primary').onclick();
get(0).onclick();assert.equal(run('s.lane'),0);
get('pause').onclick();assert.equal(run('screen'),'pause');let before=run('s.distance');run('tick(1)');assert.equal(run('s.distance'),before);get('primary').onclick();assert.equal(run('screen'),'play');
const report=run(`(()=>{
let out=[];
for(let lv=0;lv<LEVELS.length;lv++){
 begin(lv);
 for(let row=0;row<level().rows.length;row++){
  const g=level().rows[row],v=g.map(x=>x.kind==='plus'?s.crew+x.n:x.kind==='times'?s.crew*x.n:x.kind==='minus'?s.crew-x.n:(s.crew>=x.n?s.crew:s.crew-x.n)),best=v.indexOf(Math.max(...v));
  choose(best);let guard=0;while(s.row===row&&screen==='play'&&guard++<1000)tick(.05);
  if(s.crew!==Math.min(999,v[best]))throw Error('incorrect gate arithmetic');
 }
 for(let i=0;i<200&&screen==='play';i++)tick(.05);
 if(screen!=='win')throw Error('level impossible');draw();hud();
 out.push({level:lv+1,crew:s.crew,goal:level().goal,best:saved.bests[lv],stars:saved.stars});
}
begin(0);choose(2);while(s.row===0&&screen==='play')tick(.05);if(s.crew!==5||s.stars!==4)throw Error('block clear arithmetic');choose(1);while(s.row===1&&screen==='play')tick(.05);if(screen!=='fail')throw Error('block failure path');
return out;
})()`);console.log(JSON.stringify(report,null,2));assert.equal(run('saved.unlocked'),3);assert(draws.n>100);assert(store.size===1);console.log('PASS: real script, lane buttons, pause/resume, arithmetic gates, block clear and failure, all levels, progress storage, canvas rendering calls.');
