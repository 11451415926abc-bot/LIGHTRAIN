// One existing wall material; no textures or extra attributes. Per-instance
// finish is encoded in the last three fixed-point bits of linear blue.
const LR_CITY_GRAIN=(()=>{
"use strict";
const BASE=2048, N=8;
const SURFACE=Object.freeze({
  roughness:Object.freeze([.87,.95,.94,.96,.85,.60,.53,.86]),
  metalness:Object.freeze([.025,0,0,0,0,.40,0,0])
});
const finishes=Object.freeze({plain:0,brick:1,plaster:2,concrete:3,panel:4,metal:5,glass:6,sockle:7});
const kinds=Object.freeze({
  arcade:1,market:1,restaurant:1,inn:1,apartments:2,clinic:2,cafe:2,
  podium:3,supermarket:3,hospital:3,culture:3,office:4,convenience:4
});
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function encodeColor(color,id=0){
  const finish=Number.isFinite(id)?clamp(Math.trunc(id),0,7):0;
  // Centre of the class interval: robust across Float32 storage and interpolation
  // of a constant vertex colour. Maximum restored linear-colour error 1/4096.
  const base=Math.min(BASE,Math.max(0,Math.round(color.b*BASE)));
  color.b=(base+(finish+.5)/N)/BASE;
  return color;
}
function family(kind){return kinds[kind]??0;}
function install(THREE,T,mat){
  if(!mat?.isNodeMaterial||!T?.instanceColor||!T?.normalLocal||!T?.positionLocal||!T?.fwidth||
     !T?.diffuseColor||!T?.materialColor||typeof mat.setupDiffuseColor!=="function")
    throw new Error("LR grain needs the original r187 instanced city wall material");
  if(mat.userData.lrGrainInstalled)throw new Error("LR grain applied twice");
  mat.userData.lrGrainInstalled=true;
  const superDiffuse=mat.setupDiffuseColor;
  const cacheKey=mat.customProgramCacheKey;
  mat.customProgramCacheKey=function(){return cacheKey.call(this)+"|LR-city-grain-2";};
  const finishOf=()=>T.instanceColor.b.mul(BASE).fract().mul(N).floor();
  // Stock r187 MeshStandardNodeMaterial hooks. These use the identical finish
  // as diffuseColor and remain in the same pipeline and material instance.
  mat.roughnessNode=T.Fn(builder=>{
    if(!builder.object?.isInstancedMesh||!builder.object.instanceColor)return T.float(SURFACE.roughness[0]);
    const id=finishOf().toVar(),v=SURFACE.roughness;
    return id.equal(1).select(v[1],id.equal(2).select(v[2],id.equal(3).select(v[3],
      id.equal(4).select(v[4],id.equal(5).select(v[5],id.equal(6).select(v[6],id.equal(7).select(v[7],v[0])))))));
  })();
  mat.metalnessNode=T.Fn(builder=>{
    if(!builder.object?.isInstancedMesh||!builder.object.instanceColor)return T.float(SURFACE.metalness[0]);
    const id=finishOf(),v=SURFACE.metalness;
    return id.equal(5).select(v[5],id.equal(0).select(v[0],0));
  })();
  mat.setupDiffuseColor=function(builder){
    superDiffuse.call(this,builder);
    if(!builder.object?.isInstancedMesh||!builder.object.instanceColor)return;
    const src=T.instanceColor.b.mul(BASE).toVar();
    const finish=src.fract().mul(N).floor().toVar();
    const is=n=>finish.equal(n);
    const p=T.positionLocal, n=T.normalLocal.abs();
    // positionLocal has the instance transform but not the scrolling group
    // matrix. Tile world units are metres and cannot swim as the city rebases.
    const u=n.x.greaterThan(n.z).select(p.z,p.x).toVar();
    const v=n.y.greaterThan(.75).select(p.z,p.y).toVar();
    const footprint=T.fwidth(u).max(T.fwidth(v)).toVar();
    // Use footprint, not a global distance knee; grazing surfaces fade sooner.
    const fine=T.smoothstep(.014,.065,footprint).oneMinus().toVar();
    const masonry=T.smoothstep(.026,.105,footprint).oneMinus().toVar();
    const soft=T.smoothstep(.052,.21,footprint).oneMinus().toVar();
    const row=v.mul(14.285714).floor();
    const zLine=v.mul(14.285714).fract().sub(.5).abs();
    const xLine=u.mul(4.5454545).add(row.mod(2).mul(.5)).fract().sub(.5).abs();
    const seamT=zLine.smoothstep(.429,.481).max(xLine.smoothstep(.469,.493));
    const isSide=n.y.lessThan(.65).select(1,0);
    const cleanGranule=u.mul(129.04).add(v.mul(101.70)).sin()
      .mul(u.mul(78.28).sub(v.mul(148.90)).sin());
    const softGrain=u.mul(13.15).add(v.mul(18.34)).sin()
      .mul(u.mul(19.9).sub(v.mul(7.30)).sin());
    // Irregular 0.5–1 metre patches survive eye-level viewing better than
    // per-pixel speckle, and weak vertical runoff is kept near the plinth.
    const patchFade=T.smoothstep(.14,.42,footprint).oneMinus();
    const patch=u.mul(7.90).add(v.mul(4.70)).sin()
      .mul(u.mul(2.95).sub(v.mul(11.40)).sin()).mul(patchFade);
    const foot=T.smoothstep(.12,.36,v).mul(T.smoothstep(.62,2.35,v).oneMinus(),isSide);
    const runoff=u.mul(12.3).sin().mul(u.mul(7.7).add(v.mul(1.32)).sin())
      .mul(.019).mul(foot,soft);
    const panel=u.mul(.61728).fract().sub(.5).abs().smoothstep(.480,.497);
    const brush=v.mul(174.6).sin().mul(.019).mul(fine);
    // All derivatives above are outside per-instance conditionals (uniform
    // WGSL derivative evaluation). Selection below only weights scalar masks.
    let relief=is(1).select(seamT.mul(-.15).mul(masonry,isSide).add(softGrain.mul(.019).mul(soft)),T.float(0));
    relief=relief.add(is(2).select(cleanGranule.mul(.031).mul(fine).add(softGrain.mul(.018).mul(soft),patch.mul(.052),runoff),0));
    relief=relief.add(is(3).select(cleanGranule.mul(.025).mul(fine).add(softGrain.mul(.022).mul(soft),patch.mul(.041),runoff),0));
    relief=relief.add(is(4).select(panel.mul(-.049).mul(soft,isSide),0));
    relief=relief.add(is(5).select(brush,0));
    relief=relief.add(is(7).select(softGrain.mul(.035).mul(soft).sub(.045),0));
    // Class 6 is the pre-existing unlit opaque glass-like trim; don't add noise,
    // transparency or alternate shader to it. Emissive window material untouched.
    const decoded=T.materialColor.b.mul(src.floor().div(BASE));
    T.diffuseColor.b.assign(decoded);
    T.diffuseColor.rgb.mulAssign(relief.add(1));
  };
  return mat;
}
return Object.freeze({install,encodeColor,family,finishes,SURFACE});
})();
