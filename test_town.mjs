import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const source=fs.readFileSync(fileURLToPath(new URL('./index.html',import.meta.url)),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const routes=['games/fish-camp/Frontier%20Works.html','games/goldworks/Goldworks.html','games/lane-lab/Lane%20Lab.html'];
for(let i=0;i<3;i++){
 let draws=0,store=new Map(),nodes=new Map(),loc={href:''},events=new Map();
 const ctx2d=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(o,k)=>k in o?o[k]:(()=>draws++),set:(o,k,v)=>(o[k]=v,true)});
 const get=id=>{if(!nodes.has(id))nodes.set(id,{style:{},classList:{add(){},remove(){}},firstElementChild:{style:{}},getContext:()=>ctx2d,getBoundingClientRect:()=>({left:0,top:0,width:500,height:700}),addEventListener(k,f){events.set(id+':'+k,f)},setPointerCapture(){}});return nodes.get(id)};
 const ctx=vm.createContext({performance:{now:()=>0},document:{getElementById:get},window:{addEventListener(){}},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},location:loc,setTimeout:f=>f(),requestAnimationFrame(){}});
 vm.runInContext(source,ctx);const run=s=>vm.runInContext(s,ctx);
 const pos=run('DEST['+i+']');
 events.get('map:pointerdown')({clientX:pos.x,clientY:pos.y,pointerId:1,preventDefault(){}});
 events.get('map:pointerup')({clientX:pos.x,clientY:pos.y});
 run('for(let i=0;i<250;i++)update(.05);draw()');
 assert.equal(loc.href,routes[i]);assert(draws>100);assert.match(store.values().next().value,/"x":250,"y":368/);
 console.log('PASS: walk to '+pos.name+', automatic entry, return spawn saved, draw calls');
}
