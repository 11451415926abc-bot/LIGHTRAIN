from PIL import Image,ImageStat
from pathlib import Path
for label,roi in [('pass',(0,164,130,217)),('left',(0,162,149,220)),('front',(255,114,320,140)),('front',(252,99,286,108))]:
 values=[]
 for version in ('R8','R9'):
  with Image.open(Path('scratch/r9')/(version+label+'.png')) as src:
   assert src.size==(536,246)
   values.append(ImageStat.Stat(src.crop(roi).convert('L')).mean[0])
 a,b=values
 print(label,roi,'%.2f -> %.2f (%+.1f%%)'%(a,b,100*(b/a-1)))
