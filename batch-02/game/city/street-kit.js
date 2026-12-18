/* Optional LIGHTRAIN street furniture. Production host owns route exclusion snapshots. */
const LR_CITY_STREETKIT=(()=>{
"use strict";
const CELL=48, WALK_Y=.22, HALF={bench:1.06,vending:.48,bins:.89,treepit:.72};
const M={steel:0x384951,wood:0x806950,stone:0x697875,mid:0x253238,soft:0x425b62,mint:0x789891,warm:0xb19a6d,blue:0x648794,dark:0x172326};
const protectedKinds=new Set(["hospital","clinic","gas","gas_station","market","supermarket","station","ramp","bay","crosswalk","bridge","tunnel","facility"]);
const finite=Number.isFinite;
function index(seed,cell,side,salt){
  let y=(seed^Math.imul(cell>>>0,0x9e3779b1)^Math.imul(Math.floor(cell/4294967296),0x85ebca6b)^Math.imul(side+salt,0xc2b2ae35))>>>0;
  y=Math.imul(y^(y>>>16),0x7feb352d)>>>0;
  return (Math.imul(y^(y>>>15),0x846ca68b)^(y>>>16))>>>0;
}
function validArea(a){
  return a&&finite(a.from)&&finite(a.to)&&a.to>a.from;
}
function ranges(side,options){
  const out=[];
  for(const a of options.areas??[]){
    if(!validArea(a))continue;
    if(a.side!==-1&&a.side!==1||a.side===side){
      const pad=({bridge:8,tunnel:8,station:4,crosswalk:3,ramp:2,bay:4,hospital:3,gas:3,supermarket:3})[a.kind]??2;
      out.push([a.from-pad,a.to+pad]);
    }
  }
  for(const l of options.lots??[]){
    if(l?.side!==side)continue;
    const kind=l.accessKind??l.civicKind??l.kind;
    const accessWidth=finite(l.accessWidth)&&l.accessWidth>0?l.accessWidth:null;
    if(!accessWidth&&!protectedKinds.has(kind))continue;
    const center=finite(l.accessS)?l.accessS:l.s;
    if(!finite(center))continue;
    const radius=accessWidth?Math.max(3.20,accessWidth*.5+1.2):Math.max(4.5,Math.min(12,(l.width??12)*.39));
    out.push([center-radius,center+radius]);
  }
  return out;
}
function blocked(a,b,ex){
  return ex.some(q=>a<q[1]&&b>q[0]);
}
function plan(cell,seed,options={}){
  if(!Number.isSafeInteger(cell)||Math.abs(cell)>2**40)return [];
  const from=cell*CELL;
  if(options.known!==true)return []; // No fabricated guarantees around legacy dynamic access.
  const out=[];
  const kinds=options.includeTreePit===true?["bench","vending","bins","treepit"]:["bench","vending","bins"];
  for(const side of [-1,1]){
    const no=ranges(side,options);
    const chosen=index(seed,cell,side,12);
    if(chosen%5!==0){
      const kind=kinds[chosen%kinds.length];
      const cells=[10,24,38];
      for(let turn=0;turn<3;turn++){
        const s=from+cells[(turn+index(seed,cell,side,19)%3)%3];
        const pad=HALF[kind]+.55;
        if(!blocked(s-pad,s+pad,no)){
          // Separation from legacy tree pits at |x|~13m, curb/rails |x|~7.9m,
          // and >1.75m curb-side walkway (small props do not touch blind strips).
          out.push({kind,id:cell+":"+side+":"+kind,side,s,x:side*10.83,half:HALF[kind]});
          break;
        }
      }
    }

  }
  return out;
}
// Fit into the existing per-lot furnishing call: one owner per side and cell.
// Both lots can call this with the same frozen options; only the lot containing
// the selected absolute station returns an item, so no independent job/mesh.
function pick(lot,cell,seed,options={}){
  if(!lot||!finite(lot.s)||![-1,1].includes(lot.side))return null;
  const which=Math.floor(lot.s/24);
  return plan(cell,seed,options).find(q=>q.side===lot.side&&Math.floor(q.s/24)===which)??null;
}
function emit(item,box){
  const {x,s,side,kind}=item;
  const b=(dx,y,dz,w,h,d,c)=>box("wall",x+side*dx,WALK_Y+y,s+dz,w,h,d,c);
  switch(kind){
    case "bench":
      for(const t of [-.74,.74]){
        b(0,.20,t,.41,.40,.10,M.steel);
        b(.193,.465,t,.075,.50,.082,M.steel);
      }
      for(const dx of [-.15,0,.15])b(dx,.414,0,.123,.063,1.9,M.wood);
      // Two broad staggered back slats over the apron, not a solid plank.
      for(const [y,dx] of [[.56,.189],[.70,.205]])b(dx,y,0,.068,.11,1.9,M.wood);
      break;
    case "bins":
      for(const [j,tint] of [[-1,M.blue],[0,M.mint],[1,M.stone]]){
        b(0,.37,j*.53,.46,.74,.48,M.dark);
        b(.017,.762,j*.53,.446,.050,.50,tint);
        b(-.230,.603,j*.53,.034,.196,.39,tint);
        b(-.25,.635,j*.53,.006,.067,.26,M.mid);
      }
      break;
    case "vending":
      b(0,.90,0,.66,1.56,.90,M.steel);
      b(-.336,1.16,-.10,.016,.75,.54,M.soft);
      for(const v of [-1,0,1])b(-.35,1.12+v*.205,-.105,.014,.043,.51,M.mint);
      b(-.348,.48,-.10,.018,.19,.52,M.dark);
      b(-.345,1.02,.26,.020,.25,.11,M.warm);
      b(.02,.06,0,.586,.12,.80,M.dark);
      break;
    case "treepit":
      // Stone planter only, never instantiates another tree/light.
      b(0,.016,0,.84,.03,1.25,M.dark);
      for(const z of [-.655,.655])b(0,.041,z,1.05,.078,.105,M.stone);
      for(const dx of [-.48,.48])b(dx*.94,.055,0,.145,.103,1.20,M.stone);
      break;

  }
}
return Object.freeze({plan,pick,emit});
})();
if(typeof module==="object"&&module.exports)module.exports=LR_CITY_STREETKIT;
