// C19. Called only at pool construction. Same triangles, UVs and normals.
// The bevel generator emits one group per run, alternating between two opaque
// materials. Slots 0 and 2 are the very same dark trim. Only reorder the indices.
function c19TaxiGroups(g, mats) {
  if (!C19_BATCH || !P7_ON || g.index || mats[0]!==mats[2] || mats.some(m=>m.transparent || !m.depthWrite)) return;
  const slots=[[],[]];
  let end=0;
  for (const group of g.groups) {
    if (group.start!==end || group.count%3 || ![0,1,2].includes(group.materialIndex)) return;
    const list=slots[group.materialIndex===1?1:0];
    for(let i=0;i<group.count;i++) list.push(group.start+i);
    end+=group.count;
  }
  if(end!==g.attributes.position.count || slots.some(x=>!x.length)) return;
  C19_POOL.taxiBefore=g.groups.length;
  g.setIndex(slots[0].concat(slots[1]));
  g.clearGroups();
  g.addGroup(0,slots[0].length,0);
  g.addGroup(slots[0].length,slots[1].length,1);
  C19_POOL.taxiAfter=g.groups.length;
}
// Share only outputs from identical immutable inputs within the 14-car pool.
// Materials (including per-car paint), transforms, visibility and animation stay local.
function c19SharedMerge(cache,items) {
  const key=items.map(e=>e.geo.id+'/'+e.matrix.elements.join(',')).join('|');
  const g=cache.get(key);
  if(g){C19_POOL.hits++;return g}
  const made=mergeStaticGeos(items);
  if(made)cache.set(key,made);
  return made;
}
// Compact only plain, unlit, fixed RGB lamp faces. Preserve interpolated
// linear colour. Never touch halo, beam, spray, or player-facing signal logic.
function c19Lamps(root,items) {
  if(!C19_BATCH || items.length<2 || items.some(m=>!m || m.parent!==root || !m.visible ||
     m.renderOrder || !m.material.isMeshBasicMaterial || m.material.map || m.material.transparent ||
     m.material.vertexColors || !m.material.depthWrite || m.material.opacity!==1)) return;
  const N=SHARED.npc;
  const list=items.map(m=>{m.updateMatrix();return {geo:m.geometry,matrix:m.matrix}});
  const key=items.map(m=>m.geometry.id+'/'+m.material.id+'/'+m.matrix.elements.join(',')).join('|');
  let g=N.c19Faces.get(key);
  if(!g) {
    g=mergeStaticGeos(list);
    if(!g)return;
    const rgb=new Float32Array(g.attributes.position.count*3);
    let k=0;
    for(const m of items) {
      const count=m.geometry.index?.count ?? m.geometry.attributes.position.count;
      for(let j=0;j<count;j++,k+=3)m.material.color.toArray(rgb,k);
    }
    if(k!==rgb.length){g.dispose();return}
    g.setAttribute('color',new THREE.BufferAttribute(rgb,3));
    N.c19Faces.set(key,g);
  }
  if(!N.c19Mat) N.c19Mat=new THREE.MeshBasicMaterial({vertexColors:true});
  const mesh=new THREE.Mesh(g,N.c19Mat);
  mesh.matrixAutoUpdate=false;
  for(const item of items) root.remove(item);
  root.add(mesh);
  C19_POOL.faces+=items.length-1;
}
