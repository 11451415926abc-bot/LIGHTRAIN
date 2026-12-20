"""Independent offline reader for LIGHTRAIN R2 Trace. Requires Python 3.9+, no packages."""
import json, math, struct, sys, zipfile
from pathlib import Path
from collections import Counter
NA=0xffffffff
ROW=struct.Struct('<IIIIHBBf')
def check(ok,reason):
    if not ok:
        raise ValueError(reason)
def measure(deltas,n):
    total=sum(deltas)
    return dict(events=n,intervals=len(deltas),totalUs=total,maxUs=max(deltas,default=None),
                over50ms=sum(dt>50000 for dt in deltas),over100ms=sum(dt>100000 for dt in deltas),
                hz=(1e6*len(deltas)/total if total else None))
def read(path):
    with zipfile.ZipFile(path) as z:
        required={'README.txt','report.json','frame-registry.json','frames.ndjson','cadence.bin'}
        check(set(z.namelist())==required and len(z.namelist())==5,'文件缺失、重复或版本不匹配')
        check(sum(f.file_size for f in z.infolist())<=10*1024*1024,'文件超过版本上限')
        check(z.testzip() is None,'ZIP 校验失败')
        r=json.loads(z.read('report.json'))
        d=r['coverage']['cadence']
        check(d['schema']=='LIGHTRAIN.cadence.1' and r['archiveSchema']=='LIGHTRAIN.DIAG1.ZIP.2','记录版本不匹配')
        raw=d['raw']
        binary=z.read('cadence.bin')
        full=raw['complete']
        seen=r['coverage']['rowsSeen']
        check(len(binary)==raw['rows']*ROW.size and raw['rowBytes']==ROW.size and raw['rows']<=raw['capacity'],'原始记录长度不符')
        check(seen==raw['rows']+raw['omitted'] and d['observedRows']==sum(d['bySkipCode']),'原始计数不符')
        check(full==(raw['omitted']==0 and d['collectorRowsComplete'] and raw['stoppedBy'] is None),'完整标志不符')
        receipt=r['exportCoverage']
        rows=z.read('frames.ndjson').splitlines()
        check(len(rows)==receipt['exportIncludedRows'] and len(rows)+receipt['exportExcludedRows']==r['coverage']['rowsIncluded']==receipt['collectorOfferedRows'],'详细帧计数不符')
        cols=json.loads(z.read('frame-registry.json'))['columns']
        last=0
        for line in rows:
            row=json.loads(line)
            check(len(row)==len(cols),'详细行字段数错误')
            x=dict(zip(cols,row))
            seq=x['seq']
            check(last<seq<=seen,'详细行编号越界、重复或乱序')
            last=seq
            if seq>raw['rows']: continue
            sid,a,e,end,floor,code,flags,pos=ROW.unpack_from(binary,(seq-1)*ROW.size)
            check(sid==seq and code==x['skipCode'] and flags&1==x['driving'],'详细行状态不符')
            for n,t,missing in [('rafStampMs',a,NA),('enterMs',e,NA),('cadenceFloorMs',floor,65535)]:
                check(x[n]==(None if t==missing else t/1000),'时间字段不符 '+n)
            check((x['mainSeq'] is not None)==bool(flags&64) and (x['centerSeq'] is not None)==bool(flags&8),'主画面或镜面计数不符')
            if flags&64: check(x['mainApiEndMs']==end/1000,'主提交时间不符')
            if math.isfinite(pos) and x['zM'] is not None:
                check(abs(x['zM']-pos) <= 0.0005 + 2.0**(max(-150,math.frexp(abs(pos))[1]-25) if pos else -150) + math.ulp(x['zM']),'路程不符')
    if not full:
        check(d['state']=='partial','缺段未标记')
        print('记录不完整，停止计算整段指标。缺失',raw['omitted'],'行，原因',raw['stoppedBy'] or '回调未结束或编号中断')
        return 2
    check(not d['observerFault'] and not d['midCallback'] and not d['sequenceErrors'] and seen==d['observedRows'],'记录器状态不符')
    names=['rafStamp','callbackEntry','mainReturn','movingMainReturn']
    delta=[[] for _ in names];count=[0]*4
    prev=[None]*4; reasons=[0]*9; nmain=nmirror=bad=cuts=overlay=motion=gates=missing=0
    gateFloors=Counter(); longest=[]; buckets={}
    for i,(seq,stamp,enter,end,floor,code,flags,pos) in enumerate(ROW.iter_unpack(binary),1):
        check(seq==i and code<9 and (i!=1 or flags&4),'原始回调编号或标志异常')
        reasons[code]+=1
        nmain+=bool(flags&64);nmirror+=bool(flags&8);missing+=not math.isfinite(pos)
        if flags&4:
            cuts+=1
            prev=[None]*4
        if flags&3!=3 or code not in (0,5):
            prev=[None]*4
            continue
        has_main=bool(flags&64)
        invalid=(stamp==NA or enter==NA or floor==65535 or has_main!=(code==0)
                 or (has_main and (end==NA or end<enter)))
        for j,ts in enumerate((stamp,enter,end)):
            if j==2 and not has_main: continue
            if prev[j] is not None and ts<=prev[j]: invalid=True
        if invalid:
            bad+=1
            prev=[None]*4
            continue
        overlay+=bool(flags&16)
        moving=bool(flags&32) and not flags&16
        if not moving: prev[3]=None
        motion+=moving
        gateFloors[floor]+=1
        gates+=code==5
        for j,ts in enumerate((stamp,enter,end,end)):
            if j>=2 and not has_main or j==3 and not moving: continue
            count[j]+=1
            if prev[j] is not None:
                gap=ts-prev[j]
                delta[j].append(gap)
                if j==3:
                    if gap>50000: longest.append((gap,seq,pos,ts))
                    minute=ts//60000000
                    buckets.setdefault(minute,[]).append(gap)
            prev[j]=ts
    facts=dict(bySkipCode=reasons,mainSuccessesInLoop=nmain,centerSuccessesInLoop=nmirror,
               invalidDrivingRows=bad,segments=cuts,overlayCallbacks=overlay,movingNoOverlayCallbacks=motion,
               foregroundDrivingCallbacks=count[0],gatedDrivingCallbacks=gates,missingPosition=missing)
    check(nmain<=r['coverage']['mainApiSubmissions'] and nmirror<=r['coverage']['centralApiSubmissions'],'提交总数不符')
    for key,value in facts.items():check(value==d[key],'计数不符 '+key)
    for j,name in enumerate(names):
        check(measure(delta[j],count[j])==d[name],'独立复算结果不符 '+name)
    state='review' if bad or reasons[2] or reasons[6] or reasons[7] else 'no-driving-intervals' if not delta[2] else 'no-moving-intervals' if not delta[3] else 'recorded'
    check(d['state']==state,'结论与原始计数不符')
    print('校验一致。回调',seen,'详细选段',len(rows),'状态',state)
    if state!='recorded':
        print('存在异常或缺少驾驶间隔，跳过性能结论。')
        return 2
    m=r['metadata']
    if m['build']=='SYNTHETIC' or m['backend'].get('adapterFallback') or m['backend'].get('softwareHint'):
        print('模拟或软件渲染记录，请勿用于推断手机性能。')
    loss=r['coverage']['lossCounts']
    if (receipt['exportExcludedRows'] or receipt['metadataCuts'] or loss['timelineSkipped'] or
        loss['pinnedPagesEvicted'] or loss['framesExcludedByExportBudget'] or r['observer'].get('overflow')):
        print('详细选段、时间线或浏览器观测有裁剪，事件归因需核对缺口。')
    print('主动跳过',gates,'次。常见门限及出现次数',[(f/1000,n) for f,n in gateFloors.most_common(4)])
    for j,name in enumerate(['浏览器帧时间戳','回调到达','主画面提交返回','移动且关闭诊断和换机面板']):
        a=sorted(delta[j])
        if not a: continue
        def pct(q): return a[math.ceil(len(a)*q)-1]/1000
        print(f'{name}  {len(a)} 个间隔  {sum(a)/1e6:.3f} 秒  {len(a)*1e6/sum(a):.2f} 次/秒  P95 {pct(.95):.3f} ms  P99 {pct(.99):.3f} ms  最大 {a[-1]/1000:.3f} ms')
    if sum(delta[3])<60000000: print('有效移动时长不足一分钟，不能判断持续表现。')
    for gap,seq,pos,ts in sorted(longest,reverse=True)[:5]:
        print(f'移动期间长间隔  seq {seq}  页面时间 {ts/1e6:.3f}s  路程 {pos:.1f}m  {gap/1000:.3f}ms')
    if len(buckets)>1:
        print('按页面时钟分分钟，间隔计入结束时所在分钟。仅统计上述移动子集。')
        for minute,a in sorted(buckets.items()):
            print(f'第 {minute+1} 分钟  {sum(a)/1e6:.2f} 秒有效  {len(a)*1e6/sum(a):.2f} 次/秒  超过 50ms 共 {sum(x>50000 for x in a)} 次')
    return 0

def main(args):
    if not args:
        print('python verify_trace.py LIGHTRAIN_VAULT1_R2_Trace.zip')
        return 1
    result=0
    for path in args:
        print(Path(path).name)
        try:
            status=read(path)
        except Exception as exc:
            print('校验失败，停止使用本份数据。',str(exc))
            return 1
        result=max(result,status)
    return result
if __name__=='__main__':sys.exit(main(sys.argv[1:]))
