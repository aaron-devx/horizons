"""The icons of the website, from the same picture as the icon of the Android app (android/icon.py must have run). Writes icons/*.png. (icons/share.jpg, the picture beside a shared link, is a photo of the title screen.)"""
from PIL import Image, ImageDraw, ImageFilter
import os
H = os.path.dirname(os.path.abspath(__file__)); A = H + '/../android/icon.py'
code = open(A, encoding='utf8').read(); code = code[:code.index('mono=')].replace('__file__', repr(A)); W = {}; exec(compile(code, A, 'exec'), W)      # the painting of the app icon in full size: under = sky and ring, front = Brisa
full = W['under'].copy(); full.alpha_composite(W['front']); N = full.width
def cut(part):                                                          # the middle of the picture, without rounded corners: iPhone and Android cut the corners themselves
    z = round(N * (1 - part) / 2); return full.crop((z, z, N - z, N - z)).convert('RGB')
os.makedirs(H + '/icons', exist_ok=True); L = Image.Resampling.LANCZOS
cut(.70).resize((180, 180), L).save(H + '/icons/apple-180.png', optimize=True)
cut(.84).resize((512, 512), L).quantize(256, dither=Image.Dither.FLOYDSTEINBERG).save(H + '/icons/maskable-512.png', optimize=True)
r = cut(.70); m = Image.new('L', r.size); ImageDraw.Draw(m).rounded_rectangle((0, 0, r.width - 1, r.height - 1), radius=int(r.width * .22), fill=255); r = r.convert('RGBA'); r.putalpha(m)
for n in (192, 512): r.resize((n, n), L).quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.FLOYDSTEINBERG).save(H + f'/icons/icon-{n}.png', optimize=True)
