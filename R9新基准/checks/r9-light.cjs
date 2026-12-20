const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('source/LIGHTRAIN_VAULT1_R9.html','utf8');
const rowsCode=s.slice(s.indexOf('const lrSweepR9 ='),s.indexOf('\n}',s.indexOf('function lrSampleRowsR9('))+2);
const sample=new Function('LR_BR_LAMP_FIRST','LR_BR_LAMP_STEP',rowsCode+';return lrSampleRowsR9')(16.25,32.5);
let n=0,maxDelta=0;
for(const length of [160,335,614,1120,1800,2050,2317,2960]){
 for(const tunnel of [true,false]){
  const a=[];
  if(tunnel)for(let x=6;x<=length-6 && a.length<155;x+=Math.min(x,length-x)<32?8:16)a.unshift(length-x);
  else for(let x=16.25;x<=length-8;x+=32.5)a.push(x);
  const lead=tunnel?4:8,width=tunnel?11.8:22;
  let prev=0;
  for(let d=-30;d<length+30;d+=.05){
   const p=sample(d,tunnel?a:null,a.length,lead,width);
   assert(Number.isFinite(p.z)&&p.gain>=0&&p.gain<=1);
   maxDelta=Math.max(maxDelta,Math.abs(prev-p.gain));prev=p.gain;n++;
  }
  for(let x of a)assert.equal(sample(x-lead,tunnel?a:null,a.length,lead,width).gain,1);
 }
}
assert(maxDelta<.02);
console.log({samples:n,maxGainChangePer5cm:maxDelta});
for(const version of ['R8','R9']){
 const html=fs.readFileSync('source/LIGHTRAIN_VAULT1_'+version+'.html','utf8');
 const start=html.indexOf('  for (let i = 0; i < npcDynamicLights.length; i++) {',html.indexOf('function stepWorldAndTraffic('));
 const code=html.slice(start,html.indexOf('  // 真实外部光源驱动车内掠光反射',start));
 const fn=new Function('npcDynamicLights','_topNpcs','LIGHT_K','ENV',code);
 let count=0,prev=Infinity,at4,at26;
 for(let i=-1000;i<150;i++){
  const z=i/100;
  const item={position:{set(x,y,z){this.z=z}}};
  fn([item],[{position:{x:-2.2,z}}],Math.PI,{shelterFactor:0,nightFactor:1});
  if(i===-400)at4=[item.position.z,item.intensity];
  if(i===-260)at26=[item.position.z,item.intensity];
  if(item.position.z===prev&&item.intensity>0)count++;
  if(version==='R9'&&z>=-2.35)assert.equal(item.intensity,0);
  prev=item.position.z;
 }
 console.log(version,{at4,at26,stationaryLitSteps:count});
 if(version==='R9')assert.equal(count,0);
}
