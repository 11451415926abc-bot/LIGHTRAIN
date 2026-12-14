import json,sys,math
from collections import Counter
d=json.load(open(sys.argv[1]));k=d['columns'];p=d['profile']
print(d['build'],len(k),len(d['frames']),p['hooked'],p['soundInitMs'],len(p['rawCallbacks']))
assert len(k)==len(set(k))==82
assert all(len(r)==len(k)for r in d['frames'])
for t in ['screenDrawMask','screenUploadMask','mirrorView','shadowRequested','mipmapCount','uploadCount','activeRain','geometry','gatedCallbacks']:
 print(t,Counter(r[k.index(t)]for r in d['frames']).most_common(5))
for i,r in enumerate(d['frames']):
 a=dict(zip(k,r)); assert a['draws']==a['main']+a['mirrors']+a['glass']
 assert a['tri']==a['mainTri']+a['mirrorTri']+0
 assert abs(a['callbackEntryMs']+a['entryToUpdateMs']+a['updateMs']+a['renderSubmitMs']-a['sinceTapMs'])<.005
 assert abs(a['mainStageMs']+a['mirrorStageMs']-a['renderSubmitMs'])<.005
 assert p['rawCallbacks'][a['ranRawId']][2]==1
 assert abs(p['rawCallbacks'][a['ranRawId']][0]-a['rafStampMs'])<.005
 assert abs(sum(a[k] for k in ['drivingMs','worldMs','weatherLightMs','cabinMs','preRenderChecksMs']))<=a['updateMs']+.01
 if i:
  assert abs(a['sincePrevEndToEntryMs']+a['entryToUpdateMs']+a['updateMs']+a['renderSubmitMs']-a['submitIntervalMs'])<.005
  assert abs(a['rafStampMs']-last-a['rafGameMs'])<.005
 last=a['rafStampMs']
assert sum(r[k.index('gatedCallbacks')]for r in d['frames'])==sum(x[2]==-1 for x in p['rawCallbacks'])
assert p['hooked'] and max(r[k.index('uploadCount')] for r in d['frames'])>0
print('D1 PASS')
