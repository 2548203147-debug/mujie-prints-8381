'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const C=require('../input/catalog.json'),draw=require('../input/blocks.js');
const E=require('../src/edition.js')(C,draw),s=E.make();
assert.deepEqual(E.all,['P01','P02','P03','P04','P05','P06']);
const truths={P01:['field',2026,48],P02:['town',2026,30],P03:['page',2025,80],P04:['field',2025,36],P05:['town',2024,64],P06:['page',2024,56]};
const groupSet=new Set();
for(const p of C.projects){
 assert.deepEqual([p.group,p.year,p.edition],truths[p.code]);assert.equal(p.w*3,p.h*4);
 assert.equal(new Set(p.inks).size,3);assert.ok(p.inks.every(c=>/^#[a-f0-9]{6}$/.test(c)));
 assert.ok([p.title,p.note,p.kind,p.method,...p.names].every(t=>t.length===2&&t[0]&&t[1]));
 const g=draw(p);assert.equal(g.length,3);
 g.forEach((body,i)=>{
  assert.ok(body.includes(p.inks[i])&&body.length>500);
  p.inks.forEach((other,j)=>{if(i!==j)assert.ok(!body.includes(other))});
  assert.doesNotMatch(body,/script|foreignObject|href|url\(|NaN|undefined|Infinity/i);
  assert.ok(!groupSet.has(body));groupSet.add(body)
 })
}
assert.equal(groupSet.size,18);
let queries=0,empty=0,walk=0,variants=0,edits=0,choices=0,books=0;
for(const series of ['all','field','town','page'])for(const year of [0,2024,2025,2026])for(const order of ['new','old']){
 Object.assign(s,{series,year,order});
 const expected=(order==='new'?E.all:['P05','P06','P03','P04','P01','P02']).filter(k=>(series==='all'||truths[k][0]===series)&&(!year||truths[k][1]===year));
 const list=E.filter(s);assert.deepEqual(list,expected);
 for(let i=0;i<list.length;i++)for(let d of [-1,1]){
  assert.equal(E.adjacent(list,list[i],d),list[i+d]||(d<0?list.at(-1):list[0]));walk++
 }
 queries++;if(!list.length)empty++
}
assert.equal(queries,32);assert.equal(empty,6);
for(const id of E.all){
 const original=E.svg(id);
 for(let bit=1;bit<=7;bit++){
  E.edit(s,id,0,'reset');
  for(let i=0;i<3;i++)if(!(bit&(1<<i)))assert.equal(E.edit(s,id,i,'toggle'),true);
  const r=s.plates[id],visible=r.show.filter(Boolean).length;
  if(visible===1)assert.equal(E.edit(s,id,r.show.findIndex(Boolean),'toggle'),false);
  assert.equal((E.svg(id,r).match(/data-plate=/g)||[]).length,visible);variants++;
  for(let i=0;i<3;i++)if(r.show[i]){
   for(let n=-12;n<=12;n++){
    E.edit(s,id,i,'shift',n);const frames=E.svg(id,r);
    assert.ok(frames.includes('data-plate="'+(i+1)+'" transform="translate('+n+' 0)"'));
    assert.ok(!frames.includes('undefined'));edits++
   }
   E.edit(s,id,i,'shift',0)
  }
 }
 E.edit(s,id,1,'solo');E.edit(s,id,1,'shift',11);assert.notEqual(E.svg(id,s.plates[id]),original);
 assert.equal(E.svg(id),original);
 for(const x of [13,-13,1.5,NaN])assert.throws(()=>E.edit(s,id,0,'shift',x))
}
assert.equal(variants,42);assert.equal(edits,1800);
assert.throws(()=>E.choose(s,'P07'));assert.throws(()=>E.folio(s,0));
function visit(a){
 if(a.length){
  const u=E.make();
  for(const id of a){assert.equal(E.choose(u,id),'add');E.edit(u,id,0,'solo');E.edit(u,id,0,'shift',-9)}
  assert.deepEqual(u.picks,a);
  if(a.length===3){
   assert.equal(E.choose(u,E.all.find(id=>!a.includes(id))),'limit');assert.deepEqual(u.picks,a)
  }
  for(let en=0;en<=1;en++){
   const file=E.folio(u,en);
   assert.doesNotMatch(file,/<script|<link |onload=|fetch\(|<iframe|javascript:/i);
   const tags=[...file.matchAll(/data-code="(P\d+)"/g)].map(v=>v[1]);assert.deepEqual(tags,a);
   const images=[...file.matchAll(/<img [^>]*src="([^"]+)"/g)].map(m=>m[1]);
   assert.deepEqual(images,a.map(k=>E.uri(E.svg(k))));
   for(const id of a)assert.ok(file.includes(E.find(id).title[en]));
   books++
  }
  if(a.length>=2){
   assert.equal(E.move(u,a[0],1),true);assert.deepEqual(u.picks,[a[1],a[0],...a.slice(2)]);
   assert.equal(E.move(u,a[0],-1),true)
  }
  assert.equal(E.move(u,a[0],-1),false);
  for(const id of a)assert.equal(E.choose(u,id),'remove');
  assert.equal(u.picks.length,0);choices++
 }
 if(a.length<3)for(const k of E.all)if(!a.includes(k))visit([...a,k])
}
visit([]);assert.equal(choices,156);assert.equal(books,312);
for(const k of E.all)E.edit(s,k,0,'reset');
assert.deepEqual(s.plates,E.make().plates);
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
assert.doesNotMatch(html,/<script[^>]*\ssrc=|<link\b|fetch\s*\(|XMLHttpRequest|localStorage|WebSocket/i);
assert.ok(html.includes('mountPrints(')&&!html.includes('/*EDITION*/'));
console.log('PASS 6 works, 18 plates, '+queries+' filter states, '+empty+' empty states, '+walk+' adjacent steps');
console.log('PASS '+variants+' ink masks, '+edits+' shift checks, '+choices+' ordered sets, '+books+' bilingual exports');
