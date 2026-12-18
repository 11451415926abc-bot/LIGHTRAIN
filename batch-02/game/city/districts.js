// Hand-set proportions and program mixes, not a replication of an existing street.
const LR_CITY_DISTRICTS=(()=>{
  'use strict';
  const decks=[
    ['arcade','cafe','apartments','restaurant','inn','arcade','market','convenience','clinic','arcade','apartments','restaurant','culture'],
    ['podium','office','supermarket','cafe','apartments','convenience','office','restaurant','podium','convenience','cafe','podium','inn'],
    ['apartments','hospital','restaurant','clinic','convenience','market','apartments','culture','cafe','supermarket','cafe','apartments','inn']
  ];
  const names=['oldtown','business','civic'];
  const nod=(x,n)=>(x%n+n)%n;
  const idx=Object.fromEntries(LR_CIVIC_MODELS.KINDS.map((k,i)=>[k,i]));
  const entry={supermarket:5.8,fuel:12.8,hospital:9.8,culture:4.8,market:5.0};
  const large=new Set(['supermarket','fuel','hospital','market']);
  const depthBy={convenience:[7.9,10.7],supermarket:[12,14.2],fuel:[12.6,14.2],clinic:[8.1,11.7],cafe:[8.4,11],arcade:[10.7,14],hospital:[12,14.2]};
  function get(lane,side,seed,h,forced){
    const quarter=Math.floor(lane/16),profile=nod(quarter+(h(seed,0,905)%3),3);
    const deck=decks[profile];
    const offset=h(seed,quarter,991+(side===1?4:0))%deck.length;
    const slot=nod(lane*5+offset,deck.length);
    const use=forced??deck[slot], value=i=>h(seed,lane,i+side)/4294967296;
    // Quarter blocks retain mixed use: corner lots don't silently become an entire street of one template.
    const w=large.has(use)?19.35+value(51)*2.3:15.1+value(51)*6.55;
    const f=use==='fuel'?18.3:use==='hospital'?18.05:use==='supermarket'?17.2:use==='culture'?17.55:16.62;
    const dr=depthBy[use]??[9.2,14.14];
    return {district:names[profile],civicKind:use,kind:idx[use],front:f+value(49)*(large.has(use)?1.12:1.55),
      width:w,depth:dr[0]+value(31)*(dr[1]-dr[0]),
      height:LR_CIVIC_MODELS.HEIGHTS[idx[use]]*(.86+value(67)*.28),
      accessKind:entry[use]?(use==='fuel'?'gas':use):null,accessWidth:entry[use]??0,
      vehicleAccess:use==='fuel'||use==='hospital'};
  }
  return {get,names};
})();
