import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises';
import { renderOSD } from '../src/render.mjs';
const root = new URL('../', import.meta.url);
const data = new URL('data/',root);
await mkdir(new URL('diagrams/',root),{recursive:true});
const files=(await readdir(data)).filter(f=>/^session-\d+\.json$/.test(f)).sort();
let count=0;
for(const file of files){
 const entries=JSON.parse(await readFile(new URL(file,data),'utf8'));
 for(const d of entries){
  await writeFile(new URL('diagrams/'+d.name+'.svg',root),renderOSD(d),'utf8'); count++;
 }
}
console.log('Generated '+count+' OSDs.');
