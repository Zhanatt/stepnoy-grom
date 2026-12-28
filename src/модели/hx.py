import bpy,bmesh,math,struct,os,sys
from mathutils import Vector,Matrix
from mathutils.bvhtree import BVHTree
S=.175;Y0=.6;Z0=5.01
def G(v): return Vector((v.x*S+.0,(v.z+Z0)*S,-(v.y-Y0)*S))
def GN(n): return Vector((n.x,n.z,-n.y)).normalized()
arm=bpy.data.objects['Armature'];arm.data.pose_position='REST';bpy.context.view_layer.update()
O=[] # треугольники: список вершин
MAP={'Bone':0,'Bone.001':1,'Bone.002':2,'Bone.001_L':2,'Bone.001_R':2,'Bone.003':11,'Bone.004':11}
# k%2 -> x>0
def legs(n,x):
    r=1 if x>0 else 0
    t={'Bone_L':(0,0),'Bone_R':(0,0),'Bone_L.001':(3,1),'Bone_R.001':(3,1),'Bone_L.002':(4,1),'Bone_R.002':(4,1),'Bone_L.003':(0,0),'Bone_R.003':(0,0),'Bone_L.004':(7,1),'Bone_R.004':(7,1),'Bone_L.005':(8,1),'Bone_R.005':(8,1)}
    if n not in t: return None
    b,l=t[n];return b+(r*2 if l else 0)
def ss(a,b,x):
    t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)
def fix(p,w):
    # мягкие переходы у плеча, бедра, основания шеи
    return w
def emit(o,mat,col,dec=None,wf=None):
    if dec:
        m=o.modifiers.new('d','DECIMATE');m.ratio=dec
    dg=bpy.context.evaluated_depsgraph_get();dg.update();e=o.evaluated_get(dg);m=e.to_mesh();m.calc_loop_triangles();uv=m.uv_layers.active;M=e.matrix_world;N=M.to_3x3().inverted().transposed();vg={g.index:g.name for g in o.vertex_groups}
    for t in m.loop_triangles:
        for li in t.loops:
            v=m.vertices[m.loops[li].vertex_index];p=G(M@v.co);n=GN(N@(m.corner_normals[li].vector if hasattr(m,'corner_normals') else v.normal));u=uv.data[li].uv if uv else (0,0);w={}
            if wf: w=wf(p)
            else:
                for g in v.groups:
                    nm=vg.get(g.group);b=MAP.get(nm)
                    if b is None and nm: b=legs(nm,p.x)
                    if b is not None: w[b]=w.get(b,0)+g.weight
                if not w: w={0:1}
            O.append((p,n,(u[0],1-u[1]),col,mat,w))
body=bpy.data.objects['Plane']
emit(body,20,(-1,0,0))
P=[p for p,*_ in O];print('габарит',[round(min(p[i] for p in P),2) for i in range(3)],[round(max(p[i] for p in P),2) for i in range(3)],'треуг',len(O)//3)
def neckw(p):
    # вдоль шеи: от плеч к затылку
    a=Vector((0,1.141,.502));b=Vector((0,1.5225,1.286));t=(p-a).dot(b-a)/(b-a).length_squared
    h=ss(.86,1.06,t);k=ss(-.12,.28,t);return {0:1-k,1:k*(1-h),2:k*h}
emit(bpy.data.objects['BezierCurve'],21,(-2,0,0),.6,neckw)
emit(bpy.data.objects['BezierCurve.005'],21,(-2,0,0),.7,lambda p:{0:1-ss(-.66,-.8,p.z) if p.y>1.02 else 0,11:ss(-.66,-.8,p.z) if p.y>1.02 else 1})
for n in('Sphere','Sphere.002'): emit(bpy.data.objects[n],14,(.012,.008,.006),.12,lambda p:{2:1})
# поверхность спины для потника и седла
dg=bpy.context.evaluated_depsgraph_get();e=body.evaluated_get(dg);m=e.to_mesh();V=[G(e.matrix_world@v.co) for v in m.vertices];T=BVHTree.FromPolygons(V,[tuple(p.vertices) for p in m.polygons])
def shell(z0,z1,yb,off,mat,col,nz=14,na=26,puff=0):
    g=[]
    for i in range(nz+1):
        z=z0+(z1-z0)*i/nz;row=[]
        for j in range(na+1):
            a=(j/na*2-1)*yb;d=Vector((math.sin(a),math.cos(a),0));c=Vector((0,.98,z));h=T.ray_cast(c+d*1.2,-d)
            p=h[0] if h[0] else c+d*.33
            ed=min(1,min(i,nz-i,j,na-j)/1.2);row.append(p+d*(off*(.25+.75*ed)+puff*max(0,math.cos(a*1.6))*(abs(i/nz*2-1)**3)))
        g.append(row)
    L=[]
    for i in range(nz):
        for j in range(na):
            for a,b in((i,j),(i,j+1),(i+1,j+1),(i,j),(i+1,j+1),(i+1,j)):
                L.append((a,b))
    N={}
    for i in range(nz+1):
        for j in range(na+1):
            du=g[min(nz,i+1)][j]-g[max(0,i-1)][j];dv=g[i][min(na,j+1)]-g[i][max(0,j-1)];n=dv.cross(du).normalized()
            if n.dot(g[i][j]-Vector((0,.98,g[i][j].z)))<0:n=-n
            N[i,j]=n
    for a,b in L: O.append((g[a][b],N[a,b],((b/na-.5)*yb*2*.38,a/nz*(z1-z0)),col,mat,{0:1}))
shell(-.34,.3,1.75,.022,7,(-2,0,0));shell(-.2,.2,1.25,.045,2,(.24,.12,.06),14,24,.07)
def tube(pts,r,mat,col,w,n=6):
    R=[]
    for i,p in enumerate(pts):
        d=(pts[min(len(pts)-1,i+1)]-pts[max(0,i-1)]).normalized();x=d.cross(Vector((0,1,0)));x=(x if x.length>.1 else d.cross(Vector((1,0,0)))).normalized();y=d.cross(x);R.append([(p+(x*math.cos(a)+y*math.sin(a))*r,x*math.cos(a)+y*math.sin(a)) for a in[2*math.pi*k/n for k in range(n+1)]])
    for i in range(len(pts)-1):
        for j in range(n):
            for a,b in((i,j),(i+1,j),(i+1,j+1),(i,j),(i+1,j+1),(i,j+1)):
                q=R[a][b];O.append((q[0],q[1],(b*.01,a*.03),col,mat,w(q[0]) if callable(w) else w))
LE=(.16,.08,.04)
def ring(c,ax,off,n=20):
    ax=ax.normalized();u=ax.cross(Vector((1,0,0))).normalized();v=ax.cross(u);r=[]
    for i in range(n+1):
        a=2*math.pi*i/n;d=u*math.cos(a)+v*math.sin(a);h=T.ray_cast(c+d*.6,-d);r.append((h[0] if h[0] else c+d*.1)+d*off)
    return r
hd=Vector((0,1.08-1.5225,1.484-1.286)).normalized();po=Vector((0,1.5225,1.286))
nb=ring(po+hd*.36,hd,.008);tube(nb,.008,2,LE,{2:1});cb=ring(po+hd*.12,(hd+Vector((0,.2,.9))*.5),.008);tube(cb,.008,2,LE,{2:1})
for s in(-1,1):
    a=min(nb,key=lambda p:-p.x*s);b=min(cb,key=lambda p:-p.x*s);tube([a,(a+b)/2+Vector((s*.01,0,0)),b],.007,2,LE,{2:1})
    q=Vector((s*.13,1.42,.22));tube([a.lerp(q,t)+Vector((s*.05*math.sin(t*3.14),-.16*math.sin(t*3.14),0)) for t in[i/10 for i in range(11)]],.006,2,LE,lambda p:neckw(p) if p.z<1.25 else {2:1})
    # стремя
    h=Vector((s*.35,1.2,.06));h=Vector((s*.36,1.2,.1));tube([h,h+Vector((s*.03,-.18,.03)),h+Vector((s*.04,-.3,.06))],.008,2,LE,{0:1});c=h+Vector((s*.04,-.37,.06));tube([c+Vector((0,math.cos(a)*.075,math.sin(a)*.065)) for a in[k*math.pi/6 for k in range(13)]],.008,5,(.35,.34,.33),{0:1})
gr=[]
for a in[(-1.95+3.9*i/20) for i in range(21)]:
    pass
g0=ring(Vector((0,.98,.12)),Vector((0,0,1)),.012,28);tube(g0,.014,2,LE,{0:1})
print('всего треуг',len(O)//3)
# запись с индексами
ix={};vb=bytearray();ib=[]
for p,n,u,c,mt,w in O:
    q=sorted(w.items(),key=lambda x:-x[1])[:4];t=sum(x[1] for x in q) or 1;q=[(b,x/t) for b,x in q]+[(0,0)]*(4-len(q));iw=[int(round(x*255)) for b,x in q];iw[0]+=255-sum(iw)
    k=struct.pack('<8f3f f4B4B',*p,*n,*u,*c,mt,*[b for b,_ in q],*iw)
    if k not in ix: ix[k]=len(ix);vb+=k
    ib.append(ix[k])
open('out/horse.vb','wb').write(vb);open('out/horse.ib','wb').write(struct.pack('<%dI'%len(ib),*ib));print('вершин',len(ix),'индексов',len(ib))
for n,f in(('HorseMain4k00.png','hd'),('HorseMain4k00AO00.png','ha'),('HorseMain4k00Norm00.p','hn'),('Hair12Main2k.png','hh')):
    i=bpy.data.images[n];open('out/'+f+'.bin','wb').write(i.packed_file.data)
