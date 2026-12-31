function editionBook(C,blocks){
 'use strict';
 const all=C.projects.map(p=>p.code),find=code=>C.projects.find(p=>p.code===code);
 const fresh=()=>({show:[true,true,true],offset:[0,0,0]});
 const make=()=>({series:'all',year:0,order:'new',picks:[],plates:Object.fromEntries(all.map(x=>[x,fresh()]))});
 function filter(s){
  const list=C.projects.filter(p=>(s.series==='all'||p.group===s.series)&&(!s.year||p.year===s.year));
  if(s.order==='old')list.sort((a,b)=>a.year-b.year||a.code.localeCompare(b.code));
  return list.map(p=>p.code)
 }
 function choose(s,id){
  if(!find(id))throw Error('unknown work');
  const i=s.picks.indexOf(id);
  if(i>=0){s.picks.splice(i,1);return 'remove'}
  if(s.picks.length>=3)return 'limit';
  s.picks.push(id);return 'add'
 }
 function move(s,id,dir){
  if(dir!==1&&dir!==-1)throw Error('direction');
  const i=s.picks.indexOf(id),j=i+dir;if(i<0||j<0||j>=s.picks.length)return false;
  [s.picks[i],s.picks[j]]=[s.picks[j],s.picks[i]];return true
 }
 function edit(s,id,k,action,v){
  if(!find(id)||![0,1,2].includes(k))throw Error('plate');
  let r=s.plates[id];
  if(action==='reset'){s.plates[id]=fresh();return true}
  if(action==='toggle'){
   if(r.show[k]&&r.show.filter(Boolean).length===1)return false;
   r.show[k]=!r.show[k]
  }else if(action==='solo')r.show=r.show.map((_,i)=>k===i);
  else if(action==='shift'&&Number.isInteger(v)&&v>=-12&&v<=12)r.offset[k]=v;
  else throw Error('plate operation');
  return true
 }
 function adjacent(list,code,d){
  const i=list.indexOf(code);if(i<0||![-1,1].includes(d))throw Error('range');
  return list[(i+d+list.length)%list.length]
 }
 const cache=new Map();
 function svg(code,plate=fresh()){
  const p=find(code);if(!p)throw Error('work');
  if(!cache.has(code))cache.set(code,blocks(p));
  const body=cache.get(code).map((z,i)=>plate.show[i]?'<g data-plate="'+(i+1)+'" transform="translate('+plate.offset[i]+' 0)">'+z+'</g>':'').join('');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" stroke-linecap="round" stroke-linejoin="round"><rect width="800" height="600" fill="#f8edcf"/>'+body+'</svg>'
 }
 function uri(markup){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(markup)}
 const escape=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 function folio(s,en){
  const l=+en;
  if(!s.picks.length||s.picks.length>3||new Set(s.picks).size!==s.picks.length)throw Error('pick 1–3 prints');
  let title=escape(C.artist[l])+(en?' / Selected prints':' / 版画选集');
  const items=s.picks.map((id,i)=>{
   const p=find(id),n=escape(p.title[l]);
   return '<article data-code="'+id+'"><p>0'+(i+1)+' / 0'+s.picks.length+'　 '+id+'　 '+p.year+'</p>'+
    '<img width="800" height="600" src="'+uri(svg(id))+'" alt="'+n+'"><h2>'+n+'</h2><p>'+escape(p.kind[l])+'　 '+p.w+' × '+p.h+' mm　 '+(en?'Edition of ':'印量 ')+p.edition+'</p><p>'+escape(p.note[l])+'</p></article>'
  }).join('\n');
  return '<!doctype html><html lang="'+(en?'en':'zh-CN')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title>'+
   '<style>body{margin:2rem auto;max-width:720px;background:#fffaf0;color:#213344;font:17px/1.6 system-ui;padding:0 5%}img{display:block;width:100%;height:auto}article{border-top:1px solid;padding:12px 0 30px;break-inside:avoid}h2{margin:10px 0}p{margin:7px 0}h1{font:600 28px serif}</style></head><body><h1>'+title+'</h1><p>'+(en?'Fictional studio • Original edition views':'虚构工作室 · 原版图录')+'</p>'+items+'</body></html>'
 }
 return {make,find,all,filter,choose,move,edit,adjacent,svg,uri,folio}
}
if(typeof module!=='undefined'&&module.exports)module.exports=editionBook;
