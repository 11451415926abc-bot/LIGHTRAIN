import os
os.environ["VK_ICD_FILENAMES"]="/usr/lib/chromium/vk_swiftshader_icd.json"
from playwright.sync_api import sync_playwright
import pathlib, sys, json, zipfile, time
pathlib.Path("scratch/r9").mkdir(parents=True,exist_ok=True)
source=pathlib.Path('release/LIGHTRAIN_VAULT1_'+sys.argv[1]+'.html')
args=['--enable-unsafe-webgpu','--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-gpu-watchdog','--js-flags=--random-seed=37971','--use-vulkan=swiftshader','--enable-features=Vulkan','--disable-vulkan-surface']
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=args)
 p=b.new_page(viewport={'width':432,'height':216})
 errs=[]
 p.on('pageerror',lambda x:errs.append(str(x)[:200]))
 p.on('console',lambda x:errs.append(x.text[:175]) if x.type=='error' else None)
 data=source.read_text()
 import hashlib
 print(source.name,hashlib.sha256(data.encode()).hexdigest())
 p.route('**/*',lambda r:r.fulfill(body=data.encode(),content_type='text/html; charset=utf-8') if r.request.resource_type=='document' else r.abort())
 try:
  p.add_init_script('''localStorage.setItem("lightrain.c21.vault1.trial",JSON.stringify({version:2,trips:3,totalMeters:54321,phoneModel:"obsidian18",weatherMode:"storm",aebLevel:2}))''')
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
  assert e("APP_VERSION") == ('VAULT1-R9-DEV' if dev else 'VAULT1-R9')
  assert e('document.title.includes("R9")')
  p.mouse.click(boot[0],boot[1])
  p.keyboard.down('ArrowUp')
  print(e('[STATE.started,INPUT.gas,AUDIO.ctx?.state, LIGHTRAIN_REF_RENDER.report().phase]'))
  print("running",e("""async()=>{let until=performance.now()+65000;
    while(STATE.speed<1.5&&!STATE.contextLost&&performance.now()<until)await new Promise(r=>setTimeout(r,50));
    return [STATE.started,STATE.speed,STATE.carZ,STATE.contextLost,LIGHTRAIN_REF_RENDER.report().submit]}"""))
  p.keyboard.up('ArrowUp')
  p.keyboard.down('ArrowDown')
  print('braking',e("""async()=>{let until=performance.now()+50000;
    while(STATE.speed>0&&!STATE.contextLost&&performance.now()<until)await new Promise(r=>setTimeout(r,50));
    return [STATE.speed,INPUT.brake,STATE.contextLost,STATE.carZ]}"""))
  p.keyboard.up('ArrowDown')
  assert e('STATE.started && !STATE.contextLost && STATE.carZ>0 && STATE.speed===0 && !DIAG.nanTripped && DIAG.errCount===0')
  if dev:
   p.locator('#diag-trigger').click(timeout=140000,force=True)
   p.wait_for_timeout(500)
   with p.expect_download(timeout=160000) as d:
    p.locator('#lr-diag1-export').click(timeout=140000,force=True)
   d.value.save_as('scratch/r9/drive.zip')
   print(d.value.suggested_filename)
   with zipfile.ZipFile('scratch/r9/drive.zip') as z:
    assert z.testzip() is None
    print(z.namelist(),json.loads(z.read('report.json'))['coverage']['cadence'])
  else:
   assert e('typeof lrDiag1PackZip==="undefined" && !document.querySelector("[data-diag1-export]")')
   assert e("DIAG.buildErrorPacket().includes('VAULT1-R9')")
  assert len(errs)==0
  road=e("""()=>{
    window.requestAnimationFrame=()=>0;
    let city=0,bridge=0,tun=0,left=0,right=0,moved=0,hidden=0,frames=0,checked=0;
    const lengths=new Set();
    const c=CABIN_TSL_CACHE.n;
    STATE.paused=false;STATE.started=true;STATE.handbrakeOn=false;STATE.aebLevel=0;
    const end=Math.min(16000,Math.max(tunnelObj.zone.endZ,bridgeObj.zone.endZ)+120);
    for(let i=0;i<6200 && STATE.carZ<end;i++){
      STATE.speed=225;
      update(.05,1+i*.05);
      if(ENV.shelterFactor>.8)tun++;else if(ENV.bridgeFactor>.8)bridge++;else city++;
      if(c.shopLeft.value.length()>.07)left++;
      if(c.shopRight.value.length()>.07)right++;
      if(!Number.isFinite(c.uSweepDir.value.length()+c.uSweepCol.value.length()+cabinSweepLight.intensity+STATE.carZ))throw Error('non-finite lighting');
      if(tunnelObj.r9Rows && !lengths.has(tunnelObj.curLen)){
        lengths.add(tunnelObj.curLen);
        const rows=tunnelObj.r9Rows, mat=new THREE.Matrix4();
        if(rows.length*2!==tunnelObj.ledBarInst.count)throw Error('row count');
        for(let j=0;j<rows.length;j++){
          tunnelObj.ledBarInst.getMatrixAt((rows.length-j-1)*2,mat);
          if(Math.abs(tunnelObj.curLen*.5-mat.elements[14]-rows[j])>.001)throw Error('row offset');
          checked++;
        }
      }
      for(let k=0;k<lampPool.length;k++){
        const l=lampPool[k],slot=lrCityLampSlots[k];
        if(slot.z!==+l.visible||Math.abs(l.z+slot.y)>.001||Math.abs(slot.x-l.x+l.side*LR_CITY_LAMP_ARM)>.001)throw Error('lamp position');
        if(!l.visible)hidden++;
        else if(Math.abs(l.x)>9)moved++;
      }
      frames++;
    }
    return {end,meters:STATE.carZ,city,bridge,tun,frames,left,right,hidden,moved,checked,lengths:[...lengths]}
  }""")
  print('route',road)
  assert all(road[k]>0 for k in ('city','tun','bridge','left','right','checked','moved','hidden'))
 finally:
  print(len(errs),'errors',errs[:3],errs[-1:])
  b.close()
