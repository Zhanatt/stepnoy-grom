// ================= биринчи кагылыш: найза алга, найзага илинген душман аны менен кошо кетет
// позы копья: на марше вверх, в атаке вперёд, укол
const kgDir=c=>[Math.sin(c.h),Math.cos(c.h)];
function kgPin(c,v){const d=kgDir(c),L=c.horse?1.5:1.25,w=c.car;w.tip=[c.x+d[0]*L-d[1]*.18,gy(c.x,c.z)+(c.horse?1.95:1.42)+Math.sin(w.t*9)*.03,c.z+d[1]*L+d[0]*.18];const o=w.hb;o.vx=d[0]*c.sp;o.vz=d[1]*c.sp;o.vy=0;v.pin0=v.pin||w.tip;v.pin=w.tip;v.x=w.tip[0];v.z=w.tip[2];
 // таз висит под древком, ноги волочатся
 if(v.rg&&v.rg.V)for(const i of[0,1]){const P=v.rg.P[i],V=v.rg.V[i],T=[w.tip[0]+d[0]*.1,w.tip[1]-.47,w.tip[2]+d[1]*.1];V[0]=o.vx+(T[0]-P[0])*9;V[1]=(T[1]-P[1])*9;V[2]=o.vz+(T[2]-P[2])*9}}
// копьё пробило: тело висит на древке, боец несёт его дальше в гущу
function impale(c,v){if(!v||v.st=='dead'||v.st=='watch'||v.rg||v==pl||v.gst||v.v==2||c.car)return false;const o=byP,f=wrap(v.h-c.h);byP=false;v.im=[0,0,0];if(v.horse)unhorse(v);v.hp=0;kill(v);byP=o;
 const back=Math.abs(f)<PI/2;c.car={v,t:0,d:c.horse?R(1.3,2):R(1,1.7),hb:{yaw:back?PI-c.h:-c.h,vx:0,vy:0,vz:0}};c.sp=Math.max(c.sp,c.horse?9:6);v.hb=c.car.hb;v.pk=c;v.pin=null;kgPin(c,v);bo('cut',v.x,v.z,1,.85);bo('blood',v.x,v.z,.8,.9,.06);kgBl(...c.car.tip,10,kgDir(c));return true}
function kgBl(x,y,z,n,d){for(let i=0;i<n;i++)part(x,y,z,{vx:(d?d[0]*R(.5,3.5):0)+R(-.9,.9),vy:R(-.2,1.8),vz:(d?d[1]*R(.5,3.5):0)+R(-.9,.9),s:R(.015,.045),c:[.2,.012,.01],a:.95,l:R(.45,.9),k:1,g:8})}
function kgDrop(c){const w=c.car;if(!w)return;c.car=0;const v=w.v,d=kgDir(c);v.pin=null;v.pk=null;if(v.rg)for(const q of v.rg.V){q[0]=d[0]*c.sp*.8+R(-.5,.5);q[1]=R(-.3,.8);q[2]=d[1]*c.sp*.8+R(-.5,.5)}c.cd=R(.3,.8);c.im1=1;if(w.tip)kgBl(...w.tip,6,d)}
// живой боец, что бежит в первую стычку или уже несёт врага на копье
function kgRun(u,dt){if(u.st=='dead')return false;const w=u.car;
 if(!w){const q=u.rsh;if(!q)return false;const v=q.v;q.t+=dt;const dx=v.x-u.x,dz=v.z-u.z,D=Math.hypot(dx,dz);if(v.st=='dead'||v.gone||q.t>2.2){u.rsh=0;return false}u.h+=wrap(Math.atan2(dx,dz)-u.h)*Math.min(1,dt*9);u.sp=mix(u.sp,u.horse?12:7.2,Math.min(1,dt*5));kgMv(u,dt);if(D<(u.horse?2.6:1.9)){u.rsh=0;kgHit(u,v)}return true}
 w.t+=dt;const q=w.t/w.d;if(q>=1){kgDrop(u);return false}u.sp=mix(u.horse?11:6.6,u.horse?5:1.4,q*q);kgMv(u,dt);kgPin(u,w.v);
 // кого зацепил по дороге — отлетает
 for(const o of us)if(o.team!=u.team&&o!=w.v&&o.st!='dead'&&o.st!='watch'&&!o.horse&&!(o.tr>time)&&Math.hypot(o.x-w.tip[0],o.z-w.tip[2])<.95){o.tr=time+1;hit(o,R(22,60),u.x,u.z,{big:1,pw:R(3.5,5)})}return true}
function kgMv(u,dt){const d=kgDir(u);u.st='go';u.t=0;u.x+=d[0]*u.sp*dt;u.z+=d[1]*u.sp*dt;u.vx=d[0]*u.sp;u.vz=d[1]*u.sp;u.ph+=u.horse?dt*HF(u.sp):u.sp*dt*(MD.on?2.37:2.1);u.sit=mix(u.sit??0,u.horse?1:0,Math.min(1,dt*5));obs(u,u.horse?.8:.35);if(Math.random()<dt*6)dust(u.x,u.z,1,.8,.2)}
function kgHit(u,v){u.im1=1;if(u.v==3&&Math.random()<.85&&impale(u,v))return;if(v.st!='dead')hit(v,u.horse?R(30,70):R(22,60),u.x,u.z,{big:1,pw:R(4,6.5)})}
// обычный пеший боец разбегается в первый раз
const kgCh=(u,t,D)=>!u.im1&&t!=pl&&!t.gst&&u.v!=2&&D<32&&t.st!='watch';
function kgFoot(u,t,D){if(!kgCh(u,t,D)||D>1.95||u.sp<3.4)return false;kgHit(u,t);return true}
// бойцы — команда: вдвоём на одного, но не толпой; выручают своего; в атаку идут вровень, плечом к плечу
function mate(u,f){const n=(f.tn||0)-(u.tg==f?1:0);let d=n>1?(n-1)*1.7:0;const m=f.tg;if(m&&m!=u&&m.team==u.team&&m.st!='dead'&&(m.st=='stag'||m.hp<30||f.st=='wind'))d-=1.4;return d}
function pace(u,t,x,z,D){if(!(u.pcT>time)){u.pcT=time+R(.2,.3);let n=0,a=0,s=0;for(const o of us){if(o==u||o.team!=u.team||o.horse||o.st!='go'||o.reg&&o.sp<.5)continue;const p=o.x-u.x,q=o.z-u.z;if(p*p+q*q>80)continue;n++;a+=p*x+q*z}a=n?a/n:0;u.pc=D>4.5&&n>1?cl(1+a*.11,.62,1.22):1;
  // первый держит врага спереди, второй заходит сбоку
  u.side_=(t.tn||0)>1&&t.tg&&t.tg!=u&&t!=pl?Math.sign((t.tg.x-t.x)*z-(t.tg.z-t.z)*x)||1:0}return u.pc}
function kgStep(dt){for(const u of us)u.tn=0;for(const u of us)if(u.tg&&u.st!='dead'&&u.st!='watch')u.tg.tn=(u.tg.tn||0)+1;for(const u of us){if(u.pk&&(u.pk.st=='dead'||u.pk.gone||!u.pk.car||u.pk.car.v!=u)){const c=u.pk;if(c.car&&c.car.v==u)kgDrop(c);else{u.pin=null;u.pk=null}}if(u.st=='dead')continue;const t=u.tg,g=u.car||u.rsh||(u.reg&&u.reg.cg>.35)||u.v==3&&t&&t.st!='dead'&&Math.hypot(t.x-u.x,t.z-u.z)<13||!u.im1&&t&&t!=pl&&t.st!='dead'&&u.sp>4&&Math.hypot(t.x-u.x,t.z-u.z)<22?1:0;u.cgk=mix(u.cgk||0,g,1-Math.exp(-dt*6))}ctrStep(dt)}
// рука с оружием: копейщик держит копьё иначе, чем саблю
function kgArm(u,k){const c=u.cgk||0,e=x=>x*x*(3-2*x);if(u.v!=3)return u.st=='go'&&c>.02&&u.v!=2?mixA(k,PO.w0,c*.75):k;const L=PO.lv.slice();L[3]-=u.horse?.3:cl(u.sp*.085,0,.52);const b=mixA(u.reg?PO.up:PO.gd,L,c);if(u.st=='go')return b;if(u.st=='wind')return mixA(PO.lv,PO.tw,e(cl(u.t/(u.wd*.7))));if(u.st=='str')return mixA(mixA(PO.tw,PO.ts,e(cl(u.t/.13))),PO.lv,e(cl((u.t-.26)/.24)));return k}
// полк на полк: передние ряды сшибаются, ближние к зрителю — живыми парами
function kgClash(pickF,p,q,cx,cz,ux,uz,w){const L=boL(),lx=uz,lz=-ux,P=[];if(Math.hypot(cx-L.x,cz-L.z)-w/2>75)return;for(let t=-w/2;t<w/2;t+=1.7){const x=cx+lx*t,z=cz+lz*t,d=Math.hypot(x-L.x,z-L.z);if(d<52)P.push([d,x,z])}P.sort((a,b)=>a[0]-b[0]);let n=0,bu=100-us.filter(u=>!u.rg).length;
 for(const[,x,z]of P){if(n>=18||bu<2)break;const c=pickF(p,x-ux*1.5,z-uz*1.5),v=c&&pickF(q,x+ux*1.5,z+uz*1.5);if(!v)break;n++;bu-=2;c.h=Math.atan2(v.x-c.x,v.z-c.z);c.sp=Math.max(c.sp,p.v,5);c.cgk=1;c.im1=0;c.rsh={v,t:0}}
 if(n){shake=Math.min(1.3,shake+.7);for(let i=0;i<9;i++){const r=P[Math.random()*Math.min(P.length,14)|0];bo(['met','cut','land','met','blood'][i%5],r[1],r[2],1,R(.8,1.1),i*.065)}}}
