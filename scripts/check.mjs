import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { renderOSD } from '../src/render.mjs';
const root=new URL('../',import.meta.url);
const read=async path=>readFile(new URL(path,root),'utf8');
const plan=JSON.parse(await read('data/roadmap.json'));
const inventory=JSON.parse(await read('data/inventory.json'));
const names=plan.flatMap(s=>s.operators);
assert.equal(names.length,113);
assert.equal(new Set(names).size,113);
assert.deepEqual([...names].sort(),[...inventory].sort());
const dataFiles=(await readdir(new URL('data/',root))).filter(x=>/^session-\d+\.json$/.test(x)).sort();
const seen=new Set();
for(const file of dataFiles){
 const session=plan.find(s=>'session-'+s.session+'.json'===file);
 assert.ok(session,'Unplanned session '+file);
 const rows=JSON.parse(await read('data/'+file));
 assert.deepEqual(rows.map(d=>d.name),session.operators);
 for(const d of rows){
  assert.ok(!seen.has(d.name));seen.add(d.name);
  for(const field of ['name','family','familyKey','parameter','cue','intention','signature','note','source'])assert.ok(typeof d[field]==='string'&&d[field].length, d.name+': '+field);
  assert.ok(d.inputs.length&&d.outputs.length);
  assert.ok(d.source.endsWith('/'+d.name+'.ts'));
  assert.ok(d.intention.length<=100);
  const svg=await read('diagrams/'+d.name+'.svg');
  assert.equal(svg,renderOSD(d),'Stale generated SVG '+d.name);
  assert.ok(svg.includes('aria-labelledby="title desc"'));
 }
}
const files=(await readdir(new URL('diagrams/',root))).filter(f=>f.endsWith('.svg')).map(f=>f.slice(0,-4));
assert.deepEqual(files.sort(),[...seen].sort());
console.log('Checked '+seen.size+' diagrams; '+names.length+' planned operator entries.');
