// Original fictional storefront lettering. One opaque static atlas and one quad batch per cell.
const LR_CITY_SIGNS=(()=>{
  'use strict';
  const labels=Object.freeze({
    convenience:['榕雨便利','#214f4a','NORTH RAIN'],supermarket:['北岸鲜集','#264c3d','FOOD MARKET'],fuel:['新洲能源','#273d53','ENERGY'],
    residence:['青檐里','#3d4953','RESIDENCES'],mixed:['南堤商汇','#493c52','GALLERIA'],office:['雨湾中心','#293f57','BUSINESS CENTRE'],
    hospital:['清榕医院','#2f4e5b','MEDICAL CENTER'],restaurant:['桥西粥铺','#694835','RICE KITCHEN'],inn:['听雨客舍','#5b4740','GUESTHOUSE'],
    clinic:['青榕社区诊所','#2f564d','CLINIC'],cafe:['巷口面包','#66473b','BAKERY & TEA'],market:['南桥街市','#4f4437','FRESH MARKET'],
    arcade:['风雨街小店','#52503a','ARCADE SHOPS'],civic:['沄岸阅览室','#3e5160','READING ROOM']
  });
  const skinAliases={service:'civic',reading:'civic',library:'civic',culture:'civic',retail:'mixed',commercial:'mixed',
    convenience_store:'convenience',gas:'fuel',gasStation:'fuel',apartments:'residence',apartment:'residence',podium:'mixed',
    hotel:'inn',guesthouse:'inn',pharmacy:'clinic',bakery:'cafe',arcade_shop:'arcade',arcadeShop:'arcade',marketHall:'market'};
  const name=k=>Object.hasOwn(labels,k)?k:(Object.hasOwn(skinAliases,k)?skinAliases[k]:null);
  const TILE_W=256,TILE_H=128, COLS=4, ROWS=4;
  // Fixed offscreen raster density, independent of devicePixelRatio; total texels are unchanged.
  // These are actual sampled content rectangles in pixels, not a whole-atlas aspect or a nominal board ratio.
  const BOX=Object.freeze({x:10,y:5,w:236,h:60}), STRIP=Object.freeze({x:10,y:76,w:236,h:22}), WIDE=Object.freeze({x:10,y:107,w:236,h:16});
  const HAN='"Noto Sans CJK SC","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif';
  const LATIN='"Arial",sans-serif';

  function text(c,str,cx,cy,w,h,max,min,family,weight,colour){
    for(let s=max;s>=min;s--){
      c.font=weight+' '+s+'px '+family;
      const m=c.measureText(str);
      const l=Number.isFinite(m.actualBoundingBoxLeft)?m.actualBoundingBoxLeft:0;
      const r=Number.isFinite(m.actualBoundingBoxRight)?m.actualBoundingBoxRight:m.width;
      const a=Number.isFinite(m.actualBoundingBoxAscent)?m.actualBoundingBoxAscent:s*.83;
      const d=Number.isFinite(m.actualBoundingBoxDescent)?m.actualBoundingBoxDescent:s*.22;
      if(Math.max(m.width,l+r)>w||a+d>h)continue;
      c.fillStyle=colour;
      c.fillText(str,cx+(l-r)*.5,cy+(a-d)*.5);
      return true;
    }
    // A future overlong caption does not collide with the primary Chinese title.
    return false;
  }
  // Sign glow follows the printed mask, not the entire backing plate.
  const accent=Object.freeze({
    convenience:'#8ff6dd',supermarket:'#a2dc9e',fuel:'#91d0ef',residence:'#d8bf92',
    mixed:'#f0a9c7',office:'#add9f7',hospital:'#c3f3fc',restaurant:'#ffbb7c',
    inn:'#f9d29a',clinic:'#b1f4dc',cafe:'#ffe0ab',market:'#ffc27f',
    arcade:'#f8d48e',civic:'#cee7f3'
  });
  const tint='#fff3dd',sub='#d4e1dc';
  function paint(c,x,y,rect,title,bg,caption,tone){
    const a=x+rect.x,b=y+rect.y,{w,h}=rect;
    // Opaque bleed beyond sampled UVs keeps bilinear/mip edges from inheriting another sign.
    c.fillStyle=bg;c.fillRect(a-4,b-4,w+8,h+8);
    c.fillStyle='#111a20';c.fillRect(a+2,b+2,w-4,h-4);
    c.fillStyle=tone;c.fillRect(a+4,b+3,Math.round(w*.18),1);
    c.fillRect(a+w-16,b+3,12,1);
    if(h<40){
      const main=h<20?190:172, gutter=h<20?46:64;
      c.fillStyle=tone;c.fillRect(a+main,b+5,1,h-10);
      text(c,title,a+(main+4)*.5,b+h*.52,main-12,h-7,h+2,9,HAN,700,tint);
      text(c,caption,a+main+gutter*.5,b+h*.52,gutter-8,h-8,11,6,LATIN,700,tone);
    }else{
      text(c,title,a+w*.5,b+23,w-24,34,40,15,HAN,700,tint);
      text(c,caption,a+w*.5,b+h-12,w-30,12,13,8,LATIN,700,tone);
    }
    return {w,h,uv:[a,c.canvas.height-(b+h),a+w,c.canvas.height-b]};
  }
  function paintVertical(c,x,y,title,tone){
    const a=x+10,b=y+5,w=42,h=118;
    c.fillStyle='#1b2126';c.fillRect(a-4,b-4,w+8,h+8);
    c.strokeStyle=tone;c.lineWidth=1.5;c.strokeRect(a+2,b+2,w-4,h-4);
    const letters=[...title],step=(h-14)/letters.length;
    for(let i=0;i<letters.length;i++)text(c,letters[i],a+w*.5,b+7+(i+.5)*step,w-12,step-2,27,10,HAN,700,tone);
    return {w,h,uv:[a,c.canvas.height-(b+h),a+w,c.canvas.height-b]};
  }
  function fit(b,art){
    if(!b||(b.side!==1&&b.side!==-1)||!Number.isFinite(b.x)||!Number.isFinite(b.y)||!Number.isFinite(b.z)||
      !Number.isFinite(b.w)||!Number.isFinite(b.h)||b.w<=0||b.h<=0)return null;
    // The producer owns the empty slot (actual fascia/overhang clearance); these insets keep the plaque off its edges.
    const availableW=b.w-2*Math.min(.17,b.w*.06);
    const availableH=b.h-2*Math.min(.036,b.h*.075);
    const {sprite,scale}=Object.values(art).reduce((best,sprite)=>{
      const scale=Math.min(availableW/sprite.w,availableH/sprite.h);
      const area=sprite.w*sprite.h*scale*scale;
      return area>best.area?{sprite,scale,area}:best;
    },{area:-1});
    return {w:sprite.w*scale,h:sprite.h*scale,uv:sprite.uv};
  }
  function make(THREE,haze){
    const page=document.createElement('canvas');page.width=TILE_W*COLS;page.height=TILE_H*ROWS;
    const c=page.getContext('2d',{alpha:false});
    c.textAlign='left';c.textBaseline='alphabetic';c.direction='ltr';
    c.fillStyle='#101921';c.fillRect(0,0,page.width,page.height);
    const slices=Object.create(null);
    Object.entries(labels).forEach(([key,[title,bg,caption]],i)=>{
      const x=(i%COLS)*TILE_W,y=Math.floor(i/COLS)*TILE_H;
      slices[key]={box:paint(c,x,y,BOX,title,bg,caption,accent[key]),strip:paint(c,x,y,STRIP,title,bg,caption,accent[key]),
        wide:paint(c,x,y,WIDE,title,bg,caption,accent[key])};
    });
    const vertical=Object.create(null);
    ['inn','cafe'].forEach((key,i)=>vertical[key]={box:paintVertical(c,(i+2)*TILE_W,3*TILE_H,labels[key][0],accent[key])});
    const tex=new THREE.CanvasTexture(page);tex.name='LIGHTRAIN civic boards atlas (offline)';
    tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=2;
    const mat=haze.make({map:tex,emissiveMap:tex,emissive:0xfff7ee,emissiveIntensity:1.08,roughness:.76,metalness:0});
    mat.name='LIGHTRAIN shared backlit boards';
    function mesh(boards,i){
      const p=[],uv=[],idx=[],n=[];
      for(const b of boards){
        const art=(b?.vertical?vertical:slices)[name(b?.key)],f=art&&fit(b,art);
        if(!f)continue;
        const k=p.length/3,sd=b.side,low=b.y-f.h*.5,high=b.y+f.h*.5;
        // For a driver looking out to either side, U increases toward camera-right, and the face points to the road.
        const L=b.z-sd*f.w*.5,R=b.z+sd*f.w*.5;
        p.push(b.x,low,L,b.x,low,R,b.x,high,R,b.x,high,L);
        n.push(-sd,0,0,-sd,0,0,-sd,0,0,-sd,0,0);
        const [u0,v0,u1,v1]=f.uv, W=page.width,H=page.height;
        uv.push(u0/W,v0/H,u1/W,v0/H,u1/W,v1/H,u0/W,v1/H);
        idx.push(k,k+1,k+2,k,k+2,k+3);
      }
      if(!p.length)return null;
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
      geo.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));
      geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
      geo.setIndex(idx);geo.computeBoundingBox();geo.computeBoundingSphere();
      const m=new THREE.Mesh(geo,mat);m.name='city:'+i+':detail:sign';
      m.userData.cleanroomCity=true;m.userData.citySign=true;return m;
    }
    return {mesh,dispose(){tex.dispose();mat.dispose();}};
  }
  return {make,labels,name};
})();
