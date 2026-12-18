// Original civic streetscape; dimensions here are envelopes relative to each allocated lot.
const LR_CIVIC_MODELS=(()=>{
"use strict";
const freeze=Object.freeze;
const KINDS=freeze(["convenience","supermarket","fuel","apartments","podium","office","hospital","restaurant","inn","clinic","cafe","market","arcade","culture"]);
const HEIGHTS=freeze([4.8,6.9,5.4,17.6,25.2,34.7,15.8,5.6,9.3,5.6,7.1,8.6,12.9,9.1]);
const LIMITS=freeze({structure:24,furnishing:96});
// Rain-night separation: masonry sits back in cool shadow; light and paint are localized at shop level.
const FAR=freeze([0x4d5b64,0x4a4743,0x546d73,0x534c47,0x414c57,0x364654,0x58676f,0x594540,0x5e524c,0x52615d,0x465653,0x4d5041,0x67564a,0x495965]);
const VAR=freeze([0x667780,0x494e5c,0x7a6858,0x64576b,0x586658,0x405669,0x6a7074]);
const INK=freeze([0x397366,0x62443b,0x4b6666,0x455762,0x3d6463,0x3f607e,0x52817e,0x7d483a,0x785249,0x387165,0x665843,0x5f653e,0x785847,0x406373]);
const WHITE=0xb7b6a7,DARK=0x2d373e,GLASS=0x344750,STEEL=0x596562;
const WARM=freeze([0xffcf8d,0xffbc79,0xe7ad72,0xffd6a2]);
const COLD=freeze([0xadd8d2,0xb4d0f0,0xc4d9cf,0x9dcad7]);
// Small shared batch surface IDs resolved after instance shading, not extra materials.
// Brick, plaster, concrete/stone, modern face, metal, dark glass, damp mineral footing.
const FINISH_FOR=freeze([2,4,4,3,4,4,3,1,2,2,2,3,1,2]);
const index=(v,n)=>((Math.trunc(v||0)%n)+n)%n;
function blend(a,b,t){
  const c=(s)=>Math.round(((a>>>s)&255)*(1-t)+((b>>>s)&255)*t);
  return (c(16)<<16)|(c(8)<<8)|c(0);
}
function model(lot,emit,limit){
  const k=index(lot.kind,KINDS.length),tone=index(lot.tone,VAR.length);
  const side=lot.side===-1?-1:1,w=lot.width,d=lot.depth;
  const h=Math.max(3.25,Math.min((lot.height||HEIGHTS[k]),HEIGHTS[k]*(k===2?1.18:1.30)));
  const masonry=blend(FAR[k],VAR[tone],lot.district==='oldtown'?.26:.32);
  const main=lot.district==='business'?blend(masonry,0x334957,.20):lot.district==='oldtown'?blend(masonry,0x695245,.12):masonry;
  const ink=INK[k],edge=blend(main,DARK,.49);
  const full=(k===3||k===4||k===5||k===6||k===8||k===10||k===12);
  const g=k===4?Math.min(5.40,h*.32):k===5?Math.min(5.0,h*.31):Math.min(h*.72, k===11?4.55:3.65);
  let count=0;
  const body=k===10&&lot.district==='oldtown'?1:FINISH_FOR[k];
  const box=(tag,x,y,z,dx,dy,dz,c,rz=0,finish)=>{
    if(++count>limit)throw new RangeError("civic lot exceeded description limit");
    if(!(dx>0&&dy>0&&dz>0))throw new RangeError("nonpositive civic box");
    const skin=tag==='window'?0:(finish??(c===GLASS?6:c===STEEL?5:body));
    emit(tag,side*(lot.front+x),y,z,dx,dy,dz,c,side*rz,skin);
  };
  const wall=(...args)=>box("wall",...args);
  const window=(...args)=>box("window",...args);
  return {k,tone,w,d,h,g,main,ink,edge,full,wall,window};
}
function structure(lot,emit){
  const {k,w,d,h,g,main,ink,edge,inset,wall}=model(lot,emit,LIMITS.structure);
  const volume=(front,deep,z,width,y0,y1,c,finish)=>wall(front+deep*.5,(y0+y1)*.5,z,deep,y1-y0,width,c,0,finish);
  const slab=(front,deep,z,width,y,thick,c,finish)=>wall(front+deep*.5,y,z,deep,thick,width,c,0,finish);
  const wings=(front,z,wid,y1)=>{for(const e of [-1,1])volume(front,1.62,z+e*(wid*.5-.24),.48,.06,y1,main);};
  const shell=(front,z,width,deep,top,over=.24)=>{const foot=Math.min(g,top-.45);
    volume(front+1.56,deep-1.56,z,width,.09,foot,edge);wings(front,z,width,foot);
    volume(front,deep,z,width,foot-.018,top,main);
    slab(front-over,deep+over+.12,z,width+.16,top+.101,.238,edge,3);
    // A low damp plinth beds into the actual recessed wall, below window sills.
    // Protect business driveways, real portals and front-gate parcels.
    if(!lot.portalRole&&!lot.vehicleAccess&&!lot.accessWidth)
      volume(front+1.45,.16,z,width*.975,.085,lot.district==='oldtown'?.39:.32,blend(edge,main,.22),7);
  };
  const awning=(front,z,width,y,over=1.45,colour=ink)=>slab(front-over,over+.32,z,width,y,.20,colour,5);
  const columns=(front,z,n,width,top)=>{
    for(let j=0;j<n;j++)volume(front,.44,z+(j-(n-1)*.5)*width/Math.max(1,n-1),.35,.08,top,main);
  };
  const style=(Math.floor((lot.s+12)/24)+lot.tone+k+31)%3;
  const v=(style+3)%3;
  const pitched=(f,fd,z,width,y,c,angle,bed)=>{
    // Boxed attic/gable base + deeper ridge beam, carried by the actual
    // crown below. Retain the roof pitch, volume and the two existing planes.
    // The low box reaches the eaves on both ends; the narrow raised attic
    // stays below both roof planes (never an opaque wall across the arcade).
    const riseAtQuarter=Math.tan(angle)*fd*.25;
    volume(f+.055,fd-.11,z,width*.975,bed,y+.012,edge,3);
    volume(f+fd*.225,fd*.55,z,width*.958,y-.012,y+riseAtQuarter*.79,main,3);
    // Two thin matching rigid roof planes, not stairs or pixel strips. The
    // seed changes actual pitch and parapet. Both pieces use the wall batch.
    const split=fd*.5,arm=split*.5,rise=Math.tan(angle)*arm;
    wall(f+arm,y+rise,z,split/Math.cos(angle)+.15,.16,width,c,angle);
    wall(f+3*arm,y+rise,z,split/Math.cos(angle)+.15,.16,width,c,-angle);
  };
  switch(k){
    case 0: { // Detached corner-shop mass, parapet and distinct boxed roof plant.
      shell(.4,0,w*.79,d*.76,h); awning(.40,0,w*.74,g,1.23);
      if(v===0)volume(2.5,d*.29,-w*.12,w*.25,h+.185,h+.72,edge);
      else if(v===1)volume(.65,d*.11,w*.18,w*.30,h+.07,h+.52,main);
      else slab(.40,1.82,0,w*.64,h+.24,.26,ink);
      break;
    }
    case 1: { // Flat wide supermarket and recessed loading annex.
      shell(.62,-w*.06,w*.86,d*.88,h); volume(d*.48,d*.50,w*.41,w*.16,.08,h*.60,edge);
      awning(.62,-w*.09,w*(v===1?.66:.77),g+.55,v===0?1.71:1.32);
      if(v===2)slab(.58,2.65,-w*.14,w*.58,h+.307,.246,edge);
      break;
    }
    case 2: { // Separate islands and a rear shop; the forecourt keeps both ends open.
      const canopy=3.92+Math.min(.90,Math.max(0,h-4.25)*.35);
      slab(-.35,d*.53,0,w*.72,canopy,.32,main);
      slab(-.42,.16,0,w*.72,canopy+.025,.21,ink);
      for(const z of [-w*.24,w*.24]){volume(1.08,.28,z,.26,.10,canopy-.12,STEEL);slab(.68,d*.28,z,w*.127,.15,.24,edge);}
      shell(d*.61,w*.04,w*.59,d*.36,h*.71,.12);break;
    }
    case 3: { // Open low podium, repeating shadowed balcony slabs and service core.
      shell(.56,0,w*.88,d*.95,h-.12); awning(.56,0,w*.82,g,1.18);
      for(let j=1;j<=4;j++){const y=g+(h-g)*j/5;
        // Break the repetitive strip-mall silhouette using shorter staggered apartments' balconies.
        const shift=v===1?(j%2?.14:-.13):v===2?(j%2?-.09:.08):0;
        slab(-.52,1.20,shift*w,w*(v===1?.53:v===2?.63:.72),y,.18,edge);
        if(v===2&&j%2===1)volume(-.58,1.19,w*.32,w*.06,y,y+1.3,main);
      }
      // Articulate the broad upper elevation into three occupied bays. Each
      // pilaster straddles the exact .56m wall face, and never covers a pane.
      const pierBase=g+.62,pierTop=h-.34;
      for(const z of [-w*.177,0,w*.177])
        volume(.385,.239,z,.32,pierBase,pierTop,blend(main,ink,.23),3);
      // Roof clerestory/service cap: preserve the full shell bounding height of
      // the existing rooftop plant, not an unrelated floating decorative strip.
      volume(d*.38,d*.34,-w*.28,w*.24,h-.08,h+.97,edge);
      volume(d*.41,d*.23,-w*.28,w*.28,h+.89,h+.97,blend(edge,ink,.19),5);
      break;
    }
    case 4: { // Three-part mixed-use commercial base, podium roof and a setback tower.
      const p=Math.min(h*.42,g+4.9);
      shell(.38,0,w*.94,d*.96,p);volume(1.60,d*.72,w*.045,w*.70,p+.20,h*.80,main);
      volume(2.40,d*.60,w*.04,w*.54,h*.80-.018,h,edge);
      // Keep the overhang nose, carry its soffit into the setback ground facade.
      slab(.38-1.56,3.17,0,w*.84,g-.20,.20,ink,5);break;
    }
    case 5: { // Corporate base, shadow seam and vertically expressed glazing.
      shell(.74,0,w*.92,d*.96,g+1.18);
      volume(1.35,d*.82,0,w*.77,g+1.18,h-.68,main);
      slab(1.30,d*.83,0,w*.80,h-.70,.16,edge);
      volume(d*.35,d*.36,0,w*.44,h-.68,h+.35,edge);
      awning(.74,0,w*.74,g+.28,1.22,STEEL);break;
    }
    case 6: { // Set-back hospital drop-off canopy, exposed column underside, 2 wings.
      shell(2.30,-w*.10,w*.71,d*.73,h);volume(3.2,d*.64,w*.36,w*.22,.09,h*.77,edge);
      awning(2.30,-w*.08,w*.68,g+.11,2.67,STEEL);
      columns(-.05,-w*.08,3,w*.55,g+.035);break;
    }
    case 7: { // Low restaurant with a broad rain hood and raised kitchen/service bay.
      shell(.45,0,w*.85,d*.85,h);awning(.45,0,w*.85,g+.18,1.68);
      if(v===0)volume(d*.52,d*.23,w*.25,w*.20,h+.12,h+.76,edge);
      else if(v===1)pitched(.30,d*.78,0,w*.84,h+.24,edge,.144,h+.070);
      else slab(.16,d*.40,-w*.12,w*.59,h+.22,.25,ink);
      break;
    }
    case 8: { // Setback inn, covered entry and low terrace roof.
      shell(.82,0,w*.81,d*.85,h*.86);volume(d*.29,d*.57,-w*.08,w*.57,h*.86,h,main);
      awning(.82,-w*.18,w*.48,g,1.57);
      // Two narrow stucco returns give the lower reception block a distinct,
      // deeper profile while seating into its real .82m wall; leave signage
      // at its already approved lower mounting height.
      for(const e of [-1,1])
        volume(.680,.230,e*w*.325,.24,g+.78,h*.86-.09,blend(main,ink,.25),2);
      slab(.45,1.45,w*.19,w*.32,g+.51,.20,edge);
      if(v!==1)pitched(d*.29,d*.54,-w*.08,w*.60,h+.17,edge,v===0?.169:.224,h-.10);
      break;
    }
    case 9: { // Street clinic and attached but distinct pharmacy wing.
      shell(.50,-w*.14,w*.53,d*.81,h);shell(1.04,w*.290,w*.29,d*.68,h*.86);
      awning(.50,-w*.08,w*(v===2?.57:.68),g-.16,v===1?1.50:1.23,STEEL);
      if(v===1)slab(.61,1.90,w*.29,w*.31,h*.86+.2,.26,edge);
      break;
    }
    case 10: { // Shopfront wraps the corner; recessed side threshold is open.
      shell(.56,-w*.06,w*.72,d*.79,h);
      awning(.56,-w*.03,w*.79,g-.08,1.50);
      slab(.44,3.05,w*.365,w*.15,g-.08,.20,ink);
      if(v!==2)pitched(.56,d*.76,-w*.06,w*.73,h+.17,edge,v===0?.139:.205,h+.065);
      break;
    }
    case 11: { // Open sides and multiple shallow pitched-roof steps over a market hall.
      volume(d*.57,d*.34,0,w*.92,.14,g,edge);
      // Four sculpted stalls tie window recesses to the market body. The
      // open colonnade/alleys stay open: each infill stops at its own bay.
      for(let i=0;i<4;i++){
        const z=(i-1.5)*w*.205;
        volume(2.057,d*.57+.20-2.057,z,w*.164,.12,g-.09,edge,3);
      }
      slab(.20,d*.77,0,w*.89,g,.27,main);
      volume(.86,d*.59,0,w*.78,g+.105,g+.58,main,3);
      slab(.82,d*.62,0,w*.83,g+.61,.22,ink);
      volume(1.57,d*.44,0,w*.704,g+.66,h-.39,main,3);
      slab(1.55,d*.45,0,w*.76,h-.43,.23,main);
      pitched(1.28,d*.50,0,w*.78,h-.25,edge,v===2?.20:.122,h-.49);
      columns(.26,0,4,w*.76,g-.12);break;
    }
    case 12: { // Cantonese shop houses with covered colonnade, three roof bays.
      volume(1.61,d*.78,0,w*.96,.09,g,edge);
      for(let j=-1;j<=1;j++) {const crown=h+(j===0?.22:-.25);
        volume(-.11+j*.12,d*.860,j*w*.309,w*.304,g-.018,crown,blend(main,VAR[index(j+1,7)],.28));
        slab(-.20+j*.12,d*.890,j*w*.309,w*.301,crown+.081,.198,edge);
        if((v===2&&j===0)||(v===1&&j===-1))pitched(.13,d*.76,j*w*.309,w*.307,crown+.26,edge,.126,crown+.095);
      }
      // Plastered bay borders give the row individual narrow shop-house
      // proportions. Start above plaques, and return through the stepped wall.
      for(const [bay,t] of [[-1,-.434],[-1,-.189],[0,0],[1,.189],[1,.434]]){
        const face=-.11+bay*.12;
        const crest=h+(bay===0?.22:-.25);
        volume(face-.114,.198,w*t,.23,g+.93,crest-.04,blend(main,ink,.24),2);
      }
      columns(-.23,0,4,w*.88,g);break;
    }
    case 13: { // Low neighborhood cultural center framing a small public forecourt.
      shell(1.50,0,w*.69,d*.80,h*.80);
      volume(2.2,d*.56,-w*.23,w*.33,h*.80,h,main);
      slab(-.48,2.84,0,w*.78,g+.33,.22,ink);
      columns(-.26,0,3,w*.70,g+.26);break;
    }
  }
}
function furnishing(lot,emit){
  const {k,tone,w,d,h,g,main,ink,edge,full,wall,window}=model(lot,emit,LIMITS.furnishing);
  const tint=(k===2||k===5||k===6||k===9?COLD:WARM)[(tone+k)%4];
  const front=[.40,.62,d*.61,.56,.38,.74,2.30,.45,.82,.50,.56,.20,1.61,1.50][k];
  const n=[3,4,3,3,4,4,4,3,3,4,3,4,4,3][k];
  const z0=[0,-.06,.04,0,0,0,-.10,0,0,-.07,-.06,0,0,0][k]*w;
  const width=[.75,.79,.55,.83,.88,.83,.68,.81,.76,.69,.67,.82,.86,.65][k]*w;
  const sign=(x,z,span,y,colour)=>{
    wall(x,y,z,.104,.42,span,colour);
    for(let i=0;i<3;i++){
      const sh=.042+.014*((i+k)%3);
      wall(x-.059,y+.045-((i+k)%3)*.015,z+span*(i-1)*.19,.022,sh,span*(i===1?.11:.16),WHITE);
    }
    wall(x-.061,y-.109,z,.023,.042,span*.65,blend(colour,WHITE,.46));
  };
  let brightest=null;
  let baysFront=front+.62;
  if(k===11)baysFront=1.95;
  if(k===12)baysFront=1.48;
  for(let i=0;i<n;i++){
    const q=(i+.5)/n,z=z0+(q-.5)*width,span=width/n*.78;
    const B=k===9&&i>=2?1.18:baysFront;
    const storefront=[0,1,6,7,8,9,10,11,12,13].includes(k);
    const lit=((tone*3+k+7*i)%9)<(storefront?(lot.light>.53?8:6):(lot.light>.53?5:3))||
      (i===1&&storefront);
    const y=Math.min(g-.61,k===2?2.05:2.19);
    // Recesses are 0.30–0.48m deep, each with real returns from the street:
    // no transparent extra material, no full-bay emissive rectangles.
    const recess=[.34,.32,.30,.27,.32,.29,.39,.45,.43,.36,.42,.35,.48,.39][k]
      +.028+(lot.district==='oldtown'?.044:lot.district==='civic'?.028:.012);
    const revealColor=blend(main,edge,.49);
    // Use the actual low-body face belonging to this bay, not a pane as
    // implicit structural backing. Clinic's third bay is still on the main
    // wing; only the last one meets the setback pharmacy wing.
    const support=k===11?2.057:k===12?1.61:k===9?(i===3?2.60:2.06):front+1.56;
    const back=Math.max(B+.119,support+.028),mouth=B+.119-recess;
    const returnX=(back+mouth)*.5;
    const revealDepth=back-mouth;
    const trim=[WHITE,STEEL,STEEL,edge,ink,STEEL,WHITE,ink,edge,WHITE,ink,STEEL,edge,ink][k];
    // The market stall face at x=2.057 must not mask the pane. Keep its
    // original rear plane (2.160) seated in the stall, but expose the front.
    wall(B+(k===11?.155:.16),y-.07,z,k===11?.110:.10,1.64,span,GLASS);
    for(const side of [-1,1])
      wall(returnX,y-.033,z+side*(span*.50-.030),revealDepth,1.66,.060,revealColor);
    wall(returnX,y+.812,z,revealDepth,.071,span,trim,0,k===5||k===4||k===10?5:3);
    if(lit){
      const face=B+.084;
      // A warm interior and a shadow line behind the existing mullion, not a fully glowing front wall.
      // Extrude rearward only: old street face and recorded light anchor
      // stay fixed; the inner panel now seats against the dark pane.
      // Keep the original front plane and rear seating. Increase only light area inside the aperture.
      const lightWidth=(k===11||k===12)?.64:storefront?.71:.54;
      window(face+.0145,y+.035,z-span*.13,.056,storefront?1.24:.94,span*lightWidth,tint);
      if(i===1&&storefront)wall(face-.23,y-.43,z+span*.18,.24,.11,span*.55,0x846f54);
      brightest={x:lot.side*(lot.front+face),s:lot.s-(z-span*.13),hex:tint};
      wall(B-.075,y-.39,z+span*.10,.25,.10,span*.76,STEEL);
    }
    wall(B-.023,y,z+span*.06,.11,1.62,.07,edge,0,5);
    wall(B-.09,y-.87,z,.56,.15,span*1.12,edge,0,3);
    if(k===12&&i%2===0)sign(front-.15,z,span*.85,g-.31,ink);
  }
  // Real atlas sign above is the only shop lettering. Use one existing metal
  // fascia feature, not five faux letter boxes, leaving budget for the plinth.
  if(k!==11&&k!==12)
    wall(k===2?-.52:front-.42,k===2?3.94:g-.29,z0,.104,.18,width*(k===1?.65:.49),ink,0,5);
  // Street-level silhouette marks keep the families readable without labels.
  // Width stays inside the already approved envelope; y is above eye level.
  const band=(x,y,z,depth,t,len,col)=>wall(x,y,z,depth,t,len,col);
  switch(k){
    case 0: // convenience store: nested light-coloured frieze above the glass
      band(front-.56,g+.13,z0,.13,.11,width*.80,WHITE);
      band(front-.59,g-.01,z0,.07,.066,width*.79,ink);
      break;
    case 1: // market-format supermarket: wide independently framed entrance
      band(front-.52,g+.28,z0,.095,.19,width*.82,STEEL);
      for(const v of [-1,1])band(front+.04,g-.39,z0+v*width*.32,.13,.68,.136,ink);
      break;
    case 2: // fallback fuel canopy: two edge strips, never a second light
      band(-.422,3.89+Math.min(.90,Math.max(0,h-4.25)*.35),0,.075,.068,width*.97,WHITE);
      band(-.422,4.03+Math.min(.90,Math.max(0,h-4.25)*.35),0,.075,.058,width*.97,STEEL);
      break;
    case 3: // residential plinth: two recessed mailbox plates
      for(const v of [-1,1])band(front+.14,1.52,v*width*.247,.088,.32,width*.105,STEEL);
      break;
    case 4: // mall podium: continuous fascia with a setback central return
      band(front-.60,g+.17,0,.12,.15,width*.92,STEEL);
      band(front-.68,g+.35,0,.09,.10,width*.62,ink);
      break;
    case 5: // office lobby: tall twin vestibule jamb ends
      for(const v of [-1,1])band(front+.105,2.39,v*width*.21,.18,1.56,.18,STEEL);
      break;
    case 6: // hospital: doubled drop-off canopy edge, no red emitter
      band(front-2.59,g+.13,z0,.18,.103,width*.94,WHITE);
      band(front-2.59,g-.008,z0,.18,.047,width*.93,STEEL);
      break;
    case 7: // restaurant: underside timber-like members across the hood
      for(let i=-2;i<=2;i++)band(front-.51,g+.031,i*width*.158,.94,.079,.092,edge);
      break;
    case 8: // inn: pale sill hood above recessed reception
      band(front-.46,g-.30,-w*.18,.31,.112,width*.47,WHITE);
      break;
    case 9: // clinic: slim clean partition line below the pharmacy canopy
      band(front-.79,g-.12,z0,.071,.105,width*.72,WHITE);
      break;
    case 10: // coffee shop: visible outer return at the corner
      band(front-.88,g-.17,-w*.03,.074,.086,width*.84,ink);
      band(1.99,g-.17,w*.365,2.60,.081,.09,ink);
      break;
    case 11: // produce market: short ventilation ribs at the open bays
      for(let i=-2;i<=2;i++)band(.31,g+.12,i*width*.149,.16,.09,width*.081,STEEL);
      break;
    case 12: // arcade: three tile bands echo the stepped roof divisions
      for(let i=-1;i<=1;i++){
        // Right bay facade steps back to .010. Preserve its street edge
        // (-.127) and extend the same strip into that wall to .030.
        band(i===1?-.0485:-.162+i*.09,g+.51,i*w*.309,i===1?.157:.11,.12,w*.219,ink);
      }
      break;
    case 13: // cultural centre: staggered low lintel modules above the portico
      for(let i=-1;i<=1;i++)band(-.425,g+.21,i*width*.246,.113,.13,width*.17,WHITE);
      break;
  }
  if(k===2){
    for(const z of [-w*.24,w*.24]){
      wall(1.89,.81,z,.44,1.35,.46,STEEL);
      window(1.642,1.12,z,.018,.24,.32,COLD[1]);
      wall(1.84,.55,z+.30,.14,.78,.08,DARK);
      wall(2.7,.11,z,d*.29,.047,w*.12,edge);
    }
  }
  if(k===6||k===9){ // Neutral first-aid mark, no trademark or emergency signal.
    const z=(k===6?w*.16:-w*.17);
    wall(front-.231,g+.27,z,.13,.77,.81,STEEL);
    wall(front-.310,g+.27,z,.025,.44,.11,WHITE);
    wall(front-.310,g+.27,z,.025,.11,.46,WHITE);
    if(k===6)for(const q of [-1,1])wall(.12,.13,q*w*.255,.85,.12,.38,edge);
  }
  if(k===10){ // Side glazing, mullions and sidewalk-facing sill.
    const corner=w*.303;
    for(let j=0;j<2;j++){
      const x=1.98+j*1.40;
      wall(x,2.14,corner,.98,1.22,.092,GLASS);
      wall(x+.43,2.11,corner,.076,1.45,.15,edge);
    }
    wall(2.63,1.32,corner,2.25,.12,.37,edge);
  }
  if(k===8||k===13){for(const z of [-w*.25,w*.25]){
    wall(front-.22,.44,z,.56,.13,w*.13,edge);wall(front+.05,.21,z,.27,.39,w*.13,main);
  }}
  if(full){
    const floors=Math.min(k===5?8:k===4?7:6,Math.max(1,Math.floor((h-g)/2.75)));
    const columns=k===5?5:4;
    for(let j=0;j<floors;j++){
      const y=g+.91+(j+.22)*Math.max(1.78,(h-g-2.0)/floors);
      if(y>h-.50)continue;
      // Setback plane follows the live shell tiers, not the original ground front.
      const faceX=k===5?(y>=g+1.18?1.35:.74):
        k===4?(y>=h*.80?2.40:y>=Math.min(h*.42,g+4.9)?1.60:.38):
        k===8&&y>=h*.86?d*.29:front;
      const px=faceX-.023;
      const windowSpan= w*((k===4&&y>h*.80)?.51:k===5?.66:k===12?.82:.70);
      for(let q=0;q<columns;q++){
        const z0=(q-(columns-1)*.5)*windowSpan/columns;
        // Arcade floors step forward/away between the three actual bays.
        // A pane on one generic x plane was hidden in the left bay and floated
        // before the right; keep a 6mm embedded contact with its exact facade.
        const z=k===12&&q>0&&q<columns-1?Math.sign(z0)*w*.090:z0;
        const arcadeBay=Math.max(-1,Math.min(1,Math.round(z/(.309*w))));
        const paneX=k===12?(-.11+.12*arcadeBay-.023):px;
        // A few windows belong to occupied rooms, not a uniformly lit checkerboard.
        const glow=(q*11+j*3+tone+k)%13<(k===8||k===12?4:3) && lot.light>.31;
        const hh=k===5?1.62:k===8?.76:1.06;
        const glazing=k===5?.66:k===4?.64:k===12?.59:k===8?.56:.61;
        (glow?window:wall)(paneX,y,z,.058,hh,windowSpan/columns*glazing,glow?tint:GLASS);
      }
      if(k===3||k===8){
        // Balustrade guard keeps its visual street edge; the sill/edge now
        // returns into the underlying occupied facade at this particular tier.
        const a=faceX-.525,b=faceX+.053;
        const railSpan=windowSpan*(k===8?.77:.84);
        wall((a+b)*.5,y-.50,0,b-a,.31,railSpan,edge);
      }else if(k===12){
        // Do not span three stepped bays with a sill floating in front.
        for(let bay=-1;bay<=1;bay++){
          const face=-.11+bay*.12,a=face-.25,b=face+.031;
          wall((a+b)*.5,y-.54,bay*w*.309,b-a,.15,w*.268,edge);
        }
      }
    }
    if(k===5)for(let q=0;q<6;q++){
      const top=h-.96, bottom=g+1.60;
      if(top>bottom+.1)wall(1.225,(top+bottom)*.5,(q-2.5)*w*.123,.22,top-bottom,.079,STEEL);
    }
  }
  // Physical backing sits behind the allocated atlas face. It shares the
  // same compact frontage mapping and existing wall batch, with no emitter.
  const plate=signPlacement(lot);
  wall(plate.dx+.063,plate.h,plate.relZ,.11,plate.height+.08,plate.w+.09,edge,0,5);
  const lantern=verticalPlacement(lot);
  if(lantern){
    const {dx,h,relZ,w:span,height,support}=lantern;
    const back=dx+.135;
    wall(dx+.069,h,relZ,.130,height+.05,span+.04,edge,0,5);
    for(const dir of [-1,1]){
      const end=support+.040;
      wall((back+end)*.5,h+dir*height*.326,relZ,end-back+.026,.082,.105,STEEL,0,5);
    }
  }
  return brightest;
}
function signPlacement(lot){
  const {k,w,h,g}=model(lot,()=>{},LIMITS.structure);
  // Each plane lies ahead of the corresponding slab/parapet. Low open structures
  // carry their plaque at the canopy edge instead of putting a sign in the drive.
  const style=((Math.floor((lot.s+12)/24)+lot.tone+k+31)%3+3)%3;
  // These overhang variants have their own physical leading edge. The same
  // backing plate still beds into the concrete even when the label moves.
  const dx=[-.855,style===0?-1.115:-.745,-.512,-.695,-1.228,-.535,-.432,-1.270,-.795,style===1?-1.032:-.762,-.965,.176,-.252,-.504][k];
  const y=[g,g+.55,3.92+Math.min(.90,Math.max(0,h-4.25)*.35),g,g-.20,g+.28,g+.11,g+.18,g,g-.16,g-.08,g,g+.238,g+.33][k];
  const span=[.56,.67,.42,.43,.56,.44,.47,.56,.43,.48,.48,.55,.30,.52][k]*w;
  return {dx,h:y,w:span,height:[.68,.76,.44,.50,.76,.63,.63,.72,.58,.62,.58,.60,.47,.62][k],relZ:(k===6?-.08:k===8?-.18:k===1?-.09:k===12?-.309:0)*w};
}
// Sparse upper-facade lettering. One orientation mirrors the primary boards.
// Two stub brackets bridge the real facade plane; no glowing plane spans an alley.
function verticalPlacement(lot){
  const {k,w,h,g}=model(lot,()=>{},LIMITS.structure);
  const seed=(Math.floor((lot.s+12)/24)+lot.tone*3+(lot.side===1?1:0));
  if((k!==8&&k!==10)||lot.portalRole||lot.vehicleAccess||seed%2!==0)return null;
  const support=k===8?.82:.56;
  const limit=k===8?h*.86:h;
  const low=g+.51, high=Math.min(limit-.24,low+2.78);
  const height=high-low;
  if(height<1.94||w<13.5)return null;
  return {dx:k===8?.204:-.065,h:(high+low)*.5,w:.96,height,relZ:w*(k===8?.365:-.370),support};
}
// Only non-access ordinary lots opt in. Use each prefab's actual solid
// envelope at eye height, not its declared width. Normalize the two eye
// edges to ±11.19m about the absolute parcel centre. Taller fascia/eaves
// lie within the separate 11.74m outer envelope; all primitive edges,
// sign faces and existing reflection anchors use the same monotone warp.
const closeEye=[
  [-.395,.395],[-.49,.49],null,[-.44,.44],[-.47,.47],[-.46,.46],null,
  [-.425,.425],[-.405,.405],[-.405,.435],[-.42,.30],null,[-.48,.48],null
];
const closeExt=[
  [-.3987,.3987],[-.4937,.49],null,[-.4437,.4437],[-.4737,.4737],[-.4637,.4637],null,
  [-.4287,.4287],[-.42,.4087],[-.42,.445],[-.425,.44],null,[-.48,.48],null
];
function closeMap(l){
  const eye=l.closeFrontageMask&&closeEye[l.kind], ext=eye&&closeExt[l.kind];
  if(!eye||!ext)return null;
  const bias=l.s-(Math.floor(l.s/24)+.5)*24;
  return z=>{
    const side=z<0?0:1,sign=side?1:-1;
    if(!(l.closeFrontageMask & (side?2:1)))return z;
    const a=Math.abs(eye[side]*l.width), b=Math.abs(ext[side]*l.width), u=Math.abs(z);
    const edge=11.19+sign*bias;
    const fringe=b-a;
    const t=u<=a?u/a*edge:
      edge+(u-a)*Math.min(edge/a,.55/Math.max(fringe,1e-6));
    return sign*t;
  };
}
const closeEmit=(emit,map)=>(tag,x,y,z,w,h,d,c,rz,finish)=>{
  const a=map(z-d*.5),b=map(z+d*.5);
  emit(tag,x,y,(a+b)*.5,w,h,b-a,c,rz,finish);
};
function closeShell(l,emit){const map=closeMap(l); structure(l,map?closeEmit(emit,map):emit);}
function closeDetail(l,emit){
  const map=closeMap(l),r=furnishing(l,map?closeEmit(emit,map):emit);
  return map&&r?{...r,s:l.s-map(l.s-r.s)}:r;
}
function closeSign(l){
  const r=signPlacement(l), map=closeMap(l);
  if(!map)return r;
  const a=map(r.relZ-r.w*.5),b=map(r.relZ+r.w*.5);
  return {...r,relZ:(a+b)*.5,w:b-a};
}
function closeVertical(l){
  const r=verticalPlacement(l),map=closeMap(l);
  if(!r||!map)return r;
  const a=map(r.relZ-r.w*.5),b=map(r.relZ+r.w*.5);
  return {...r,relZ:(a+b)*.5,w:b-a};
}
return freeze({structure:closeShell,furnishing:closeDetail,signPlacement:closeSign,verticalPlacement:closeVertical,KINDS,HEIGHTS,LIMITS});
})();
