const fs=require('node:fs'),assert=require('node:assert/strict');
const file=fs.readdirSync('.').find(n=>n.endsWith('性能试跑版.html'));
const s=fs.readFileSync(file,'utf8');
const st=s.slice(s.indexOf('const SAVE_KEY_V49 ='),s.indexOf('\n};',s.indexOf('const STORAGE ='))+3);
function run(opts={}) {
 const keys={'lightrain.v49':JSON.stringify({version:2,trips:12,totalMeters:412500}),water_lightrain_v9_save:JSON.stringify({trips:9,totalMeters:100}),...opts.keys};
 const orig=JSON.stringify(keys);
 const localStorage={
  getItem(k){if(opts.noRead)throw Error();return keys[k]??null},
  setItem(k,v){assert.equal(k,'lightrain.c20.trial');if(opts.noWrite)throw Error();keys[k]=v}
 };
 const state={started:true,wheelOdoMeters:200,savedBaseZ:0};
 const v=Function('localStorage','STATE','UI','PHONE_MODELS','WEATHER_PRESETS','CONFIG',st+';return STORAGE')(localStorage,state,{toast(){}},[],{storm:true},{STORAGE_KEY:'water_lightrain_v9_save'});
 v.load();v.flushMeters();return {keys,v,orig}
}
const key='lightrain.c20.trial';
for (const o of [{noRead:true},{keys:{[key]:'{}'}},{keys:{'lightrain.v49':'{' }},{keys:{[key]:'{"trips":2,"totalMeters":102,"version":9}'}}]) {
 const r=run(o);assert.equal(r.v.locked,true);assert.equal(r.v.save(),false);assert.equal(JSON.stringify(r.keys),r.orig);
}
const a=run();assert.equal(a.v.data.totalMeters,412700);assert.equal(JSON.parse(a.keys[key]).trips,12);
assert.equal(JSON.parse(a.keys['lightrain.v49']).totalMeters,412500);
a.keys[key]='newer';assert.equal(a.v.save(),false);assert.equal(a.keys[key],'newer');
const opt={noWrite:true};const b=run(opt);assert.ok(b.v.pending&&!b.keys[key]);opt.noWrite=false;b.v.flushMeters();assert.equal(JSON.parse(b.keys[key]).totalMeters,412700);
const c=run({keys:{'lightrain.v49':null}});assert.equal(JSON.parse(c.keys[key]).trips,9);
const d=run({keys:{'lightrain.v49':null,water_lightrain_v9_save:null}});assert.equal(JSON.parse(d.keys[key]).totalMeters,200);
const e=run({keys:{[key]:'{"trips":1,"totalMeters":3333,"weatherMode":"storm"}'}});assert.equal(e.v.data.totalMeters,3533);assert.equal(e.v.data.weatherMode,'storm');
console.log('Save checks OK: read error, incomplete, corrupt, unknown version, read-only seed, conflict, retry, legacy, empty, trial precedence');
const old=JSON.stringify({version:2,trips:6,totalMeters:123456,weatherMode:'storm'});
const seeded=run({keys:{'lightrain.c18.trial':old}});
assert.equal(seeded.keys['lightrain.c18.trial'],old);assert.equal(JSON.parse(seeded.keys[key]).totalMeters,123656);
const conflict=run({keys:{'lightrain.c18.trial':old,[key]:'{"trips":7,"totalMeters":1,"version":2}'}});
assert.equal(JSON.parse(conflict.keys[key]).totalMeters,201);assert.equal(conflict.keys['lightrain.c18.trial'],old);
const bad=run({keys:{'lightrain.c18.trial':'not-json'}});assert.ok(bad.v.locked&&!bad.keys[key]);
console.log('C18 read-only seed with C20 precedence and corrupt input PASS');

const v19='lightrain.c19.trial';
const o19=JSON.stringify({version:2,trips:14,totalMeters:321123,weatherMode:'heavy'});
const q=run({keys:{[v19]:o19,'lightrain.c18.trial':old}});
assert.equal(q.keys[v19],o19);assert.equal(JSON.parse(q.keys[key]).totalMeters,321323);
assert.ok(run({keys:{[v19]:'bad'}}).v.locked);
console.log('C19 seed priority and read-only PASS');
