const fs=require('fs'), assert=require('assert').strict;
const src=fs.readFileSync('src/quality.js','utf8');
function fresh(cap=2.25,initial=cap){
 const [Q,G]=Function('const FAST_DPR=true,NO_TUNNEL_GATE=false;'+src+';return [C18Q,PERF_GATE]')();
 let v=initial,t=0;const actions=[];
 G.register('test',()=>actions.push(['off',t]),()=>actions.push(['on',t]));
 return {Q,G,actions,get v(){return v},step(dt,n=1,inTun=false){
   for(let j=0;j<n;j++){t+=dt;const next=Q.step(dt,v,cap,inTun);
    if(v!==next) actions.push([Q.reason,Math.round(t),v,next]);
    v=next;assert.ok(v>=Math.min(1.25,cap)&&v<=cap)}
 }};
}
const a=fresh();a.step(16.66,240);a.step(83);a.step(16.66,1200,true);a.step(16.66,1200);assert.equal(a.actions.length,0);
const b=fresh();b.step(16.67,60,true);b.step(33.3,128);assert.equal(b.G.degraded,true);assert.equal(b.v,2.05);b.step(16.67,480);assert.equal(b.G.degraded,false);assert.equal(b.actions.length,3);
const c=fresh();c.step(16.67,150,true);c.step(33.3,3000);assert.equal(c.v,1.25);c.step(16.666,4800);assert.ok(c.v>1.25);assert.equal(c.G.degraded,false);
const d=fresh(1);d.step(33.3,900);assert.equal(d.v,1);
const e=fresh();e.step(19.7,200);assert.equal(e.v,2.05);e.step(19.7,600);assert.equal(e.v,2.05);e.Q.resetSample();assert.equal(e.Q.frames,0);assert.ok(e.Q.cool>0);
const f=fresh();f.step(16.666,60,true);f.step(16.67,600);f.step(33.3,180);assert.equal(f.G.degraded,false);
const g=fresh();g.step(33.33,100,true);g.Q.resetSample();g.step(16.6,180);assert.equal(g.G.degraded,false);
console.log('policy tests passed',JSON.stringify(b.actions));
for(const path of process.argv.slice(2)){
 const obj=JSON.parse(fs.readFileSync(path)), r=fresh(2.25,2.05);
 // Start of scoring. Approximate remaining cooldown after warm-up using the first recorded snapshot.
 r.Q.cool=obj.snapshots[0].cooldown;r.Q.since=45-r.Q.cool;
 for(const fr of obj.frames)r.step(fr[2],1,(fr[0]%4)===1);
 console.log('trace only',obj.clockISO,r.actions);
}
