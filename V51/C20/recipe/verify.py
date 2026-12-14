"""独立复算 P05 完整 JSON，可直接用 Python 3 标准库运行。"""
import json,sys,math
from pathlib import Path
def require(test,what):
    if not test:
        raise ValueError(what)
def verify(path):
    d=json.loads(Path(path).read_text(encoding='utf-8-sig'))
    if d.get('type')=='startup':
        idx={k:i for i,k in enumerate(d['columns'])}
        rows=d['frames']
        require(len(rows)>0 and rows[0][idx['submitIntervalMs']] is None,'手动首帧')
        t=d['tapToFirstSubmitMs'];s=[]
        for j,r in enumerate(rows):
            v=lambda k:r[idx[k]]
            require(len(r)==len(idx) and v('draws')==v('main')+v('mirrors')+v('glass'),'逐帧字段或绘制分项')
            if j:
                if 'sincePrevEndToEntryMs' in idx:
                    require(abs(v('submitIntervalMs')-sum(v(k)for k in ['sincePrevEndToEntryMs','entryToUpdateMs','updateMs','renderSubmitMs']))<.01,'分项计时')
                dt=v('submitIntervalMs')
                require(dt>0,'手动间隔异常')
                s.append(dt);t+=dt
            require(abs(t-v('sinceTapMs'))<=.1,'手动时钟异常')
        require((d['reason']=='complete')==d['completed'] and (not d['completed'] or t>=29999.99),'完整标记异常')
        if d['build']=='LIGHTRAIN V51 C20 手动驾驶':
            require(d['over25']==sum(t>25 for t in s) and d['rafOver25']==sum(r[2]>25 for r in rows[1:]),'C20 回调或提交慢帧')
            print('提交 >25ms',d['over25'],'回调 >25ms',d['rafOver25'],'合批状态',d['instancing'])
        if s:
            require(abs(d['fps']-1000*len(s)/(d['lastSubmitMs']-d['tapToFirstSubmitMs']))<.0001,'手动均帧')
            require(d['p95']==sorted(s)[math.ceil(.95*len(s))-1] and d['over40']==sum(x>40 for x in s),'手动长帧')
        print(Path(path).name,d['reason'],'共',len(rows),'帧，复算一致')
        return
    require(d.get('build') in ('LIGHTRAIN V51 C19 P04','LIGHTRAIN V51 C20 P05') and not d.get('summaryOnly'),'请选择 P05 完整报告')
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
        if 'rafOver25' in a:require(a['rafOver25']==sum(val(r,'rafGameMs')>25 for r in rows),where+'回调次数')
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
    warm=d['warmupFrames']
    check(d['warmup'],warm,'预热')
    wt=0
    for i,r in enumerate(warm):
        require(len(r)==len(idx) and val(r,'stage')==-1,'预热字段')
        wt+=val(r,'submitIntervalMs')
        require(val(r,'submitIntervalMs')>0 and close(wt,val(r,'elapsedMs')),'预热累计时钟')
        if i:require(close(val(r,'zM')-val(r,'deltaM'),val(warm[i-1],'zM')),'预热里程不连续')
        for key,parts in [('draws',('main','mirrors','glass','renderOther')),('tri',('triMain','triMirrors','triGlass','triOther'))]:
            require(sum(val(r,name) for name in parts)==val(r,key),'预热绘制分项异常')
    if warm:require(close(warm[-1][idx['zM']],d['startZ']),'预热衔接')
    expected=[('city1',350,600),('exit1',2570,2770),('later1',2870,3170),('city2',4520,4770),('exit2',6740,6940),('later2',7040,7340)]
    require(len(d['focus'])==len(expected),'重点区间数')
    for f,(name,x,y) in zip(d['focus'],expected):
        require((f['id'],f['from'],f['to'])==(name,x,y),'重点区间异常')
        start=lambda r:round(val(r,'zM')-val(r,'deltaM'),5)
        rows=[r for r in samples if x<=start(r)<y]
        check(f,rows,name)
        if rows:
            require(close(f['avgMain'],sum(val(r,'main') for r in rows)/len(rows)),'主绘制平均数')
            require(close(f['meanMainStageMs'],sum(val(r,'mainStageMs') for r in rows)/len(rows)),'主提交平均耗时')
            require(f['rafOver25']==sum(val(r,'rafGameMs')>25 for r in rows),'慢回调计数')
        print(name,'帧数',len(rows),'FPS',f.get('fps'),'P95',f.get('p95'),'主画面绘制',f['avgMain'],'主提交 ms',f['meanMainStageMs'],'DPR',f.get('dpr'))
    check(d['overall'],samples,'全程')
    for i,g in enumerate(groups):check(d['segments'][i],g,'路段 '+str(i))
    check(d['laps'][0],sum(groups[:4],[]),'第一轮');check(d['laps'][1],sum(groups[4:],[]),'第二轮')
    if d['finished']:require(all(groups) and abs(z-d['startZ']-8340)<3,'未覆盖全程')
    print(Path(path).name,'复算一致，共',len(samples),'帧，',len(events),'次卡顿，巡航检查',d['routeAndSamplingOK'],d['flags'])
if __name__=='__main__':
    if len(sys.argv)<2:sys.exit('用法  python verify.py 报告.json')
    for filename in sys.argv[1:]:verify(filename)
