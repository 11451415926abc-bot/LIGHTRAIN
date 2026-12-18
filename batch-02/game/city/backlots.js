// All coordinates m; +u is away from road, local z is the existing lot Z.
// No shaders, buildings traversal, random calls, shadows or light anchors.
const LR_CITY_BACKLOTS=(()=>{
  "use strict";
  const LIMITS=Object.freeze({base:1,shell:7,detail:10,z:10.6});
  const STONE=[0x4c5554,0x535953,0x535d62];
  const WALL=[0x606463,0x6b7164,0x64717a];
  const PALE=[0x777d72,0x828574,0x74838b];
  const DARK=[0x303a3d,0x3a4944,0x3d4953];
  const ROOF=[0x414b51,0x54605a,0x45545d];
  const OLD_DAMP_FOOT=[0x4e5350,0x4b514e,0x4d544e];
  const CIVIC_SILL=[0x767b76,0x797c70,0x727d78];
  const SERVICE_KERB=[0x59666a,0x596168,0x546269];
  // Shared city finish (encoded in the existing instance colour): 0 plain,
  // 1 masonry, 2 plaster, 3 concrete, 5 metal, 6 dark glass, 7 wet footing.
  const finishOf=(g,col)=>col===WALL[g]?[1,2,3][g]:col===PALE[g]?[2,3,3][g]:0;
  function design(lot){
    if(lot.portalRole||lot.vehicleAccess||lot.siteKind||lot.stationReserved||
       ["fuel","fuel-buffer","hospital","industry","industrial","factory"].includes(lot.civicKind))return null;
    if(lot.side!==-1&&lot.side!==1||![lot.front,lot.depth,lot.width,lot.s].every(Number.isFinite))return null;
    if(lot.front<15||lot.depth<=0||lot.width<=0)return null;
    const group=lot.district==="business"?2:lot.district==="civic"?1:0;
    const n=Math.floor(lot.s/24);
    const a=(n^Math.floor(n/4294967296)^lot.side*443^Math.trunc(lot.tone||0)*37)>>>0;
    const flip=(a&1)?1:-1;
    const q=((Math.imul(a^247,0x45d9f3b)>>>29)/7);
    // Pull the same varied rear structures forward by 2.12m, not a new wall.
    // All tall pieces start well after b; check against actual front models.
    const b=lot.front+lot.depth+(lot.stationNeighbor?.82:-1.30);
    const low=lot.width*.5+.22;
    return {group,flip,q,b,low,side:lot.side};
  }
  function base(lot,emit){
    const d=design(lot);
    if(!d)return;
    // Use the absolute parcel centre, not the facade's seeded position.
    // Ordinary neighbouring parcels touch at exactly the same z boundary;
    // omitted facility/bridge/tunnel parcels never receive stray paving.
    const cellCentre=(Math.floor(lot.s/24)+.5)*24;
    const minX=17.9,maxX=54.0;
    emit("wall",d.side*(minX+maxX)*.5,.067,lot.s-cellCentre,
      maxX-minX,.134,24,[0x414747,0x434b47,0x424b50][d.group],0);
  }
  function shell(lot,emit){
    const d=design(lot);
    if(!d)return;
    const {group:g,flip:f,q,b,low,side}=d;
    const wall=(u,y,z,w,h,len,col,rz=0,finish=finishOf(g,col))=>emit("wall",side*u,y,f*z,w,h,len,col,side*rz,finish);
    // Leave the real sidewalk untouched. The strip is only legal when the
    // allocated width leaves a genuine clear opening inside this lot.
    if(low<=9.92){
      const mid=(low+10.50)*.5, west=17.94,east=b+2.76;
      wall((west+east)*.5,.099,mid,east-west,.192,10.50-low,STONE[g]);
    }
    wall(b+5.12,.096,.03,10.24,.19,20.94,STONE[g]);
    const H=g===0?4.45+.74*q:g===1?6.0+1.14*q:6.46+1.0*q;
    if(g===0){
      // Qing-brick grain: partially concealed low rear wing and two tile
      // roof planes across x. The gate is omitted between -1.75 and +2.1.
      wall(b+7.98,.14+H/2,-1.19,4.28,H,12.6,WALL[g]);
      wall(b+6.90,H+.37,-1.19,2.49,.18,12.92,ROOF[g],.19);
      wall(b+9.05,H+.37,-1.19,2.49,.18,12.92,ROOF[g],-.19);
      wall(b+2.60,.69,-5.13,.26,1.18,6.76,WALL[g]);
      wall(b+2.60,.69,5.60,.26,1.18,7.00,WALL[g]);
    }else if(g===1){
      // Community compound: open court, shallow garden in the front half and
      // setback second floor toward one end instead of another tall front slab.
      wall(b+7.95,.14+H*.37,-.87,4.14,H*.74,14.10,WALL[g]);
      wall(b+8.87,.14+H*.87,-2.02,2.60,H*.26,10.43,PALE[g],0,2);
      wall(b+8.87,.22+H,-2.02,2.79,.15,10.60,ROOF[g]);
      wall(b+2.79,.60,-5.63,.25,1.0,6.13,WALL[g]);
      wall(b+2.79,.60,4.97,.25,1.0,5.95,WALL[g]);
    }else{
      // Service yard: setback long rear wing, perpendicular loading canopy,
      // shallow short boundary walls on either side of a true opening.
      wall(b+8.12,.14+H/2,-.38,3.98,H,12.50,WALL[g]);
      wall(b+8.13,.20+H,-.38,4.08,.18,12.70,ROOF[g]);
      wall(b+5.85,2.71,-5.4,2.88,.18,3.68,ROOF[g]);
      wall(b+2.36,.52,-6.22,.24,.84,4.72,WALL[g]);
      wall(b+2.36,.52,5.64,.24,.84,5.46,WALL[g]);
    }
  }
  function detail(lot,emit){
    const d=design(lot);
    if(!d)return;
    const {group:g,flip:f,q,b,side}=d;
    const wall=(u,y,z,w,h,len,col,finish=finishOf(g,col))=>emit("wall",side*u,y,f*z,w,h,len,col,0,finish);
    if(g===0){
      // A brick entry, lapped lintels and a split timber shutter: the surfaces
      // sit on three real depth planes and leave the old gate opening intact.
      for(const z of [-1.63,1.98]){
        wall(b+2.59,1.08,z,.34,1.94,.31,PALE[g]);
        wall(b+2.585,2.03,z,.46,.16,.48,ROOF[g]);
      }
      wall(b+5.801,1.96,-.55,.086,1.25,2.01,DARK[g],6);
      for(const z of [-1.23,.13])wall(b+5.738,1.96,z,.083,1.13,.48,ROOF[g]);
      // Replace the little freestanding stripe with an 11cm projecting, wet
      // lime-mortar kick course. It meets the rear wing, not the gate threshold.
      wall(b+5.790,.407,.06,.126,.546,3.44,OLD_DAMP_FOOT[Math.floor(q*2.99)],7);
    }else if(g===1){
      // Cultivated courtyard, with a low planted edge and a small back
      // entrance landing. Three actual step depths replace the flat marks.
      for(const z of [-2.31,1.84])wall(b+2.79,.95,z,.30,1.69,.40,PALE[g]);
      wall(b+4.67,.349,-6.62,2.45,.30,4.24,PALE[g]);
      wall(b+4.68,.572,-6.71,1.94,.44,3.60,0x475a48);
      for(let i=0;i<3;i++)wall(b+[5.16,5.39,5.64][i],.14+(.14+.11*i)*.5,1.34,.48+.01*i,.14+.11*i,1.38,PALE[g]);
      wall(b+5.847,1.43,1.34,.09,1.88,1.21,DARK[g],5);
      const windowY=2.44+q*.4;
      wall(b+5.847,windowY,-4.95,.09,.92,1.23,DARK[g],6);
      // The former duplicate pane becomes a real board under the remaining
      // opening. Its rear half beds into the render and its lip stands out.
      wall(b+5.855,windowY-.492,-4.95,.20,.09,1.36,CIVIC_SILL[Math.floor(q*2.99)],3);
    }else{
      // Loading wing: a recessed-looking door plane, projecting head
      // and real bumper guides, under the existing offset loading canopy.
      wall(b+6.090,1.40,-3.68,.087,2.40,2.46,DARK[g],5);
      wall(b+5.995,2.65,-3.68,.19,.16,2.48,ROOF[g],5);
      for(const z of [-4.91,-2.45])wall(b+6.012,1.42,z,.15,2.44,.105,PALE[g],5);
      wall(b+4.49,1.38,-6.95,.20,2.49,.23,PALE[g]);
      // Swap one painted guide for a wet concrete sacrificial pad against
      // the rear wall. It sits outside the shutters and clear of the gate.
      wall(b+6.055,.318,1.70,.34,.262,1.16,SERVICE_KERB[Math.floor(q*2.99)],7);
      wall(b+4.65,.225,4.5,1.50,.086,.14,PALE[g],0);
      for(const z of [-3.53,2.53])wall(b+2.36,.65,z,.28,1.11,.31,PALE[g]);
    }
  }
  return Object.freeze({base,shell,detail,LIMITS});
})();
