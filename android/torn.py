# how much of the picture repeats after 254 rows? A torn menu repeats in most of its width
import sys
from PIL import Image,ImageChops
LIM=12 if sys.argv[1].endswith("png") else 60
i=Image.open(sys.argv[1]).convert('L');w,h=i.size;s=round(254*h/720);a=i.crop((0,0,w,h-s));b=i.crop((0,s,w,h));d=ImageChops.difference(a,b);n=0;t=0
for x in range(0,w-40,40):
  for y in range(0,d.height-20,20):
    A=a.crop((x,y,x+40,y+20)).getextrema();B=b.crop((x,y,x+40,y+20)).getextrema()
    if A[1]-A[0]<14 and B[1]-B[0]<14:continue
    t+=1;n+=d.crop((x,y,x+40,y+20)).getextrema()[1]<LIM
print(f'{100*n//max(t,1)} % of the picture repeats ({n} of {t})')
