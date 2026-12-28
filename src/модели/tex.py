import bpy,numpy as np,os
D=os.getcwd()+'/';O=D+'out/'
def ld(p,n=2048):
    i=bpy.data.images.load(D+p);print(p,tuple(i.size),i.channels)
    if tuple(i.size)!=(n,n): i.scale(n,n)
    a=np.empty(n*n*4,'f');i.pixels.foreach_get(a);bpy.data.images.remove(i);return a.reshape(n,n,4)
def sv(a,f,q,alpha=False):
    n=a.shape[0];i=bpy.data.images.new(f,n,n,alpha=alpha);i.pixels.foreach_set(a.astype('f').ravel());i.file_format='WEBP' if alpha else 'JPEG';i.filepath_raw=O+f;i.save(filepath=O+f,quality=q);bpy.data.images.remove(i);print(f,os.path.getsize(O+f)//1024,'КБ')
d=ld('out/hd.bin');ao=ld('out/ha.bin');d[...,:3]*=.35+.65*ao[...,:1];sv(d,'t0.jpg',88);sv(ld('out/hn.bin'),'t1.jpg',90);sv(ld('out/hh.bin',1024).repeat(2,0).repeat(2,1),'t2.jpg',80)
S='mhassets/skins/'
for k,f in((3,'young_asian_male/young_lightskinned_male_diffuse3.png'),(4,'middleage_asian_male/middleage_lightskinned_male_diffuse2.png'),(5,'old_asian_male/old_lightskinned_male_diffuse2.png'),(8,'young_asian_female/young_lightskinned_female_diffuse3.png')): sv(ld(S+f),'t%d.jpg'%k,90)
def bleed(a):
    # цвет под прозрачностью = средний цвет волос, чтобы не было белой каймы
    w=a[...,3:4];m=(a[...,:3]*w).sum((0,1))/max(w.sum(),1);a[...,:3]=a[...,:3]*w+m*(1-w);return a
sv(bleed(ld('mhassets/hair/short04/short04_diffuse.png')),'t6.webp',86,True)
A=np.zeros((2048,2048,4),'f')
A[1024:,:1024]=ld('mhassets/eyes/materials/brown_eye.png',1024);A[1024:,1024:]=bleed(ld('mhassets/eyebrows/eyebrow004/eyebrow004.png',1024));A[:1024,:1024]=bleed(ld('mhassets/eyelashes/eyelashes01/eyelashes01.png',1024));sv(A,'t7.webp',90,True)
# обзор
P=np.zeros((1024,2304,4),'f');fs=['t0.jpg','t1.jpg','t2.jpg','t3.jpg','t5.jpg','t6.webp','t7.webp','t8.jpg']
for k,f in enumerate(fs):
    a=ld('out/'+f,512);a[...,:3]=a[...,:3]*a[...,3:]+.5*(1-a[...,3:]);a[...,3]=1;x=(k%4)*576;y=(1-k//4)*512;P[y:y+512,x:x+512]=a
i=bpy.data.images.new('p',2304,1024);i.pixels.foreach_set(P.ravel());i.file_format='PNG';i.save(filepath=D+'p3.png')
