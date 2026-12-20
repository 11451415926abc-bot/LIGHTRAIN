from playwright.sync_api import sync_playwright
from pathlib import Path
import base64
out=Path('scratch/r7')
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--disable-gpu'])
 p=b.new_page()
 p.route('**/*',lambda r:r.fulfill(body=body,content_type='text/html; charset=utf-8') if r.request.resource_type=='document' else r.abort())
 for rev in ('R6','R7','R7_DEV'):
  body=Path('release/LIGHTRAIN_VAULT1_'+rev+'.html').read_bytes()
  p.goto('http://localhost/?seed=42')
  p.wait_for_function("typeof STORAGE!=='undefined'&&!STORAGE.locked",polling=20)
  vals=p.evaluate("""async()=>{
   clusterCanvas=document.createElement('canvas');clusterCanvas.width=1024;clusterCanvas.height=512;
   clusterCtx=clusterCanvas.getContext('2d',{willReadFrequently:true});clusterTex={};
   const hashes=[],images=[];
   for(let i=0;i<6;i++){
    Object.assign(STATE,{ambientMode:i%5,sportMode:i===5,clockMins:1328,speed:[128,0,65,98,0,219][i],
     currentGear:[5,1,3,4,1,6][i],handbrakeOn:i===1,autoHoldActive:i===4,turnSignal:i===2?2:0,
     blinkerOn:true,cruiseOn:i===3,cruiseTarget:98,carZ:224.6,rpm:2800});
    INPUT.brake=i===2;
    for (const night of [false,true,false]){
     STATE.nightPanelOn=night;updateClusterTexture();
     const pixels=clusterCtx.getImageData(0,0,1024,512).data;
     hashes.push(Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',pixels))).join('.'));
     if(night)images.push(clusterCanvas.toDataURL().split(',')[1]);
    }
   }
   return {hashes,images}
  }""")
  h=vals['hashes']
  assert h[::3]==h[2::3]
  if rev=='R6':ref=h
  else:
   assert ref[::3]==h[::3]
   if rev=='R7':r7=h
   else:assert r7==h
  for i,img in enumerate(vals['images']): (out/(rev+str(i)+'.png')).write_bytes(base64.b64decode(img))
  print(rev,'panel pass')
  if rev=='R6':continue
  p.wait_for_function('!!window.THREE',timeout=20000)
  print(p.evaluate("""()=>{
   ambientWarmMat=new THREE.MeshBasicMaterial(); ambientSpillMat=ambientWarmMat.clone();
   footwellGlowMat=ambientWarmMat.clone(); domeLensMat=ambientWarmMat.clone();
   const u=CABIN_SHADER_UNIFORMS;
   const read=()=>[...ambientWarmMat.color,...ambientSpillMat.color,...footwellGlowMat.color,...domeLensMat.color,u.uAmbR.value,u.uAmbG.value,u.uAmbB.value,u.uDomeStr.value];
   const eq=(a,b)=>a.every((v,i)=>Math.abs(v-b[i])<1e-10);
   let n=0;
   for (const sportMode of [false,true])for(let ambientMode=0;ambientMode<5;ambientMode++)for(let ambBright=0;ambBright<3;ambBright++)for(const domeLightOn of [true,false]){
    Object.assign(STATE,{ambientMode,sportMode,ambBright,domeLightOn});
    const start=read();applyCabinLighting();
    if(n&&!eq(start,read()))throw Error('jump');
    stepCabinTint(0.18);const mid=read();stepCabinTint(0.18);
    const end=read();
    if(n&&!eq(mid,start.map((v,i)=>(v+end[i])/2)))throw Error('mid');
    const hex=sportMode?0xf87171:AMBIENT_THEMES[ambientMode].hex,off=!sportMode&&ambientMode===4;
    const col=new THREE.Color(hex);
    if(!eq(end,[...col.clone().multiplyScalar(off?1:[0.5,1,1.48][ambBright]),...col,...col,...new THREE.Color(domeLightOn?0xffe4b8:(off?0x2a2f3a:0x5c4f3c)),(hex>>16)/255,((hex>>8)&255)/255,(hex&255)/255,+domeLightOn]))throw Error('end');
    n++;
   }
   for(let i=0;i<20;i++){const a=read();aimCabinTint(i%2?0xff0000:0x0000ff,1,0xffffff);if(!eq(a,read()))throw Error('interrupt');stepCabinTint(0.05)}
   return n+' tint combinations + 20 interruptions pass'
  }"""))
 b.close()
