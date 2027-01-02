# Пережимает картинки в data/materials.js и data/models.js без видимой разницы.
# Для каждой картинки подбирается самое лёгкое сжатие (WebP или JPEG 4:4:4), у которого
# отличие от исходника не больше порога PSNR (по умолчанию 42 дБ — глазом не отличить).
# Если легче не выходит, картинка остаётся как была. Нужны Python 3, Pillow, numpy.
# Запуск из папки игры: python src/сжатие/tex_min.py [порог]
import json,base64,sys,io
import numpy as np
from PIL import Image
TH=float(sys.argv[1]) if len(sys.argv)>1 else 42
def psnr(a,b):
    a=np.asarray(a,np.float32);b=np.asarray(b,np.float32);m=((a-b)**2).mean();return 99 if m==0 else 10*np.log10(255**2/m)
def enc(im,fmt,q):
    bio=io.BytesIO()
    if fmt=='JPEG': im.save(bio,'JPEG',quality=q,subsampling=0)
    else: im.save(bio,'WEBP',quality=q,method=6)
    b=bio.getvalue();r=Image.open(io.BytesIO(b));r.load();return b,r
def best(u):
    raw=base64.b64decode(u.split(',',1)[1]);im=Image.open(io.BytesIO(raw));im.load()
    if im.mode not in('RGB','L'): return u,len(raw),len(raw)
    c=[]
    for fmt in ('WEBP','JPEG'):
        lo,hi,got=70,98,None
        while lo<=hi:
            q=(lo+hi)//2;b,r=enc(im,fmt,q)
            if psnr(im,r.convert(im.mode))>=TH: got=(len(b),b,fmt);hi=q-1
            else: lo=q+1
        if got: c.append(got)
    c.sort(key=lambda x:x[0])
    if c and c[0][0]<len(raw)*0.97:
        n,b,fmt=c[0];return 'data:image/'+('webp' if fmt=='WEBP' else 'jpeg')+';base64,'+base64.b64encode(b).decode(),len(raw),n
    return u,len(raw),len(raw)
for name,var in [('materials','MATS'),('models','MDLS')]:
    f=f'data/{name}.js';s=open(f,encoding='utf8').read();k=s.index('window.'+var+'=');o=json.loads(s[k+len(var)+8:].rstrip().rstrip(';'))
    A=B=0
    L=o if name=='materials' else [o['t']]
    for lst in L:
        for i,u in enumerate(lst):
            lst[i],a,b=best(u);A+=a;B+=b
    open(f,'w',encoding='utf8').write(s[:k]+'window.'+var+'='+json.dumps(o,ensure_ascii=False,separators=(',',':'))+';')
    print(name,'картинки',round(A/1e6,2),'->',round(B/1e6,2),'МБ')
