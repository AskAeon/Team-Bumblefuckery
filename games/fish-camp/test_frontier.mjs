import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const html=fs.readFileSync(fileURLToPath(new URL('./Frontier Works.html',import.meta.url)),'utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
assert.equal(scripts.length,2);
function runtime(existingStore=new Map()){
 const nodes=new Map(),events=new Map(),buttonNames=['raw','cut','serve','cash'];
 let draws=0;
 const ctx=new Proxy({measureText:s=>({width:String(s).length*7}),createLinearGradient:()=>({addColorStop(){}})},{
  get(o,k){return k in o?o[k]:(...args)=>{draws++}},
  set(o,k,v){o[k]=v;return true}
 });
 function element(id){let cls=new Set();return {id,textContent:'',disabled:false,style:{},dataset:{go:id},firstElementChild:{style:{}},classList:{contains:k=>cls.has(k),add:k=>cls.add(k),remove:k=>cls.delete(k),toggle:(k,on)=>on?cls.add(k):cls.delete(k)},getContext:()=>ctx,getBoundingClientRect:()=>({left:0,top:0,width:500,height:720}),setPointerCapture(){},hasPointerCapture(){return true},releasePointerCapture(){},addEventListener(k,f){events.set(id+':'+k,f)}}}
 const node=id=>{if(!nodes.has(id))nodes.set(id,element(id));return nodes.get(id)};
 const c=vm.createContext({console,performance:{now:()=>0},localStorage:{getItem:k=>existingStore.get(k)||null,setItem:(k,v)=>existingStore.set(k,v)},document:{getElementById:node,querySelectorAll:()=>buttonNames.map(node)},window:{addEventListener(k,f){events.set('window:'+k,f)}},confirm:()=>true,requestAnimationFrame(){}});
 for(const code of scripts)vm.runInContext(code,c);
 const run=code=>vm.runInContext(code,c);
 return {run,node,store:existingStore,events,draws:()=>draws};
}
let a=runtime();
assert.match(a.node('region').textContent,/1 \/ 4.*FROSTWATER DOCK/);
a.node('raw').onclick();
a.run('for(let i=0;i<150;i++)advance(.05);hud();paint()');
assert(a.run('s.bagRaw>0'));
assert(a.draws()>200);
a.run('s=initial();clearMotion();hud()');
const results=a.run(`(()=>{
 let report=[];
 function ticks(n){for(let i=0;i<n;i++)advance(.05)}
 function visit(k,n=170){go(k);ticks(n)}
 function collect(){visit('cash',100)}
 for(let lv=0;lv<LEVELS.length;lv++){
  if(s.level!==lv)throw Error('wrong level');
  let guard=0;
  while(!done() && guard++<50){
   let k=KEYS.find(k=>!s.up[k]);
   if(s.up.ship){ticks(900);if(!done())collect();continue}
   if(k&&s.cash>=cost(k)){visit(k,100);continue}
   if(s.up.worker){visit('cut');visit('serve');collect();continue}
   if(!s.up.belt)visit('raw');
   visit('cut');visit('serve');collect();
  }
  if(!done())throw Error('contract not complete: '+JSON.stringify(s));
  if(s.cash<0||s.raw<0||s.ready<0||s.cutter<0||s.earned<0||stock()>s.cap)throw Error('invalid inventory');
  if(s.earned+s.paid!==s.served*level().price)throw Error('money invariant');
  paint();hud();
  const before=s.served;
  report.push({level:s.level+1,name:level().name,served:s.served,goal:level().goal,coins:s.cash,paid:s.paid,earned:s.earned,seconds:Math.round(s.time)});
  if(lv<LEVELS.length-1){nextRegion();if(s.history.length!==lv+1||s.history.at(-1).served!==before)throw Error('history')}
  else{nextRegion();ticks(150);if(s.served<=before)throw Error('endgame not playable')}
 }
 save();return report;
})()`);
console.log(JSON.stringify(results,null,2));
const b=runtime(a.store);
assert(b.run('s.level===3&&s.history.length===3&&done()'));
b.node('reset').onclick();
assert(b.run('s.level===0&&s.history.length===0&&s.cash===0'));
b.node('raw').onclick();b.run('for(let i=0;i<150;i++)advance(.05)');b.node('cut').onclick();b.run('for(let i=0;i<150;i++)advance(.05)');b.node('serve').onclick();b.run('for(let i=0;i<150;i++)advance(.05)');b.node('cash').onclick();b.run('for(let i=0;i<150;i++)advance(.05)');
assert(b.run('s.cash>=20'));
b.node('bagUp').onclick();
assert(b.run('s.cap===16&&s.bagTier===1&&s.cash>=0'));
console.log('PASS: actual JS scripts, station button handlers, canvas draw calls, four-region progression, inventory/cash invariants, save/reload, reset, bag upgrade, endgame free play.');
