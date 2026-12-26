"""The icon of the Android app from our own pictures: a sunset sky, a gold ring, Brisa. Writes res/mipmap-*/icon*.png"""
from PIL import Image, ImageDraw, ImageFilter
import numpy as np, os
R=os.path.dirname(os.path.abspath(__file__))+'/res/'; G=R+'../../game/a/'
b=Image.open(G+'full_brisa.webp').convert('RGBA')
N=1296; FX,FY,FH=[float(v) for v in open(R+'../face.txt').read().split()]          # middle of the face and its height in the painting
sky=Image.open(G+'lb_sky_gold.webp').convert('RGB'); w,h=sky.size; s=min(w,h); u=sky.crop(((w-s)//2,0,(w-s)//2+s,s)).resize((N,N),Image.LANCZOS)
v=np.asarray(u).astype(np.float32); yy,xx=np.mgrid[0:N,0:N]; d=np.hypot(xx-N/2,yy-N*.46)/N; v=v*(1.12-.75*np.clip(d-.12,0,1))[...,None]; under=Image.fromarray(np.clip(v,0,255).astype(np.uint8)).convert('RGBA')
ring=Image.new('RGBA',(N,N)); q=ImageDraw.Draw(ring); c=N/2; [q.ellipse((c-r,c-r,c+r,c+r),outline=o,width=t) for r,o,t in((430,(23,19,46,255),44),(424,(255,201,60,255),28),(400,(255,240,176,255),5))]; under.alpha_composite(ring)
k=330/FH; f=b.resize((int(b.width*k),int(b.height*k)),Image.LANCZOS); front=Image.new('RGBA',(N,N)); px,py=int(N/2-FX*k),int(N*.445-FY*k); a=np.asarray(f)[...,3]; g=Image.new('L',(N,N)); g.paste(Image.fromarray(a),(px,py)); glow=Image.new('RGBA',(N,N),(20,14,46,255)); glow.putalpha(g.filter(ImageFilter.GaussianBlur(16)).point(lambda t:int(t*.75))); front.alpha_composite(glow); t=Image.new('RGBA',(N,N)); t.paste(f,(px,py)); front.alpha_composite(t)
mono=Image.new('RGBA',(N,N),(255,255,255,255)); mono.putalpha(g)
S=dict(mdpi=1,hdpi=1.5,xhdpi=2,xxhdpi=3,xxxhdpi=4); o=lambda im,n,p: (os.makedirs(os.path.dirname(p),exist_ok=True),im.resize((n,n),Image.LANCZOS).save(p))
for n,im in(('under',under),('front',front),('mono',mono)): o(im,432,R+'mipmap-xxxhdpi/icon_%s.png'%n)
full=under.copy(); full.alpha_composite(front); z=int(N*18/108); full=full.crop((z,z,N-z,N-z)); m=Image.new('L',full.size); ImageDraw.Draw(m).rounded_rectangle((0,0,full.width-1,full.height-1),radius=int(full.width*.22),fill=255); full.putalpha(m)
for d,q in S.items(): o(full,int(48*q),R+'mipmap-%s/icon.png'%d)
