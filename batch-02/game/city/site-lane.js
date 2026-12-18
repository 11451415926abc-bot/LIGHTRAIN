// A broad station is a reserved plot, not a random replacement for one shop.
const LR_CITY_SITE_LANE=(()=>{
"use strict";
const P=24,SPAN=120,CORE=72,sideOfTraffic=-1;
const mod=(x,n)=>(x%n+n)%n;
function study(lane,side,seed,hash,r){
  // Existing fare stops and lay-bys occupy the other side. Keep their approach
  // and all of the existing sidewalk in place; this scenery does not add a stop.
  if(side!==sideOfTraffic)return null;
  const block=Math.floor(lane/5),s=block*SPAN+SPAN*.5,epoch=Math.floor(block/5);
  if(mod(block,5)!==1+hash(seed,epoch,7121)%3)return null;
  const footprint=[s-SPAN*.5-1.75,s+SPAN*.5+1.75];
  if(LR_CITY_PORTALS.hard(footprint,side,r.zones)||LR_CITY_PORTALS.filter(r.portals,footprint)[0])return null;
  const anchor=5*block+2;
  for(let j=-2;j<=2;j++)if(LR_CITY_DISTRICTS.get(anchor+j,1,seed,hash).civicKind==='hospital')return null;
  // Also reject a hospital on either neighboring parcel outside the wooded inlet.
  if([-3,3].some(j=>LR_CITY_DISTRICTS.get(anchor+j,side,seed,hash).civicKind==='hospital'))return null;
  const offset=lane-anchor,kind=offset===0?'station':Math.abs(offset)===2?'buffer':'empty';
  return {kind,anchor,block,s,siteW:CORE,clearW:SPAN};
}
function buffer(l,emit){
 const x=l.side, z=l.siteOffset>0?-1:1;
 const box=(dx,y,t,w,h,d,c)=>emit('wall',x*dx,y,z*t,w,h,d,c);
 // A real empty separation on each end. Shrubs and low planted edges, not a
 // residential back wall adjacent to the canopy or another fictitious building.
 box(19.15,.124,0,2.46,.238,18.1,0x596368);
 box(20.05,.655,-.24,1.12,.410,14.0,0x435845);
 box(19.89,.456,0,1.36,.250,16.0,0x59645d);
 box(20.02,.89,4.4,.87,.380,4.45,0x4d684e);
}
return {study,buffer,SPAN,CORE};
})();
