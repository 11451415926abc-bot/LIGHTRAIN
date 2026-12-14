// C20. Reuse the original animated nodes. Group identical opaque leaf meshes only.
// Prepare in Scene.onBeforeRender once the renderer has updated the camera and
// world matrices. Original visibility is restored even if preparing/drawing fails.
const C20_DRAW=(()=>{
  const allowed=_urlParams.get('legacyC20')!=='1' && !P6_REQ;
  const groups=[], hidden=[], kinds={npc:0,person:0,facade:0};
  const api={enabled:allowed,failed:'',runs:0,mainSaved:0,mirrorSaved:0,view:0,
    source:0,setup,render,report,reset,personCache:allowed?new Map():null};
  let proj,frustum,old,active=false,mirror=false,hiddenCount=0;
  function reset(){api.mainSaved=0;api.mirrorSaved=0;api.view=0}
  function report(){return {enabled:api.enabled,failed:api.failed,groups:groups.length,byType:{...kinds},candidates:api.source,runs:api.runs}}
  function setup(){
    if(!api.enabled || groups.length)return;
    try{build()}catch(e){api.enabled=false;api.failed=String(e).slice(0,110)}
  }
  function build(){
    const table=new Map();
    proj=new THREE.Matrix4();frustum=new THREE.Frustum();
    function collect(roots,kind){
      for(const root of roots)root.traverse(o=>{
        if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||o.children.length||o.morphTargetInfluences||
           o.castShadow||o.receiveShadow||o.renderOrder||o.layers.mask!==1||!o.frustumCulled)return;
        const mat=o.material,geo=o.geometry;
        if(!mat||!geo||Array.isArray(mat)||mat.isNodeMaterial||mat.transparent||mat.opacity!==1||
           !mat.depthWrite||!mat.depthTest||mat.transmission||mat.alphaHash||mat.blending!==THREE.NormalBlending||
           !(mat.isMeshStandardMaterial||mat.isMeshPhongMaterial||mat.isMeshBasicMaterial)||
           mat.onBeforeCompile!==THREE.Material.prototype.onBeforeCompile||
           o.onBeforeRender!==THREE.Object3D.prototype.onBeforeRender||o.onAfterRender!==THREE.Object3D.prototype.onAfterRender)return;
        const k=kind+'/'+geo.id+'/'+mat.id;
        let row=table.get(k);
        if(!row){row={kind,geo,mat,items:[],primary:null,secondary:null};table.set(k,row)}
        row.items.push(o);
      });
    }
    collect(sameDirPool,'npc');collect(oncomingPool,'npc');
    collect(pedPool,'person');collect(buildingPool,'facade');
    for(const row of table.values()){
      const n=row.items.length;
      if(n<3)continue;
      const capacity=Math.max(16,2**Math.ceil(Math.log2(n)));
      // Separate GPU buffers for forward/rear views. Never write a main pass
      // transform into the mirrors' buffer. Matrices are copied only for kept leaves.
      const make=()=>{
        const inst=new THREE.InstancedMesh(row.geo,row.mat,capacity);
        inst.name='C20/'+row.kind;inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        inst.matrixAutoUpdate=false;inst.frustumCulled=false;inst.visible=false;inst.count=0;
        scene.add(inst);return inst;
      };
      row.primary=make();row.secondary=make();
      api.source+=n;kinds[row.kind]++;groups.push(row);
    }
    hidden.length=api.source;
  }
  function visible(o){
    while(o!==scene){
      if(!o||!o.visible)return false;
      o=o.parent;
    }
    return true;
  }
  function restore(){
    while(hiddenCount>0)hidden[--hiddenCount].visible=true;
    for(let j=0;j<groups.length;j++){
      const row=groups[j];(mirror?row.secondary:row.primary).visible=false;
    }
  }
  function prepare(r,s,cam,target){
    scene.onBeforeRender=old;
    old.call(scene,r,s,cam,target);
    try{
      proj.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
      frustum.setFromProjectionMatrix(proj,cam.coordinateSystem,cam.reversedDepth);
      let saved=0;
      for(let j=0;j<groups.length;j++){
        const row=groups[j],mesh=mirror?row.secondary:row.primary,mat=row.mat,a=row.items;
        if(!mat.visible||mat.transparent||!mat.depthWrite)continue;
        let n=0;
        for(let i=0;i<a.length;i++){
          const o=a[i];
          if(o.material!==mat||o.geometry!==row.geo||!visible(o)||o.layers.mask!==1||
             !o.frustumCulled||o.renderOrder||o.castShadow||o.receiveShadow)continue;
          if(o.matrixWorld.determinant()<=0)continue;
          if(o.intersectsFrustum(frustum))mesh.setMatrixAt(n++,o.matrixWorld);
          hidden[hiddenCount++]=o;o.visible=false;
        }
        mesh.count=n;
        if(n>0){mesh.instanceMatrix.needsUpdate=true;mesh.visible=true;saved+=n-1}
      }
      if(mirror)api.mirrorSaved+=saved;else api.mainSaved=saved;
      api.runs++;
    }catch(e){
      restore();api.enabled=false;api.failed=String(e).slice(0,110);
    }
  }
  function render(cam){
    if(cam!==camera)api.view=cam===MIRROR_RT.camL?1:cam===MIRROR_RT.camC?2:3;
    if(!api.enabled||!groups.length||active||DIAG.wireOn||cam.isArrayCamera||
       scene.overrideMaterial||cam.layers.mask!==1||scene.parent)return renderer.render(scene,cam);
    mirror=cam!==camera;
    old=scene.onBeforeRender;active=true;
    try{scene.onBeforeRender=prepare;return renderer.render(scene,cam)}
    finally{scene.onBeforeRender=old;restore();active=false}
  }
  return api;
})();
