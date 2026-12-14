const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const h=fs.readFileSync('review17/tmp-guard.html','utf8');
const src=h.slice(h.indexOf('const SAVE_KEY_V49 = '),h.indexOf('//#endregion [MOD_02_PHONES_STORAGE]'));
let results={};
for(const which of ['normal','noSave','bad','blank','missing','future','readError','retry','legacy','changed','legacyOnly','corruptWithLegacy']){
 const key='lightrain.v49',valid=JSON.stringify({version:2,trips:12,totalMeters:412500}),mem=new Map();
 if(!['noSave','legacy','legacyOnly'].includes(which))mem.set(key,valid);
 if(['legacy','legacyOnly','corruptWithLegacy'].includes(which))mem.set('old',valid);
 if(which==='bad'||which==='corruptWithLegacy')mem.set(key,'{"trips":4,');
 if(which==='blank')mem.set(key,'');
 if(which==='missing')mem.set(key,'{}');
 if(which==='future')mem.set(key,'{"version":3,"totalMeters":413000,"trips":1}');
 let failRead=which==='readError',failWrite=which==='retry',writes=0;
 const store={getItem(k){if(failRead)throw Error('bad read');return mem.get(k)??null},setItem(k,v){if(failWrite)throw Error('full');mem.set(k,v);writes++}};
 const o={LEGACY_SAVE:which==='legacyOnly',localStorage:store,CONFIG:{STORAGE_KEY:'old'},STATE:{started:true,wheelOdoMeters:500,savedBaseZ:0},UI:{toast(){}},PHONE_MODELS:[],WEATHER_PRESETS:{}};
 const S=vm.runInNewContext(src+'\nSTORAGE',o,{timeout:1000});S.load();failRead=false;
 if(which==='changed')mem.set(key,valid+' ');
 const before=mem.get(key);S.flushMeters();
 if(which==='retry'){assert.equal(writes,0);assert(S.pending);failWrite=false;S.flushMeters();assert(!S.pending);S.flushMeters();assert.equal(writes,1)}
 if(['bad','blank','missing','future','readError','changed','corruptWithLegacy'].includes(which)){
   assert(S.locked);assert.equal(writes,0);assert.equal(mem.get(key),before)
 }else{
   assert(!S.locked);assert.equal(JSON.parse(mem.get(which==='legacyOnly'?'old':key)).totalMeters,which==='noSave'?500:413000)
   if(which==='legacy')assert.equal(mem.get('old'),valid);
 }
 results[which]={passed:true,writes,locked:S.locked,warning:S.warning};
}
console.log(Object.keys(results).length,'passed');fs.writeFileSync('review17/guard-results.json',JSON.stringify(results,null,2));
