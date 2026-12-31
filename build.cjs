'use strict';
const fs=require('node:fs'),path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8').replace(/\r\n?/g,'\n');
const c=JSON.parse(read('input/catalog.json'));
if(c.projects.length!==6||new Set(c.projects.map(q=>q.code)).size!==6)throw Error('catalog');
const js=['(function(){','"use strict";',read('input/blocks.js'),read('src/edition.js'),read('src/room.js'),'mountPrints('+JSON.stringify(c).replace(/</g,'\\u003c')+');','})();'].join('\n');
if(/<\/script/i.test(js))throw Error('unexpected closing tag');
const page=read('src/studio.html').replace('/*INK*/',()=>read('src/press.css')).replace('/*EDITION*/',()=>js);
if(process.argv.includes('--check')){
 if(read('index.html')!==page)throw Error('rebuild required');
 console.log('Print room source matches')
}else{
 fs.writeFileSync(path.join(__dirname,'index.html'),page);
 console.log('Built Mu Jie Prints')
}
