// ================= ат чабыш: скачки по записям Игр кочевников и камеры на голове жокея
// трасса — скруглённый овал вокруг айыла, песок между белыми перилами; s — метры от финиша, d — вбок (плюс наружу)
const ATA=165,ATB=135,ATQ=2.6,ATW=9.6,ATN=960,ATL=3,at={on:0,ph:'',t:0,R:[],res:[],auto:0,wt:9,cd:0,E:1};
const atD=(x,z)=>{const a=Math.abs(x)/ATA,b=Math.abs(z)/ATB,F=Math.pow(Math.pow(a,ATQ)+Math.pow(b,ATQ),1/ATQ)||1e-4,k=Math.pow(F,1-ATQ);return(F-1)/Math.hypot(Math.pow(a,ATQ-1)*k/ATA,Math.pow(b,ATQ-1)*k/ATB)};
const ATP=(()=>{const P=[];let n=ATN*8,q=[],L=0;const f=t=>{const s=Math.sin(t),c=Math.cos(t),r=Math.pow(Math.pow(Math.abs(s)/ATA,ATQ)+Math.pow(Math.abs(c)/ATB,ATQ),-1/ATQ);return[s*r,c*r]};for(let i=0;i<=n;i++){const p=f(i/n*2*PI);if(i)L+=Math.hypot(p[0]-q[i-1][0],p[1]-q[i-1][1]);q.push([...p,L])}let j=0;for(let i=0;i<ATN;i++){const s=i*L/ATN;while(q[j+1][2]<s)j++;const k=(s-q[j][2])/(q[j+1][2]-q[j][2]);P.push([mix(q[j][0],q[j+1][0],k),mix(q[j][1],q[j+1][1],k)])}for(let i=0;i<ATN;i++){const a=P[(i+1)%ATN],b=P[(i+ATN-1)%ATN];P[i][2]=Math.atan2(a[0]-b[0],a[1]-b[1])}P.L=L;return P})();
// точка трассы на отметке s со сдвигом d
const atXY=(s,d=0)=>{const u=((s/ATP.L%1)+1)%1*ATN,i=u|0,k=u-i,a=ATP[i%ATN],b=ATP[(i+1)%ATN],h=a[2]+wrap(b[2]-a[2])*k;return[mix(a[0],b[0],k)-Math.cos(h)*d,mix(a[1],b[1],k)+Math.sin(h)*d,h]};
const atS=(o)=>{let i=o.si;if(i==null){i=0;let b=1e9;for(let k=0;k<ATN;k++){const q=(ATP[k][0]-o.x)**2+(ATP[k][1]-o.z)**2;if(q<b){b=q;i=k}}}for(let n=0;n<40;n++){const e=k=>{const p=ATP[(k+ATN)%ATN];return(p[0]-o.x)**2+(p[1]-o.z)**2},c=e(i);if(e(i+1)<c)i=(i+1)%ATN;else if(e(i-1)<c)i=(i+ATN-1)%ATN;else break}o.si=i;const p=ATP[i],x=o.x-p[0],z=o.z-p[1];o.d=z*Math.sin(p[2])-x*Math.cos(p[2]);return i*ATP.L/ATN+x*Math.sin(p[2])+z*Math.cos(p[2])};
const atR=()=>[pl.hs,...us];
function atH(on){if(!at.H1){at.H0=(kb.H0||HM).slice();const H=at.H1=at.H0.slice(),h0=(x,z)=>{const u=cl((x-GO)/GS,0,GN-1.01),v=cl((z-GO)/GS,0,GN-1.01),i=u|0,j=v|0,a=u-i,b=v-j,q=at.H0;return mix(mix(q[i+j*GN],q[i+1+j*GN],a),mix(q[i+j*GN+GN],q[i+1+j*GN+GN],a),b)};
 const A=ATP.map(p=>h0(p[0],p[1])),Y=A.map((_,i)=>{let s=0,w=0;for(let k=-34;k<=34;k++){const q=1-Math.abs(k)/35;s+=A[(i+k+ATN)%ATN]*q;w+=q}return s/w});
 for(let j=0;j<GN;j++)for(let i=0;i<GN;i++){const x=GO+i*GS,z=GO+j*GS,d=atD(x,z);if(Math.abs(d)>34)continue;const o={x,z},s=atS(o)/ATP.L*ATN,a=Math.floor(s),y=mix(Y[(a+ATN)%ATN],Y[(a+1+ATN)%ATN],s-a);H[i+j*GN]=mix(H[i+j*GN],y,1-ss(12.5,32,Math.abs(d)))}
 const g=(a,b)=>H[cl(a,0,GN-1)+cl(b,0,GN-1)*GN],nr=(i,j)=>nrm([g(i-1,j)-g(i+1,j),4,g(i,j-1)-g(i,j+1)]),D_=[],Q=(i,j)=>D_.push(GO+i*GS,H[i+j*GN],GO+j*GS,...nr(i,j));for(let j=0;j<GN-1;j++)for(let i=0;i<GN-1;i++){Q(i,j);Q(i+1,j+1);Q(i+1,j);Q(i,j);Q(i,j+1);Q(i+1,j+1)}at.T=vao(D_,[3,3])}
 HM.set(on?at.H1:at.H0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,hmT);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,GN,GN,gl.RED,gl.FLOAT,HM);gl.activeTexture(gl.TEXTURE0);
 if(on&&!at.M){const W_=[.8,.78,.72];for(const e of[-1,1]){const d=e*(ATW+.35),m=ATN/3;for(let i=0;i<m;i++){const s=i*ATP.L/m,p=atXY(s,d),q=atXY(s+ATP.L/m,d),y=gy(p[0],p[1]),z=gy(q[0],q[1]);tube(0,[[p[0],y-.3,p[1]],[p[0],y+1.12,p[1]]],.038,6,W_,{n:6});for(const h of[1.12,.62])tube(0,[[p[0],y+h,p[1]],[q[0],z+h,q[1]]],h>1?.05:.032,6,W_,{n:6})}}
  // ворота финиша: столбы, полотнище, солнце
  const P=[-1,1].map(e=>atXY(0,e*(ATW+.9))),y=Math.max(...P.map(p=>gy(p[0],p[1])));for(const p of P){tube(0,[[p[0],y-1.5,p[1]],[p[0],y+6.6,p[1]]],.11,6,[.42,.05,.035],{n:12});ball(0,p[0],y+6.75,p[1],.2,.2,.2,5,GD,{n:12})}
  {const a=P[0],b=P[1],U=[],V=[];for(let j=0;j<=4;j++)for(let i=0;i<=24;i++){const k=i/24;U.push([mix(a[0],b[0],k)+Math.sin(k*19+j*.5)*.05,y+6.3-j*.36-Math.sin(k*PI)*.28,mix(a[1],b[1],k)]);V.push([k*20,j*.36])}grid(U,V,24,4,0,[.5,.03,.025],0);for(let i=0;i<5;i++){const k=(i+1)/6,c=[mix(a[0],b[0],k),y+5.55-Math.sin(k*PI)*.28,mix(a[1],b[1],k)];for(const s of[-1,1])loft(0,[[.0,.42],[.03,.4],[.04,0]],0,[.85,.55,.08],{n:24,m:M(T(c[0]+s*.09,c[1],c[2]),RZ(-s*PI/2))})}}at.M=mk();
  // камча
  tube(0,[[0,.06,0],[0,-.3,0]],.012,6,[.25,.13,.07]);tube(0,[[0,-.3,0],[0,-.42,-.03],[0,-.58,-.1],[0,-.72,-.2]],q=>.01*(1-q*.7),2,[.08,.05,.03],{n:5});at.W=mk();tube(0,[[0,0,-.07],[0,0,.34]],.014,6,[.25,.13,.07]);at.H=mk();tube(0,[[0,0,0],[0,-.5,0],[0,-1,0]],.0045,2,[.1,.06,.035],{n:6,fl:.45});at.L=mk();
  tube(0,[[0,-.3,0],[0,3.6,0]],.03,6,WD);{const A=[],B_=[];for(let j=0;j<=4;j++)for(let i=0;i<=8;i++){A.push([.03+i*.12,3.5-j*.17,Math.sin(i*.8)*.07]);B_.push([i*.12,j*.17])}grid(A,B_,8,4,9,[.6,.04,.03],0)}at.F=mk()}}
const ATNM=[['Эрлан','Бакыт','Нурбек','Азамат','Тилек'],['Батбаяр','Ганзориг','Энхболд','Сүхбат','Мөнхбат','Тэмүүжин']];
function atStart(){if(!at.on){at.N=npcs.map(n=>({...n}));at.O=OB.slice();at.S=sheep.map(n=>({...n}));atH(1);at.on=1;OB.length=0;OB.push(...at.O.filter(q=>!q[3]&&Math.abs(atD(q[0],q[1]))>q[2]+11));
  // зрители у финиша, снаружи перил и немного внутри
  const base=at.N.filter(n=>!n.tm);npcs=[];const pc=[[.5,.05,.05],[.12,.25,.32],[.45,.28,.08],[.3,.08,.2],[.14,.28,.15],[.42,.36,.27],[.08,.1,.22]],crw=(s,d,i,e)=>{const kd=[2,0,2,1,0,2,0,2,1,2][(i*7+(s|0)&1023)%10],bk=base.filter(n=>n.k==kd),n={...bk[i%bk.length]},p=atXY(s,e*d);Object.assign(n,{x:p[0],z:p[1],hx:p[0],hz:p[1],cook:false,tx:null,fr:0,cr:0,sp:0,t:9,at:1,h:p[2]+e*PI/2,ph:R(6),...(()=>{const q=v=>{const m=(v[0]+v[1]+v[2])/3,k=R(.45,.8);return v.map(x=>(x*.6+m*.4)*k)};return{c1:q(pc[Math.random()*7|0]),c2:q(n.c2)}})(),tc:n.k!=1&&i%6==2?1:0,s:n.k==1?R(.6,.74):R(.93,1.03),say:R(3)});npcs.push(n)};
  for(let i=0;i<156;i++){const e=i%6==5?-1:1;crw(-52+(i/156)*96+R(-.5,.5),ATW+1.7+(i%4)*.95+R(.3),i,e)}
  // кучки болельщиков вдоль всей трассы
  for(let g=1;g<8;g++)for(let i=0;i<8;i++)crw(g*ATP.L/8+R(-5,5),ATW+1.9+(i%2)*1+R(.3),i+g,1)
  for(const q of sheep)if(Math.abs(atD(q.x,q.z))<16)q.x*=.7}
 if(MD.on&&!KG_)KG_=KAM.map(f=>f());us=[];Object.assign(at,{ph:'line',pt:0,t:0,res:[],pl:0,E:1,wt:9,cd:0,sayT:4,tip:0,ld:0,lp:0,cr:0,A:null,sm:0,near:null});kb.cn=kb.tb=null;kb.ln=0;kb.ch=0;kb.thr=9;kb.lift=1;
 // манера: 0 ведёт с начала, 1 держится в группе, 2 копит силы на последний круг
 let a=0,b=0;const ord=[...Array(12).keys()].sort(()=>Math.random()-.5).filter(i=>i!=8);for(let i=0;i<11;i++){const t=i<5?0:1,g=ord[i],u=unit(1,t,0,0,{horse:1,kb:1,at:1,sit:1,off:0,k1:R(.85,1.15),s:R(.9,.99),c:[[.3,.16,.08],[.16,.09,.055],[.42,.34,.26],[.12,.08,.06],[.36,.2,.1]][i%5].map(v=>v*R(.85,1.15)),sk:R(.985,1.012)});Object.assign(u,{nm:ATNM[t][t?b++:a++],st_:i%3,E:1,g_:g})}
 Object.assign(pl.hs,{team:0,me:1,sk:1,s:1,k1:1,g_:8,nm:'Ты',E:1,dr:0,st_:1});pl.mt=true;pl.eh=1;for(const o of atR()){const p=atXY(-2-(o.g_>5?4.2:0),-7.2+(o.g_%6)*2.75+(o.g_>5?1.2:0));Object.assign(o,{x:p[0],z:p[1],h:p[2],sp:0,hg:0,th:0,rT:0,tu:0,h0:null,s0:null,bk:0,si:null,fin:0,bo:0,wh:9,ld_:null,lane:-7.2+(o.g_%6)*2.75,rt:R(0,.35),pr:null,ph:R(6),sv:0})}
 at.p0=[pl.hs.x,pl.hs.z,pl.hs.h];Object.assign(pl,{x:pl.hs.x,z:pl.hs.z,yaw:PI-pl.hs.h,pit:-.07,vx:0,vz:0,dodge:0});pl.y=gy(pl.x,pl.z)}
function atLeave(){if(!at.on)return;at.on=0;atH(0);OB.length=0;OB.push(...at.O);npcs=at.N;sheep.forEach((n,i)=>Object.assign(n,at.S[i]));us=[];$('ats').style.display=$('atr').style.display=$('ate').style.display='none'}
// ---- силы коня: чем выше ход, тем дороже каждый метр; за чужой спиной легче
const atC=13.7,atMx=o=>16*(o.sk||1)*(o.E>0?1:.84)*(.94+.06*cl(o.E*5));
const atLv=()=>[{v:.972,e:1.5},{v:.99,e:1.28},{v:1.006,e:1.08}][kb.lv];
function atRun(o,go,dt){// go: желаемый ход
 const e=.7,sl=(gy(o.x+Math.sin(o.h)*3,o.z+Math.cos(o.h)*3)-gy(o.x-Math.sin(o.h)*3,o.z-Math.cos(o.h)*3))/6;let dr=0;for(const q of atR())if(q!=o&&q.sp>8){const x=q.x-o.x,z=q.z-o.z,f=x*Math.sin(o.h)+z*Math.cos(o.h),l=x*Math.cos(o.h)-z*Math.sin(o.h);if(f>1.8&&f<8.5&&Math.abs(l)<1.5)dr=Math.max(dr,1-ss(5,8.5,f)*.7)}o.dr=mix(o.dr||0,dr,1-Math.exp(-dt*3));
 o.bo=Math.max(0,(o.bo||0)-dt);const mx=atMx(o)+(o.bo>0&&o.E>0?1.7:0);let v=Math.min(go,mx)+(o.bo>0&&o.E>0?.4:0);if(v>5)v-=cl(sl,-.12,.14)*11;const a=v-o.sp;o.sp+=a>0?Math.min(a*1.6,mix(4.6,1.3,cl(o.sp/16)))*dt:Math.max(a*1.5,go<1?-6:-3.2)*dt;
 const w=Math.max(0,o.sp-12.4);o.E=cl(o.E+dt*(w>0?-.0024*Math.pow(w,1.55)*(1-.42*o.dr)*(o.me?1:atLv().e*(1-.3*(o.bh||0))):o.sp<11.8?.011:.003))}
const atWh=o=>{o.bo=1.7;o.E=cl(o.E-.03);{const d=Math.hypot(o.x-pl.x,o.z-pl.z);if(o.me)zv1('k'+(Math.random()*3|0),.6,R(.96,1.05));else if(d<16)zv1('k'+(Math.random()*3|0),.28/(1+d*.15),R(.9,1.1),panO(o))}if(o.me)at.wt=0;else o.wh=0};
function atBr(o,dt){o.ph+=dt*(o.me?0:HF(o.sp));if(!o.me&&o.nr_)hoof(o,.3);
 // пыль шлейфом и комья из-под задних копыт
 if(o.sp>7){const d=Math.hypot(o.x-pl.x,o.z-pl.z),x=o.x-Math.sin(o.h)*1.1,z=o.z-Math.cos(o.h)*1.1;if(d<120&&Math.random()<dt*(d<45?20:8))dust(x,z,1,1.7+o.sp*.05,o.me?.12:.4);if(d<26&&!o.me&&Math.random()<dt*20)for(let i=0;i<2;i++)part(x+R(-.25,.25),gy(x,z)+.12,z+R(-.25,.25),{vx:Math.sin(o.h)*(o.sp*.45-R(2,5))+R(-1.2,1.2),vz:Math.cos(o.h)*(o.sp*.45-R(2,5))+R(-1.2,1.2),vy:R(2.2,4.6),g:9.8,s:R(.025,.06),gs:0,a:.95,l:R(.6,1),c:[.24,.17,.1]})}}
// перила: конь трётся боком и теряет ход
function atWall(o,dt){const m=ATW-.55;if(Math.abs(o.d)>m){const e=Math.sign(o.d),p=ATP[o.si],k=Math.abs(o.d)-m;kbMv(o,Math.cos(p[2])*e*k,-Math.sin(p[2])*e*k);const df=wrap(o.h-p[2]);o.sp*=1-dt*(.04+Math.min(.16,Math.abs(df)*2));if(df*e<0)o.h=p[2];if(!(o.wT>time)&&Math.abs(df)>.06){o.wT=time+.7;thud(.3*vol(o.x,o.z));if(o.me){shake=Math.max(shake,.35);hint('Перила! Держись дороги',1.2)}}}}
// бок о бок: корпуса расталкиваются, ход почти не падает; сзади в круп — задний придерживает
function atBump(dt){const L=atR();for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],X=b.x-a.x,Z=b.z-a.z;if(X*X+Z*Z>9)continue;const sn=Math.sin(a.h),cs=Math.cos(a.h),f=X*sn+Z*cs,l=X*cs-Z*sn,F=2.45,W=.98,af=Math.abs(f),al=Math.abs(l);if(af>=F||al>=W)continue;const e=l<0?-1:1;
 if(F-af<(W-al)*1.1){const q=f>0?a:b,p=f>0?b:a,k=(F-af)*Math.min(1,dt*9);kbMv(q,-Math.sin(q.h)*k,-Math.cos(q.h)*k);if(q.sp>p.sp){if(q.sp-p.sp>2&&!(q.bT>time)){q.bT=time+.7;thud(.25*vol(q.x,q.z));if(q.me)shake=Math.max(shake,.4)}q.sp=mix(q.sp,p.sp,Math.min(1,dt*7))}}
 else{const k=(W-al)*.5*Math.min(1,dt*16)*e;kbMv(a,-cs*k,sn*k);kbMv(b,cs*k,-sn*k);const c=(Math.sin(wrap(a.h-b.h))*Math.max(a.sp,b.sp))*e;if(c>.5){a.h-=e*Math.min(.9*dt,c*.02);b.h+=e*Math.min(.9*dt,c*.02)}if(c>1.1&&!(a.bT>time)){a.bT=b.bT=time+.55;const v=vol(a.x,a.z);thud(Math.min(.5,.15+c*.08)*v);dust((a.x+b.x)/2,(a.z+b.z)/2,3,1);if(a.me||b.me)shake=Math.max(shake,Math.min(.7,.2+c*.1));a.sp-=Math.min(.35,c*.1);b.sp-=Math.min(.35,c*.1)}}}}
const atDone=o=>o.fin>0;
function atU(o,dt){const L=atR(),s=atS(o),left=ATL*ATP.L-(o.pr||0),lv=atLv();let v=0;
 if(at.ph!='line'&&(o.rt-=dt)<0){const k=o.st_||0,pg=cl((o.pr||0)/(ATL*ATP.L)),mm=pl.hs.pr||0;
  // запас сил против остатка пути решает, когда выжимать коня
  v=(k==0?14.05:k==1?13.85:13.65)+(o.E-(1-pg))*(k==0?2.2:3.4);const need=left<560?560:left<330?330:0;if(left<(k==0?300:k==1?420:520)&&o.E>.03)v=16.6;if((o.pr||0)<90)v=15+(k==0?.8:0);
  const ld=at.top||0,bh=ld-(o.pr||0);if(left>300)v+=cl((bh-12)*.02,-.1,1.1);o.bh=cl((bh-15)/60);
  // чуть держатся рядом с игроком, чтобы борьба шла до конца
  if(!at.auto&&left>300)v+=cl((mm-(o.pr||0))*.02,[-1.1,-.8,-.35][kb.lv],.5);v*=lv.v*(o.sk||1);if(left<260&&o.E>.05&&!(o.bo>0)&&Math.random()<dt*.75)atWh(o);if(atDone(o))v=Math.max(5,o.sp-3)}
 // полоса: внутрь короче, но впереди идущего надо объехать
 let tl=o.lane,bk=null,bf=9.5;for(const q of L)if(q!=o){const f=(q.x-o.x)*Math.sin(o.h)+(q.z-o.z)*Math.cos(o.h),l=(q.d||0)-(o.d||0);if(f>.5&&f<bf&&Math.abs(l)<1.35){bf=f;bk=q}}
 o.lt=(o.lt||0)-dt;if(o.lt<0){o.lt=R(.35,.7);const fr=d=>{let c=0;for(const q of L)if(q!=o){const f=(q.x-o.x)*Math.sin(o.h)+(q.z-o.z)*Math.cos(o.h),l=Math.abs((q.d||0)-d);if(l<1.6&&f>-2.8&&f<10)c+=(1.6-l)*(f<2.8?3:q.sp<v-.2?1.5:.15)}return c};const early=(o.pr||0)<130;let b=1e9,bd=tl;for(let d=-8.3;d<8.4;d+=1.1){const c=fr(d)*1.5+(early?Math.abs(d-o.lane)*.2:(d+8.3)*.055)+Math.abs(d-(o.d||0))*.14;if(c<b){b=c;bd=d}}o.lane=bd}
 if(bk&&bf<3.4&&bk.sp<v)v=Math.min(v,bk.sp+(bf-2.9)*1.2);
 const la=Math.max(7,o.sp*.95),p=atXY(s+la,o.lane),df=wrap(Math.atan2(p[0]-o.x,p[1]-o.z)-o.h),w=Math.min(1.8,8.5/Math.max(1,o.sp));o.h+=cl(df*3.2,-w,w)*dt;atRun(o,v,dt);o.x+=Math.sin(o.h)*o.sp*dt;o.z+=Math.cos(o.h)*o.sp*dt;if(!o.me){o.wh+=dt;atBr(o,dt)}}
// ход коня игрока
function atSp(dt){const hs=pl.hs;if(at.ph=='line'||at.auto)return hs.sp;const go=at.ph=='end'||over?6:key.KeyW?(key.ShiftLeft||key.ShiftRight?16.6:atC):key.KeyS?0:9;atRun(hs,go,dt);return hs.sp}
const atPl=()=>{const m=pl.hs;return 1+atR().filter(o=>o!=m&&(o.fin?!m.fin||o.fin<m.fin:!m.fin&&o.pr>m.pr)).length};
const atOrd=()=>atR().sort((a,b)=>a.fin&&b.fin?a.fin-b.fin:a.fin?-1:b.fin?1:b.pr-a.pr);
function atStep(dt){if(!at.on||dt<=0)return;const hs=pl.hs,A=at.auto;at.pt+=dt;at.wt+=dt;at.cd-=dt;
 if(at.ph=='line'){hs.sp=0;const p=at.p0;pl.x=p[0]-Math.sin(p[2])*.12;pl.z=p[1]-Math.cos(p[2])*.12;hs.x=p[0];hs.z=p[1];hs.h=p[2];for(const u of us)if(!(u.rT>time)&&Math.random()<dt*.12){u.rT=time+.6;u.rA=R(.1,.3)}
  const n=Math.ceil(3.6-at.pt);if(n!=at.cn&&n<4&&n>0){at.cn=n;hint(['','Бир','Эки','Үч'][n],.9);drum(.9)}if(at.pt>3.6){at.ph='run';hint('Чап! Держи W, Shift — в полный мах',2.6);say(SAY.atg,'Аксакал',1,1);for(const u of atR()){u.rT=time+.35;u.rA=.16}}}
 if(A&&at.ph!='line'){if(at.A)Object.assign(hs,at.A);atU(hs,dt);at.A={x:hs.x,z:hs.z,h:hs.h,sp:hs.sp};pl.x=hs.x;pl.z=hs.z;pl.vx=pl.vz=0;pl.yaw=PI-hs.h+(at.vy||0)}
 if((at.nt=(at.nt||0)-dt)<0){at.nt=.4;us.map(u=>[(u.x-pl.x)**2+(u.z-pl.z)**2,u]).sort((a,b)=>a[0]-b[0]).forEach(([d,u],i)=>u.nr_=i<2&&d<256)}if(at.ph!='line'){at.t+=dt;atBump(dt)}at.top=Math.max(...atR().map(o=>o.pr||0));
 const LN=ATP.L;for(const o of atR()){const s=atS(o);if(o.pr==null)o.pr=s>LN/2?s-LN:s;else{let q=s-((o.pr%LN)+LN)%LN;q-=Math.round(q/LN)*LN;const w=o.pr;o.pr+=q;if(!o.fin&&o.pr>=LN*ATL){o.fin=at.t-(o.pr-LN*ATL)/Math.max(1,o.sp);at.res.push(o);if(o==hs)atFin();else if(at.res.length==1){}}}if(at.ph!='line')atWall(o,dt)}
 if(A&&at.A)Object.assign(at.A,{x:hs.x,z:hs.z,h:hs.h,sp:hs.sp});atBr(hs,dt);
 // дорога сама ведёт взгляд: игрок выбирает полосу
 if(!A&&at.ph!='line'&&hs.sp>3){const p=ATP[hs.si],q=ATP[(hs.si+6)%ATN],c=wrap(q[2]-p[2])/(6*LN/ATN);pl.yaw-=c*hs.sp*dt}
 const left=LN*ATL-hs.pr;if(at.ph=='run'){const lp=cl(Math.floor(hs.pr/LN),0,ATL-1);if(lp!=at.lp){at.lp=lp;drum(1.1);if(lp==ATL-1){title('Акыркы айлампа','Последний круг. Выжимай коня',2600);say(SAY.atl,'Аксакал',1,1)}else hint('Круг '+(lp+1)+' из '+ATL,2)}
  if(!at.tip&&hs.pr>110){at.tip=1;hint('Прижмись к внутренним перилам: там путь короче',2.6)}if(at.tip==1&&hs.pr>330){at.tip=2;hint('Встань за чужой спиной: конь бережёт силы',2.6)}
  // плотный финиш — замедление
  if(!at.sm&&left<16&&left>0&&us.some(u=>Math.abs(u.pr-hs.pr)<3.5)){at.sm=1;slowT=1.1}
  at.sayT-=dt;if(at.sayT<0){const cr_=atCrD()<45;at.sayT=cr_?R(5,7):R(9,14);say(cr_?SAY.atz:left<330?SAY.atf:hs.E<.2?SAY.att:SAY.atr,cr_?'Болельщик':'Жигит',.9)}
  const f=us.reduce((a,b)=>b.pr>a.pr?b:a,us[0]);const t=f.pr>hs.pr+5?f.team:hs.pr>f.pr+5?0:at.ld;at.lc=t==at.ld?0:(at.lc||0)+dt;if(at.lc>3)at.ld=t}
 for(const n of npcs){n.tx=null;n.t=9;let b=pl,bd=1e9;for(const o of atR()){const d=(o.x-n.x)**2+(o.z-n.z)**2;if(d<bd){bd=d;b=o}}if(bd<1600)n.h+=cl(wrap(Math.atan2(b.x-n.x,b.z-n.z)-n.h),-1.2,1.2)*Math.min(1,dt*4);n.ch_=bd<900?mix(n.ch_||0,1,Math.min(1,dt*4)):mix(n.ch_||0,0,Math.min(1,dt*2))}
 if(at.ph=='end'&&at.pt>8.5&&!won){won=true;stT=6}}
function atFin(){const p=atPl(),hs=pl.hs;at.ph='end';at.pt=0;at.pl=p;const w=at.res.find(o=>o!=hs),gap=p==1?null:hs.fin-at.res[0].fin;title(['','Биринчи!','Экинчи!','Үчүнчү!'][p]||p+'-е место',p==1?'Твой конь первый у финиша':'Первым пришёл '+at.res[0].nm+', '+(gap<.35?'всего на '+gap.toFixed(2)+' с раньше':'разрыв '+gap.toFixed(1)+' с'),4200);if(p<4)say(SAY.atw,'Жигит',1,1)}
function atKey(c){if(c=='Space')atDown(0);if(c=='KeyP')mTog()}
function atDown(){if(at.ph!='run'||at.cd>0)return;const hs=pl.hs;at.cd=1.15;if(hs.E<.03){hint('Конь выдохся. Дай ему отдышаться',1.6);return}atWh(hs);shake=Math.max(shake,.12)}
Object.assign(SAY,{atg:[['Чап, балдар!','Скачите, ребята!']],atr:[['Атыңды аяба!','Не жалей коня!'],['Аркасына кир!','Встань ему за спину!'],['Ичин ал!','Бери внутреннюю дорожку!']],att:[['Атың чарчады, тарт!','Конь устал, придержи!']],atl:[['Акыркы айлампа!','Последний круг!']],atf:[['Камчылан!','Подгоняй камчой!'],['Чу, чу, жаныбар!','Но, но, родимый!']]});
// ---- руки игрока: повод, толчок в такт скачку, камча
function atVM(dr,iv){if(!kb.vs)return;const h=kb.vs.slice(0,3);h[0]+=lagX;h[1]+=lagY;put(0,M(iv,T(h[0]+.01,h[1]+.02,h[2]-.03),RZ(-.35+at.wr*.5),RX(-.55+at.wr*2.3)));dr(at.W,C1T[0],C2T[0]);
 // повод: от кулака к удилам, с поправкой на другой угол зрения рук
 const q=at.fo||1,hs=pl.hs,V=view(eyeW,lookW,upV());for(const e of[1,-1]){const o=e>0?h:kb.vs.slice(3,6);if(e<0){o[0]+=lagX;o[1]+=lagY}const w=MD.hd?MD.mouth(-e):[0,0,0],c=ap(V,w);if(!MD.hd||c[2]>-.3)continue;put(0,mul(iv,aim([o[0]-.01*e,o[1]-.01,o[2]-.04],[c[0]*q,c[1]*q,c[2]],1)));dr(at.L,C1T[0],C2T[0])}put(0,I)}
function atHand(a,d){const hs=pl.hs,g=gal(hs.sp),p=cl((hs.sp-13.6)/2.4),s=Math.sin(hs.ph+.5);for(const h of[a,d]){h[1]-=.02*g*s;h[2]-=(.03+.07*p)*g*(.5+.5*s)}const w=at.wt,r=w<.16?ss(0,.16,w):w<.36?1-ss(.2,.34,w)*1.45:w<.7?-.45*(1-ss(.4,.7,w)):0;a[0]+=.1*Math.abs(r);a[1]+=r>0?.3*r:.12*r;a[2]+=r>0?.1*r:-.3*r;at.wr=r;at.ha=a}
function atDraw(dr){dr(at.M,C1T[0],C2T[0]);for(let i=0;i<14;i++){const p=atXY(-60+i*9,(i%2?1:-1)*(ATW+1.1));put(0,M(T(p[0],gy(p[0],p[1]),p[1]),RY(.4+Math.sin(time*1.7+i)*.25)));dr(at.F,C1T[0],C2T[0])}put(0,I)}
function atMap(){const g=$('mm').getContext('2d'),z=182/ATA;$('mm').style.display='block';$('cn').style.display=$('bm').style.display='none';g.clearRect(0,0,400,400);g.save();g.translate(200,200);g.beginPath();g.arc(0,0,196,0,7);g.fillStyle='#1c140dcc';g.fill();g.beginPath();ATP.forEach((p,i)=>i%8||g.lineTo(p[0]*z*.95,p[1]*z*.95));g.closePath();g.lineWidth=22;g.strokeStyle='#c9a877';g.stroke();g.lineWidth=5;g.strokeStyle='#fff3d8';g.beginPath();g.moveTo(0,(ATB-10)*z*.95);g.lineTo(0,(ATB+10)*z*.95);g.stroke();for(const o of[...us,pl.hs]){g.beginPath();g.arc(o.x*z*.95,o.z*z*.95,o.me?13:8,0,7);g.fillStyle=o.me?'#e8a33d':o.team?'#c03522':'#f4efe2';g.strokeStyle='#1c120a';g.lineWidth=3;g.fill();g.stroke()}g.restore()}
const atT=t=>(t/60|0)+':'+(t%60).toFixed(1).padStart(4,'0');
function atHud(){if(!at.on||!stage)return;for(const i of['sk','wpn','cn','cap'])$(i).style.display='none';$('hp').parentNode.style.visibility=$('st').parentNode.style.visibility='hidden';const hs=pl.hs,q=$('ats'),e=$('ate'),L=ATP.L*ATL,p=atPl(),left=Math.max(0,L-(hs.pr||0));q.style.display=e.style.display=at.ph=='end'?'none':'block';
 const O=atOrd(),i=O.indexOf(hs),f=O[i-1],b=O[i+1],s='<b>'+p+'<i> / 12</i></b><span>Круг '+(at.lp+1)+' из '+ATL+'</span><span>До финиша '+Math.round(left/10)*10+' м</span>'+(at.ph=='run'?'<small>'+(f?'впереди '+f.nm+', '+Math.max(0,f.pr-hs.pr).toFixed(0)+' м':'ты ведёшь')+(b?'<br>сзади '+b.nm+', '+Math.max(0,hs.pr-b.pr).toFixed(0)+' м':'')+'</small>':'');if(at.h_!=s)q.innerHTML=at.h_=s;
 const n=hs.E<.03?'Конь выдохся':hs.bo>0?'Рывок':hs.dr>.4?'За спиной: силы берегутся':'Силы коня';if(e.firstChild.textContent!=n)e.firstChild.textContent=n;const w=e.lastChild.firstChild;w.style.width=hs.E*100+'%';w.style.background=hs.E<.2?'#c8452c':hs.dr>.4?'#8fb573':'#d8a35a';
 const r=$('atr');if(at.ph=='end'&&at.pt>1.6){r.style.display='block';const t='<h3>Ат чабыш, '+Math.round(L/10)*10+' м</h3>'+O.map((o,k)=>'<div'+(o.me?' class="me"':'')+'><span>'+(k+1)+'</span><span>'+o.nm+'</span><span>'+(o.team?'монгол':'кыргыз')+'</span><span>'+(o.fin?atT(o.fin):'скачет')+'</span></div>').join('');if(at.r_!=t)r.innerHTML=at.r_=t}else r.style.display='none'}
const atTw=1.1;
let eyeW=[0,0,0],lookW=[0,0,-1];
