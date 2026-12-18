/* Fictional LIGHTRAIN fuel forecourt, original scenery. No gameplay, lighting or shaders. */
const LR_CITY_FUEL_SITE=(()=>{
"use strict";
const COLOR={concrete:0x89908e,roof:0xc8cfcb,trim:0x34555a,steel:0x7d8c8b,ink:0x273737,
  room:0x6f7770,window:0x344b51,pump:0x93a99e,leaf:0x465a49,curb:0x5a6863,buffer:0x978550};
const freeze=Object.freeze;
function draw(l,emit){
 const side=l.side===-1?-1:1;
 return (x,y,z,w,h,d,c,rz=0)=>{
   const finish=c===COLOR.window?6:c===COLOR.trim||c===COLOR.steel||c===COLOR.pump||c===COLOR.ink?5:
     c===COLOR.room?3:c===COLOR.roof?4:0;
   emit('wall',side*x,y,z,w,h,d,c,side*rz,finish);
 };
}
function shell(l,emit){
 const b=draw(l,emit),c=COLOR;
 // One joined forecourt slab reaches the existing outer sidewalk, not the blind strip.
 b(31.85,.151,0,27.90,.152,66,c.concrete);
 // Full volumetric floating fascia, with two islands and four actual columns below.
 b(33,4.819,0,13.28,.342,26.44,c.roof);
 b(33,4.57,0,13.96,.17,27.2,c.trim);
 for(const x of [28.60,37.25])for(const z of [-10.2,10.2])
   b(x,2.4475,z,.30,4.44,.40,c.steel);
 for(const z of [-6.35,6.35])
   b(34.65,.303,z,1.84,.151,4.76,c.curb);
 // The shop's facade and doors face inward, behind rather than across the pumps.
 b(42.80,1.938,-17.60,5.70,3.42,13.6,c.room);
 b(42.73,3.763,-17.60,6.26,.24,14.02,c.roof);
 b(40.15,3.307,-17.60,1.11,.254,13.65,c.trim);
 // The forecourt is scenery only. Continue the front boundary into both side walls.
 for(const z of [-32.43,32.43])b(32.60,.481,z,26.0,.51,.52,c.curb);
 b(45.31,.503,0,.54,.55,65.03,c.curb);
 b(19.87,.565,0,.52,.70,65.0,c.curb);
}
function detail(l,emit){
 const b=draw(l,emit),c=COLOR;
 for(const z of [-6.35,6.35]){
   // A separate meter head over a narrow plinth, stepped displays, and
   // cheek guards. Same island centres and no emissive materials.
   b(34.65,.850,z,.54,.916,.81,c.pump);
   b(34.65,1.466,z,.73,.352,1.08,c.steel);
   for(const q of [-1,1]){
      b(34.65+q*.365,1.474,z,.016,.249,.54,c.ink);
      b(34.65+q*.376,1.484,z+.038,.012,.116,.31,c.window);
   }
   for(const q of [-1,1])
      b(34.65,.495,z+q*1.54,.085,.35,.085,c.buffer);
 }
 for(const z of [-22.05,-17.55,-13.05]){
    const entry=z===-17.55;
    b(39.932,1.742,z,.037,2.16,3.24,c.ink);
    b(39.906,entry?1.63:1.85,z,.024,entry?1.94:1.51,entry?1.56:2.91,c.window);
    if(entry)b(39.885,1.606,z,.041,1.89,.061,c.steel);
    else b(39.884,1.07,z,.061,.102,2.96,c.steel);
 }
 for(const z of [-31.60,31.60]){
    b(35.80,.242,z,18.4,.031,1.08,c.curb);
    for(const x of [29,35.8,42.2])
       b(x,.443,z,2.0,.38,.82,c.leaf);
 }
 for(const z of [-7,4,15,24])
   b(44.85,.364,z,.60,.25,5.3,c.leaf);
}
return freeze({shell,detail});
})();
if(typeof module==="object"&&module.exports)module.exports=LR_CITY_FUEL_SITE;
