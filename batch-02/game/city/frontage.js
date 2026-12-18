// All dimensions in this file are fictional level-design clearances, not highway regulations.
const LR_CITY_PORTALS=(()=>{
"use strict";
const set=[
  ["tunnel","in",22,62,97,132],["tunnel","out",22,56,87,120],
  ["bridge","in",40,82,116,155],["bridge","out",40,88,126,165]
];
const HEAVY=new Set(["fuel","supermarket","hospital","market","podium","office"]);
const mod=(v,n)=>(v%n+n)%n;
const WORD=['approach','departure'];
const params=(kind)=>set.filter(q=>q[0]===kind);
const outer=kind=>Math.max(...params(kind).map(q=>q[5]));
const intersects=(a,b,p,q)=>a<q&&p<b;
const hard=(span,side,zones)=>zones.some(z=>(z[2]&(side<0?1:2))&&intersects(span[0],span[1],z[0],z[1]));
function edges(items){
 const clean=new Map();
 for(const t of items??[]){
  if(!t||!Number.isFinite(t.start)||!Number.isFinite(t.end)||t.end<=t.start||!params(t.kind).length)continue;
  for(const [k,p,hold,pocket,calm,heavy] of params(t.kind)){
   const isOut=p==='out',z=isOut?t.end:t.start,dir=isOut?1:-1;
   const u={key:k+'-'+p,role:isOut?WORD[1]:WORD[0],z,dir,hold,pocket,calm,heavy,segmentEnd:t.end};
   clean.set(u.key+':'+z,u);
  }
 }
 return [...clean.values()].sort((a,b)=>a.z-b.z||a.key.localeCompare(b.key));
}
function intervals(list){
 return list.map(e=>[Math.min(e.z,e.z+e.dir*(e.heavy+(e.dir>0?288:0))),Math.max(e.z,e.z+e.dir*(e.heavy+(e.dir>0?288:0))),3,e.key+':'+e.z]);
}
function footprint(lane,primary){
 // The whole 24m leased frontage encompasses the verified roof/annex/wings
 // (not just building centre). Commercial vehicular gates also get an extra
 // 1.75m at both ends for taxi/forecourt approach markings.
 const m=HEAVY.has(primary)?1.75:0;
 return [lane*24-m,(lane+1)*24+m];
}
function distance(e,span){
 if(e.dir<0){
  if(span[0]>=e.z)return Infinity;
  return Math.max(0,e.z-span[1]);
 }
 if(span[1]<=e.z)return Infinity;
 return Math.max(0,span[0]-e.z);
}
function filter(list,span){
 let e0=null,d0=Infinity;
 for(const e of list){
  const d=distance(e,span);
  // Prevent two short adjoining ends from deleting one another; use the closest
  // applicable end and keep the stricter result on an equal distance.
  if(d<e.heavy&&(d<d0||d===d0&&e.heavy>e0.heavy)){e0=e;d0=d;}
 }
 return [e0,d0];
}
function prepare(list,lo,hi,zones,seed,hash,center){
 const target=new Map(),moved=[];
 for(const e of list)for(const side of [-1,1]){
  // A newly announced entrance must never relocate a building back into an already
  // published city block. Both ends may propose a move, but the only receiver
  // district is the city's normal road after this same segment's departure.
  const receiver=list.find(p=>p.dir===1&&p.z===e.segmentEnd&&p.key.split('-')[0]===e.key.split('-')[0]);
  if(!receiver)continue;
  const receiverLane=Math.ceil((receiver.z+receiver.heavy+1.75)/24);
  const outside=e.z+e.dir*e.heavy;
  const start=Math.floor(e.z/24),end=Math.floor(outside/24);
  const source=[];
  for(let lane=Math.min(start,end)-1;lane<=Math.max(start,end)+1;lane++){
   const t=LR_CITY_DISTRICTS.get(lane,side,seed,hash),span=footprint(lane,t.civicKind);
   if(!HEAVY.has(t.civicKind)||filter(list,span)[0]!==e
       ||hard([center(lane,side)-t.width*.5-.83,center(lane,side)+t.width*.5+.83],side,zones))continue;
   source.push({lane,type:t.civicKind});
  }
  source.sort((a,b)=>(a.lane-b.lane)*e.dir);
  for(const from of source){
   for(let n=0;n<11;n++){
    const lane=receiverLane+n,id=lane+':'+side,span=footprint(lane,from.type);
    if(distance(receiver,span)<receiver.heavy||
       hard(span,side,zones)||filter(list,span)[0]||target.has(id))continue;
    const dst=LR_CITY_DISTRICTS.get(lane,side,seed,hash);
    if(HEAVY.has(dst.civicKind))continue; // Never evict an existing busy frontage.
    const info={type:from.type,from:from.lane,side,edge:e.key,edgeZ:e.z,exitZ:receiver.z,lane};
    target.set(id,info);moved.push(info);break;
   }
  }
 }
 return {target,moved};
}
function place(list,lane,side,seed,hash,original,s,target){
 const receiver=target?.get(lane+':'+side);
 if(receiver)return {...LR_CITY_DISTRICTS.get(lane,side,seed,hash,receiver.type),relocated:receiver};
 const [e,d]=filter(list,footprint(lane,original.civicKind));
 if(!e)return original;
 if(d<e.pocket){
  return {...original,civicKind:'edge-'+e.key,portalRole:'pocket',portalKey:e.key,portalZ:e.z,
    variant:mod(lane+side,3),width:17.4,depth:1.6,front:16.02,height:2.22,
    accessKind:null,accessWidth:0,vehicleAccess:false};
 }
 const safety={portalRole:d<e.calm?'quiet':'recovery',portalKey:e.key,portalZ:e.z};
 if(d<e.calm||HEAVY.has(original.civicKind)){
  const types=e.key.startsWith('bridge')?(e.dir>0?['culture','inn','apartments']:['inn','apartments','culture'])
    :(e.dir>0?['inn','culture','apartments']:['culture','apartments','inn']);
  const p=LR_CITY_DISTRICTS.get(lane,side,seed,hash,types[mod(lane+side,3)]);
  return {...p,...safety,front:Math.max(18.7,p.front+1.18),height:Math.min(p.height,13.5),
    accessKind:null,accessWidth:0,vehicleAccess:false};
 }
 return {...original,...safety,accessKind:null,accessWidth:0,vehicleAccess:false};
}
function shell(l,emit){
 const br=l.portalKey.startsWith('bridge'),ex=l.portalKey.endsWith('-out');
 const v=l.variant, side=l.side;
 const p=(x,y,z,w,h,len,c)=>emit('wall',side*(x-.63),y,z,w,h,len,c);
 const granite=br?0x606d73:0x686b6b;
 const dark=br?0x344d4e:0x3f5050;
 const green=br?(ex?0x3f5a4d:0x476657):(ex?0x465c48:0x405951);
 if(br){
   // Short planted islands in the outer sidewalk service band, not over the
   // water/bridge base, and not an invented extension of the travel lane.
   p(16.88,.326,0,1.30,.209,15.9,granite);
   p(16.88,.49,ex?3.2:-3.2,1.11,.29,8.9,green);
   p(16.90,.65,ex?5.05:-5.05,.84,.28,3.42,dark);
   if(v!==1){p(16.92,.54,ex?-4.8:4.8,.53,.070,1.45,0x746651);p(16.91,.387,ex?-4.8:4.8,.30,.32,1.14,dark);}
 }else{
   p(16.75,.306,0,1.57,.170,16.1,granite);
   p(16.58,.395,0,.32,.047,15.62,dark); // side drain cap on planter, not over the tactile paving
   p(17.06,.515,ex?-3.1:3.1,.75,.285,9.3,green);
   if(v===0){
     p(16.86,1.19,ex?4:-4,1.40,1.60,2.21,granite);
     p(16.86,2.05,ex?4:-4,1.56,.155,2.42,dark);
   }
 }
}
function detail(l,emit){
 const br=l.portalKey.startsWith('bridge'),side=l.side;
 if(l.variant===1)emit('wall',side*16.22,.630,l.portalKey.endsWith('-out')?-1.1:1.1,.90,.290,4.2,br?0x56684d:0x4e6248);
 if(!br&&l.variant===0){
  const z=l.portalKey.endsWith('-out')?4:-4;
  emit('wall',side*15.499,1.18,z,.035,1.41,.65,0x354953);
 }
}
return Object.freeze({edges,intervals,footprint,hard,filter,prepare,place,shell,detail,outer,HEAVY});
})();
