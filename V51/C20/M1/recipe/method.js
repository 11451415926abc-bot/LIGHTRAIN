 // M1. Match each position once in A and once in B. The forward camera,
 // game, rear-view images, resolution and mirror scheduling remain in use.
 const plan=['ABBA','BAAB'];
 let testDpr=0,testW=0,testH=0,entry=0;
 function setCase(z,ph){
  if(ph<0){
   MIRROR_TEST.quarter=-1; MIRROR_TEST.variant=z<175?1:0; MIRROR_TEST.core=0;
   return;
  }
  const from=bounds[ph],width=(bounds[ph+1]-from)*.25;
  const q=Math.max(0,Math.min(3,Math.floor((z-from)/width)));
  MIRROR_TEST.quarter=ph*4+q;
  MIRROR_TEST.variant=+(plan[ph>>2][q]==='B');
  MIRROR_TEST.core=+(z-from-q*width>=25);
 }
 function compareSummary(){
  const result={design:'M1-1',testDpr,buffer:[testW,testH],sequence:plan,guardM:25,
   modes:['A 主画面与镜面均合批','B 主画面合批，镜面按原件渲染'],
   notes:'每一类路段平分四段，第二轮同位置互换。每小段头 25 m 仍保存在原始记录和整程成绩中，对照汇总剔除。时间按每帧推进前位置归组。镜面平均只含实际刷新帧，包含矩阵等操作。切换对照方式不会关镜子。真实设备状态及交通仍会变。镜面编号 0 未刷，1 左，2 中，3 右。'};
  function stats(array){
   if(!array.length)return {frames:0};
   const acc=accum(),views=[0,0,0,0],by=[[],[],[],[]];
   let active=0,mm=0,dc=0,mainMs=0,mall=0;
   for(const r of array){
    add(acc,r);
    const index=r[45];views[index]++;by[index].push(r[39]);mainMs+=r[40];mall+=r[39];
    if(r[16]){active++;mm+=r[39];dc+=r[10]}
   }
   return {...sum(acc),meanMainMs:n(mainMs/array.length),meanMirrorAllMs:n(mall/array.length),meanMirrorActiveMs:active?n(mm/active,4):null,
    mirrorActive:active,mirrorCallsActive:active?n(dc/active):null,viewCounts:views,
    viewMetrics:by.map(arr=>arr.length?{count:arr.length,mean:n(arr.reduce((a,b)=>a+b,0)/arr.length,4),...dist(arr)}:null)};
  }
  const validRows=frames.filter(r=>r[44]===1);
  result.modesCore=[0,1].map(test=>stats(validRows.filter(r=>r[42]===test)));
  result.pairs=Array.from({length:16},(_,p)=>{
    const k=p>>2,q=p%4,width=(bounds[k+1]-bounds[k])*.25,x=bounds[k]+q*width;
    return {pair:p,leg:names[k],lap1Range:[x+25,x+width],lap2Range:[x+25+4170,x+width+4170],
     A:stats(validRows.filter(r=>(r[43]%16===p&&r[42]===0))),
     B:stats(validRows.filter(r=>(r[43]%16===p&&r[42]===1)))};
  });
  const usable=result.pairs.filter(pair=>pair.A.mirrorActive>=30&&pair.B.mirrorActive>=30);
  result.usablePairs=usable.length;
  const avg=key=>usable.length?n(usable.reduce((v,p)=>v+p.B[key]-p.A[key],0)/usable.length,4):null;
  result.meanOfPairedDifferencesBminusA={mirrorActiveMs:avg('meanMirrorActiveMs'),mainMs:avg('meanMainMs'),renderSubmitMs:avg('meanSubmitMs'),fps:avg('fps')};
  result.fewerMirrorMsInB=usable.filter(p=>p.B.meanMirrorActiveMs<p.A.meanMirrorActiveMs).length;
  return result;
 }
 function validateExperiment(){
  if(quality.length || !testDpr || frames.some(r=>r[22]!==testDpr||r[23]!==testW||r[24]!==testH||r[34]||r[38]))remarks.add('实际画质有变');
  const refreshed=new Array(32).fill(0),used=[0,0];
  for(const r of frames){
   if(![0,1].includes(r[16])||!!r[16]!==!!r[45]||r[45]<0||r[45]>3)remarks.add('镜面标记异常');
   if(r[42]===1&&r[47])remarks.add('B 组镜面合批未关闭');
   if(r[48]!==+(r[42]===0&&r[16]>0)||r[49]!==1)remarks.add('实际合批路径不符');
   if(r[44]&&r[16]){refreshed[r[43]]++;used[r[42]]+=r[46]}
  }
  if(refreshed.some(v=>v<30)||used.some(v=>!v))remarks.add('对照样本不足');
  if(!frames.some(r=>r[42]===0&&r[47]>0))remarks.add('镜面没有合批收益记录');
 }
