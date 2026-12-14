"""独立复算 P03 完整 JSON，可直接用 Python 3 标准库运行。"""
import json,sys,math
from pathlib import Path
def require(test,what):
    if not test:
        raise ValueError(what)
def verify(path):
    d=json.loads(Path(path).read_text(encoding='utf-8-sig'))
    require(d.get('build')=='LIGHTRAIN V51 C18 P03' and not d.get('summaryOnly'),'请选择 P03 完整报告')
    idx={k:i for i,k in enumerate(d['columns'])}
    samples=d['frames']
    def val(row,key):return row[idx[key]]
    def close(a,b):return math.isclose(a,b,rel_tol=1e-7,abs_tol=.0011)
    require(len(samples)>0,'没有正式帧，可检查中止原因')
    def check(a,rows,where):
        count=len(rows)
        require(count==a['frames'],where+'帧数')
        if not count:return
        ts=sorted(val(r,'submitIntervalMs') for r in rows)
        duration=math.fsum(ts)
        meters=math.fsum(val(r,'deltaM') for r in rows)
        def eq(key,x):require(close(a[key],x),where+'的 '+key+' 复算不一致')
        eq('timeMs',duration);eq('meters',meters);eq('realKmh',meters*3600/duration)
        eq('fps',1000*count/duration)
        eq('over40',sum(t>40 for t in ts));eq('jitter',sum(33<t<=40 for t in ts))
        require(a['over25_33_50_100']==[sum(t>b for t in ts) for b in (25,33,50,100)],'慢帧分桶')
        for q in (50,95,99):eq('p'+str(q),ts[math.ceil(count*q/100)-1])
        eq('worst',max(ts))
        if count>=100:
            k=math.ceil(count/100);t=math.fsum(ts[-k:])/k
            eq('lowFps',1000/t);eq('slow1ms',t)
        else:require(a['lowFps'] is None,where+'样本不足')
        for k,field in [('avgDraws','draws'),('avgTriangles','tri'),('mirrorsPerFrame','mirrorPasses'),('meanUpdateMs','updateMs'),('meanSubmitMs','renderSubmitMs')]:
            eq(k,math.fsum(val(r,field) for r in rows)/count)
    groups=[[] for _ in range(8)]
    quality=d['quality']
    changes=[v for v in quality['events'] if v['frame'] is not None]
    byFrame={v['frame']:v for v in changes}
    require(len(byFrame)==len(changes) and all(0<=i<len(samples) for i in byFrame),'画质事件越界或重复')
    events=[];prior=0;t=0;z=d['startZ']
    for i,r in enumerate(samples):
        require(len(r)==len(idx),'字段数量异常')
        g=val(r,'stage')
        require(prior<=g<8,'路段倒序或越界')
        prior=g;groups[g].append(r)
        span=val(r,'submitIntervalMs')
        require(span>0,'非正间隔')
        t+=span;z+=val(r,'deltaM')
        require(close(t,val(r,'elapsedMs')) and close(z,val(r,'zM')),'时间或里程不连续')
        if span>40:events.append(i)
        for k in ('mainStageMs','mirrorStageMs','resizeMs'):
            require(0<=val(r,k)<float('inf'),'阶段计时不是非负数')
        require(val(r,'mainStageMs')+val(r,'mirrorStageMs')<=val(r,'renderSubmitMs')+.003,'提交分段超过总量')
        require(not val(r,'sharedWorld') or val(r,'mirrorPasses')>0,'复用世界矩阵时没有镜面绘制')
        if i:
            for col in ('degraded','dpr'):
                if val(samples[i-1],col)!=val(r,col):
                    require(i in byFrame,'遗漏画质事件')
        if i in byFrame:
            x=byFrame[i]
            require(close(x['dpr'],val(r,'dpr')) and close(x['atMs'],t) and close(x['resizeMs'],val(r,'resizeMs')) and x['effectsReduced']==bool(val(r,'degraded')),'画质事件与逐帧记录不符')
        for key,parts in [('draws',('main','mirrors','glass','renderOther')),('tri',('triMain','triMirrors','triGlass','triOther'))]:
            require(sum(val(r,name) for name in parts)==val(r,key),'绘制分项与总和不等')
    require(events==[v['frame'] for v in d['eventData']],'卡顿事件序列异常')
    require(close(t,d['lastSubmitMs']-d['firstSubmitMs']),'计时端点不符')
    check(d['overall'],samples,'全程')
    for i,g in enumerate(groups):check(d['segments'][i],g,'路段 '+str(i))
    check(d['laps'][0],sum(groups[:4],[]),'第一轮');check(d['laps'][1],sum(groups[4:],[]),'第二轮')
    if d['finished']:require(all(groups) and abs(z-d['startZ']-8340)<3,'未覆盖全程')
    print(Path(path).name,'复算一致，共',len(samples),'帧，',len(events),'次卡顿，巡航检查',d['routeAndSamplingOK'],d['flags'])
if __name__=='__main__':
    if len(sys.argv)<2:sys.exit('用法  python verify.py 报告.json')
    for filename in sys.argv[1:]:verify(filename)
