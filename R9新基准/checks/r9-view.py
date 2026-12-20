import os
os.environ["VK_ICD_FILENAMES"]="/usr/lib/chromium/vk_swiftshader_icd.json"
from playwright.sync_api import sync_playwright
import pathlib, sys, json, zipfile, time
pathlib.Path("scratch/r9").mkdir(parents=True,exist_ok=True)
source=pathlib.Path('release/LIGHTRAIN_VAULT1_'+sys.argv[1]+'.html')
args=['--enable-unsafe-webgpu','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-gpu-watchdog','--js-flags=--random-seed=37971','--use-vulkan=swiftshader','--enable-features=Vulkan','--disable-vulkan-surface']
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=args)
 p=b.new_page(viewport={'width':536,'height':246})
 errs=[]
 p.on('pageerror',lambda x:errs.append(str(x)[:200]))
 p.on('console',lambda x:errs.append(x.text[:175]) if x.type=='error' else None)
 data=source.read_text()
 import hashlib
 print(source.name,hashlib.sha256(data.encode()).hexdigest())
 p.route('**/*',lambda r:r.fulfill(body=data.encode(),content_type='text/html; charset=utf-8') if r.request.resource_type=='document' else r.abort())
 try:
  p.add_init_script('''localStorage.setItem("lightrain.c21.vault1.trial",JSON.stringify({version:2,trips:3,totalMeters:55361,phoneModel:"obsidian18",weatherMode:"storm",aebLevel:2}))''')
  data=data.replace('requestAnimationFrame(loop)', 'void 0')
  p.goto('http://localhost/?seed=42',timeout=210000)
  e=p.evaluate
  boot=e("""async()=>{let until=performance.now()+360000,button=document.getElementById("btn-start")
  while(button.disabled && document.getElementById("app").dataset.ui1Boot!=='error' && performance.now()<until)await new Promise(r=>setTimeout(r,8))
  let rect=button.getBoundingClientRect()
  return [rect.x+rect.width/2,rect.y+rect.height/2,button.disabled,LIGHTRAIN_REF_RENDER.report().phase,LIGHTRAIN_G6.report().lastError]}""")
  print('Start',boot)
  print('warm',e("[LR_G6.summary(),tunnelObj.styleIdx,tunnelObj.glassVaultMat.setupLightingModel===lrWarmClone(tunnelObj.glassVaultMat).setupLightingModel]"))
  dev='DEV' in source.name
  assert e('typeof LR_DIAG1!=="undefined"')==dev
  assert e('!!document.getElementById("diag-trigger")')==dev
  assert e('!!document.getElementById("lr-diag1-marker")')==dev
  assert not boot[2] and not boot[4]
  import base64
  print(e("""()=>{window.requestAnimationFrame=()=>0;return [camera.rotation.toArray(),camera.position.toArray(),renderer.domElement.width,renderer.domElement.height,STATE.ambientMode,STATE.ambBright,renderer.toneMappingExposure,!!cabinTint]}"""))
  p.wait_for_timeout(300)
  for label,yaw,pitch,mode,hb,oc in [('front',0,-.12,2,False,-85),('dark',0,-.12,0,False,-85),('high',0,-.12,2,True,-85),('pass',.42,-.18,2,False,-4),('left',.85,-.23,2,False,-2.6)]:
   pic,stats=e("""([yaw,pitch,mode,hb,oc])=>{
    Object.assign(STATE,{lightMode:mode,highBeam:hb});
    oncomingPool[0].position.z=oc;
    update(0,1);renderGlassRainHeightmaps();
    camera.rotation.set(pitch,yaw,0,'YXZ');camera.updateMatrixWorld();
    renderer.setRenderTarget(null);renderer.render(scene,camera);
    return [renderer.domElement.toDataURL().split(',')[1],[STATE.carZ,oncomingPool[0].position.z,...npcDynamicLights.map(l=>[l.position.z,l.intensity]),leftHeadlight.intensity,rightHeadlight.intensity]]
   }""",[yaw,pitch,mode,hb,oc])
   pathlib.Path('scratch/r9/'+sys.argv[1]+label+'.png').write_bytes(base64.b64decode(pic))
   print(label,len(pic),stats,errs[:2])
  print('errors',errs[:5])
  assert not errs
 finally:
  b.close()
