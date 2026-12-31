function mountPrints(C){
 'use strict';
 const E=editionBook(C,printBlocks),s=E.make(),$=id=>document.getElementById(id);
 const dict=[...document.querySelectorAll('[data-en]')].map(el=>[el,el.textContent,el.dataset.en]);
 let en=0,active='P01',walk=E.all,warning='',timer;
 const T=(a,b)=>en?b:a,html=(id,value)=>$(id).innerHTML=value,text=(id,value)=>$(id).textContent=value;
 const title=p=>p.title[en],series=p=>C.series.find(a=>a[0]===p.group)[en+1];
 const src=k=>E.uri(E.svg(k)),units=p=>p.w+' × '+p.h+' mm';
 const plus=k=>s.picks.includes(k)?'✓':'+';
 const action=k=>s.picks.includes(k)?T('移出选集','Remove'):T('加入选集','Add to folio');
 const warnings=()=>({
  limit:T('选集已满，先移出一件再添加。','Folio full. Remove a print to add another.'),
  last:T('至少保留一层油墨。','Keep at least one plate visible.'),
  add:T('已加入选集。','Added to folio.'),
  remove:T('已从选集移出。','Removed from folio.')
 });
 function list(){
  const ids=E.filter(s);
  text('count',String(ids.length).padStart(2,'0')+' / 06');
  html('categories',[['all','全部','All'],...C.series].map(([id,zh,us])=>'<button data-category="'+id+'" aria-pressed="'+(s.series===id)+'">'+T(zh,us)+'</button>').join(''));
  $('year').value=String(s.year);$('sort').value=s.order;
  $('blank').hidden=!!ids.length;
  html('tiles',ids.map(id=>{
   const p=E.find(id),name=title(p);
   return '<article data-id="'+id+'"><button class="art" data-open="'+id+'"><span class="picture"><img src="'+src(id)+'" alt="'+name+'"></span></button>'+
   '<div class="cardLine"><button data-open="'+id+'"><b>'+name+'</b><span class="meta">'+p.year+'　/　'+series(p)+'</span></button>'+
   '<button class="arr" data-pick="'+id+'" aria-label="'+action(id)+' '+name+'" aria-pressed="'+s.picks.includes(id)+'">'+plus(id)+'</button></div></article>'
  }).join(''));
  sync()
 }
 function sync(){
  text('total',s.picks.length+'/3');
  for(const b of document.querySelectorAll('[data-pick]')){
   const id=b.dataset.pick;b.textContent=plus(id);b.setAttribute('aria-pressed',String(s.picks.includes(id)));b.setAttribute('aria-label',action(id)+' '+title(E.find(id)))
  }
  text('pick',plus(active)+' '+action(active));
  text('fromView',T('整理选集','Edit folio')+' ('+s.picks.length+')');
  $('save').disabled=!s.picks.length
 }
 function layer(){
  const r=s.plates[active],n=r.show.filter(Boolean).length;
  html('focusArt',E.svg(active,r));
  $('focusArt').setAttribute('role','img');$('focusArt').setAttribute('aria-label',title(E.find(active)));
  text('state',n+' / 3　'+(r.offset.some(Boolean)?T('错位试印','Shifted proof'):n===3?T('原版','Original'):T('分色','Separation')));
  for(let i=0;i<3;i++){
   const b=$('ink'+i),input=$('shift'+i);
   b.setAttribute('aria-pressed',String(r.show[i]));
   input.value=String(r.offset[i]);input.disabled=!r.show[i];
   text('mark'+i,(r.offset[i]>0?'+':'')+r.offset[i])
  }
  text('note',warnings()[warning]||'')
 }
 function sheet(){
  const p=E.find(active);
  text('num',(walk.indexOf(active)+1)+' / '+walk.length);
  $('prev').disabled=$('next').disabled=walk.length<2;
  $('prev').setAttribute('aria-label',T('上一件','Previous'));$('next').setAttribute('aria-label',T('下一件','Next'));
  text('title',title(p));text('eyebrow',p.code+'　/　'+series(p)+'　/　'+p.year);
  text('info',p.kind[en]+'　·　'+T('印量 ','Edition of ')+p.edition);
  text('story',p.note[en]);text('method',p.method[en]);text('paperSize',units(p));
  html('inks',p.inks.map((c,i)=>{
   const ink=p.names[i][en];
   return '<div class="plate" style="--tone:'+c+'"><button class="inkName" id="ink'+i+'" data-toggle="'+i+'"><i></i>'+ink+'</button>'+
    '<button class="solo" data-solo="'+i+'" aria-label="'+T('单看 ','Isolate ')+ink+'">'+T('单看','Solo')+'</button>'+
    '<input type="range" min="-12" max="12" step="1" aria-label="'+ink+T(' 水平错位',' horizontal shift')+'" data-shift="'+i+'" id="shift'+i+'">'+
    '<output for="shift'+i+'" id="mark'+i+'"></output></div>'
  }).join(''));
  layer();sync()
 }
 function bag(){
  html('bagList',s.picks.length?s.picks.map((id,i)=>{
   const p=E.find(id);
   return '<div class="bagItem" data-item="'+id+'"><img src="'+src(id)+'" alt=""><div><p class="type">0'+(i+1)+'　'+p.year+'</p><h3>'+title(p)+'</h3></div>'+
    '<div class="tools">'+[['up','↑',T('向前','Earlier'),!i],['down','↓',T('向后','Later'),i===s.picks.length-1],['drop','×',T('移除','Remove'),false]].map(([k,ch,tag,stop])=>'<button class="arr" data-'+k+'="'+id+'" aria-label="'+tag+' '+title(p)+'" '+(stop?'disabled':'')+'>'+ch+'</button>').join('')+'</div></div>'
  }).join(''):'<p class="empty">'+T('在作品旁点 +，把喜欢的版画放进来。','Use + beside a print to start your folio.')+'</p>');
  sync()
 }
 function setLanguage(){
  document.documentElement.lang=en?'en':'zh-CN';
  for(const [el,zh,us] of dict)el.textContent=T(zh,us);
  for(const key of ['lang','langView','langBag'])text(key,T('EN','中文'));
  text('bio',C.bio[en]);const lead=E.find('P01');
  text('leadTitle','P01　/　'+title(lead)+'　2026');
  $('front').setAttribute('aria-label',title(lead));
  for(const b of document.querySelectorAll('.close'))b.setAttribute('aria-label',T('关闭','Close'));
  list();if($('view').open)sheet();if($('bag').open)bag()
 }
 function show(id,fromAll=false){
  walk=fromAll?E.all:E.filter(s);active=id;warning='';
  sheet();$('view').showModal();$('view').scrollTop=0
 }
 function browse(d){
  if(walk.length<2)return;
  active=E.adjacent(walk,active,d);warning='';sheet();$('view').scrollTop=0
 }
 function tray(){
  $('snack').hidden=true;bag();$('bag').showModal();$('bag').scrollTop=0
 }
 function choose(id){
  warning=E.choose(s,id);sync();
  if($('view').open)text('note',warnings()[warning]);
  else{
   clearTimeout(timer);text('snack',warnings()[warning]);$('snack').hidden=false;
   timer=setTimeout(()=>{$('snack').hidden=true},2700)
  }
 }
 $('front').onclick=$('peek').onclick=()=>show('P01',true);
 $('year').onchange=e=>{s.year=Number(e.target.value);list()};
 $('sort').onchange=e=>{s.order=e.target.value;list()};
 $('clear').onclick=()=>{s.year=0;s.series='all';s.order='new';list();$('categories').querySelector('button').focus({preventScroll:true})};
 for(const id of ['lang','langBag','langView'])$(id).onclick=()=>{en=1-en;$('snack').hidden=true;setLanguage()};
 $('prev').onclick=()=>browse(-1);$('next').onclick=()=>browse(1);
 $('view').addEventListener('keydown',e=>{
  if($('bag').open||e.target.matches('input')||e.metaKey||e.altKey||e.ctrlKey)return;
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();browse(e.key==='ArrowLeft'?-1:1)}
 });
 $('restore').onclick=()=>{E.edit(s,active,0,'reset');warning='';layer()};
 $('inks').oninput=e=>{if(e.target.dataset.shift!==undefined){E.edit(s,active,+e.target.dataset.shift,'shift',e.target.valueAsNumber);warning='';layer()}};
 $('pick').onclick=()=>choose(active);$('openBag').onclick=$('fromView').onclick=tray;
 $('save').onclick=()=>{
  if(!s.picks.length)return;
  const a=document.createElement('a'),href=URL.createObjectURL(new Blob([E.folio(s,en)],{type:'text/html;charset=utf-8'}));
  a.href=href;a.download='mu-jie-'+s.picks.join('-')+'.html';a.click();setTimeout(()=>URL.revokeObjectURL(href),1500)
 };
 document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(d.open)show(d.open);
  if(d.pick)choose(d.pick);
  if(d.category){
   s.series=d.category;list();document.querySelector('[data-category="'+d.category+'"]').focus({preventScroll:true})
  }
  if(d.close){
   $(d.close).close();
   if(d.close==='bag'&&$('view').open){warning='';text('note','')}
  }
  if(d.solo!==undefined||d.toggle!==undefined){
   const action=d.solo!==undefined?'solo':'toggle';
   warning=E.edit(s,active,Number(d[action]),action)?'':'last';layer()
  }
  const id=d.up||d.down||d.drop;
  if(id){
   if(d.drop)E.choose(s,id);else E.move(s,id,d.up?-1:1);
   bag();const target=d.drop?$('bagList').querySelector('[data-drop]'):$('bagList').querySelector('[data-item="'+id+'"] button:not(:disabled)');
   (target||$('langBag')).focus({preventScroll:true})
  }
 });
 $('bag').addEventListener('close',()=>{warning='';text('note','');sync()});
 html('lead','<img src="'+src('P01')+'" alt="">');setLanguage()
}
