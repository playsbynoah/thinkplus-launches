import {readdirSync,readFileSync,statSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const dirs=readdirSync('projects');
if(dirs.length>20)throw Error('Too many projects');
for(const id of dirs){
 if(!/^[a-f0-9-]{36}$/.test(id))throw Error('Invalid project directory');
 const dir='projects/'+id+'/';
 for(const file of ['index.html','style.css','app.js']){if(!statSync(dir+file).isFile()||statSync(dir+file).size>150000)throw Error('Invalid file');}
 const html=readFileSync(dir+'index.html','utf8');
 if(!html.includes('name="viewport"')||!html.includes('src="app.js"')||!html.includes('href="style.css"'))throw Error('Missing app assets');
 const checked=spawnSync(process.execPath,['--check',dir+'app.js'],{encoding:'utf8',timeout:15000});
 if(checked.status!==0)throw Error(checked.stderr||'Syntax check failed');
 console.log('PASS '+id+': HTML structure, asset files, JavaScript syntax');
}
console.log('No runtime behavior test was performed.');
