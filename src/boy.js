// ================= звуки сражения: собраны в памяти при запуске, без файлов
// клинок по телу, кровь, звон стали, крики боли, долгий крик падения, удар о землю, гул сечи
const BO={b:{},on:0,st:0,q:[],l:{}},BSR=32000;
const boN=(d,f)=>{const a=new Float32Array(d*BSR|0);f(a);return a};
const boRes=()=>{let a=0,b=0;return(x,f,w)=>{const r=Math.exp(-PI*w/BSR),y=(1-r)*x*2+2*r*Math.cos(2*PI*f/BSR)*a-r*r*b;b=a;a=y;return y}};
const boLp=()=>{let y=0;return(x,f)=>y+=(x-y)*Math.min(1,2*PI*f/BSR)};
const boNorm=(a,v)=>{let m=0;for(const x of a)m=Math.max(m,Math.abs(x));if(m)for(let i=0;i<a.length;i++)a[i]*=v/m;return a};
// мокрые щелчки: пузырьки, капли
const boWet=(a,t0,t1,n,v,lo=280,hi=1500)=>{for(let k=0;k<n;k++){const s=(t0+(t1-t0)*Math.pow(Math.random(),1.5))*BSR|0,f=R(lo,hi),d=R(.006,.022),g=v*R(.3,1),L=d*6*BSR|0;let p=0;for(let i=0;i<L&&s+i<a.length;i++){const t=i/BSR;p+=2*PI*f*(1+t*R(18,22))/BSR;a[s+i]+=Math.sin(p)*Math.exp(-t/d)*g*Math.min(1,i/20)}}};
const boThump=(a,t0,f0,f1,d,v)=>{let p=0;const s=t0*BSR|0;for(let i=0;s+i<a.length;i++){const t=i/BSR;if(t>d*5)break;p+=2*PI*(f1+(f0-f1)*Math.exp(-t/(d*.5)))/BSR;a[s+i]+=Math.sin(p)*Math.exp(-t/d)*v*Math.min(1,i/40)}};
// голос без слов: толчки связок с дрожью и хрипом, четыре резонанса рта
const boVoice=(a,o)=>{const F=[0,1,2,3].map(boRes),hp=boLp(),n=a.length;let ph=1,am=1,jt=1,l=0,nz=0;for(let i=0;i<n;i++){const t=i/BSR,q=i/n,f=o.f(t,q)*jt;ph+=f/BSR;if(ph>=1){ph-=1;am=1-Math.random()*o.r;jt=1+R(-.035,.035)*(1+o.r)}const g=ph<.55?Math.sin(PI*ph/.55)**2:0,d=(g-l)*BSR/(f*9);l=g;nz=Math.random()*2-1;const x=d*am+nz*o.br*(.35+g),m=o.m?o.m(q):1,V=[[820*m,130,1],[1260*(.75+.25*m),150,.8],[2750,230,.55],[3700,320,.35]];let y=0;for(let k=0;k<4;k++)y+=F[k](x,V[k][0]*o.k,V[k][1])*V[k][2];y=Math.tanh(y*o.dr);a[i]+=(y-hp(y,140))*o.e(t,q)}return a};
const boMetal=(a,t0,v,lo=900)=>{const M_=[];for(let k=0;k<11;k++){const f=lo*(1+k*R(.55,.9)+k*k*.05);if(f<14000)M_.push([f,f*R(1.002,1.006),R(.12,.75)/(1+k*.16),R(.3,1)/(1+k*.25)])}const s=t0*BSR|0,h=boRes();for(let i=0;s+i<a.length;i++){const t=i/BSR;let y=(Math.random()*2-1)*Math.exp(-t/.006)*1.6+h(Math.random()*2-1,5200,1800)*Math.exp(-t/.05)*1.4;for(const m of M_)y+=(Math.sin(2*PI*m[0]*t)+Math.sin(2*PI*m[1]*t)*.7)*m[3]*Math.exp(-t/m[2])*.35;a[s+i]+=y*v}};
const boMk={
 // разрез: свист стали, рвётся ткань, мокрый удар по телу
 cut:()=>boN(.5,a=>{const r=boRes(),q=boRes(),w=boLp();for(let i=0;i<a.length;i++){const t=i/BSR,n=Math.random()*2-1;a[i]=r(n,4200-t*14000>900?4200-t*14000:900,1500)*Math.exp(-Math.pow((t-.022)/.02,2))*2.2+q(n,620,500)*(t>.025?Math.exp(-(t-.025)/.045):0)*3+w(n,420)*(t>.02?Math.exp(-(t-.02)/.06):0)*2.4}boThump(a,.02,150,62,.05,.9);boWet(a,.03,.24,22,.34)}),
 // кровь: брызги и капли
 blood:()=>boN(.95,a=>{const q=boRes();for(let i=0;i<a.length;i++){const t=i/BSR;a[i]=q(Math.random()*2-1,1500+900*Math.sin(t*37),1100)*Math.exp(-t/.13)*(.5+.5*Math.sin(t*120+Math.sin(t*31)*3))*1.1}boWet(a,0,.35,30,.35,420,2300);boWet(a,.3,.9,9,.3,700,2600)}),
 met:()=>boN(1.1,a=>{boMetal(a,0,.8,R(760,1250));if(Math.random()<.5)boMetal(a,R(.03,.07),.45,R(1300,1900))}),
 grunt:()=>{const f=R(150,215),d=R(.26,.42);return boN(d,a=>boVoice(a,{f:(t,q)=>f*(1.25-.6*q),r:.35,br:.35,k:R(.93,1.05),dr:2.2,m:q=>1-.35*q,e:(t,q)=>Math.min(1,t/.015)*Math.pow(1-q,1.2)}))},
 die:()=>{const f=R(230,330),d=R(.85,1.35);return boN(d,a=>{boVoice(a,{f:(t,q)=>f*(1.15-.75*q)*(1+.03*Math.sin(t*41)),r:.5,br:.45,k:R(.93,1.04),dr:2.6,m:q=>1.05-.5*q,e:(t,q)=>Math.min(1,t/.03)*Math.pow(1-q,1.1)});boWet(a,d*.55,d*.95,10,.1,250,800)})},
 // в когтях: рваные вопли, пока вырывается
 yell:()=>{const f=R(330,430),d=R(.9,1.3),n=R(2,3.6);return boN(d,a=>boVoice(a,{f:(t,q)=>f*(1+.28*Math.sin(PI*((q*n)%1))-.1*q)*(1+.02*Math.sin(t*47)),r:.42,br:.3,k:R(.95,1.06),dr:3,m:q=>.85+.25*Math.sin(PI*((q*n)%1)),e:(t,q)=>{const z=(q*n)%1;return Math.min(1,z*9)*Math.pow(1-z,.5)*Math.min(1,(1-q)*8)}}))},
 // долгий крик падения: взлетает, дрожит от ужаса, сползает вниз
 fall:()=>{const f=R(390,480),d=4;return boN(d,a=>boVoice(a,{f:(t,q)=>f*(1+.38*Math.min(1,t/.28)-.42*Math.max(0,q-.2))*(1+.035*Math.sin(t*R(36.9,37.1))+.03*Math.sin(t*9)),r:.38,br:.28,k:R(.96,1.07),dr:3.4,m:q=>1.06-.18*q,e:(t,q)=>Math.min(1,t/.05)*(.86+.14*Math.sin(t*33))*Math.min(1,(1-q)*3)}))},
 // тело о землю: глухой удар, хруст, мокрый шлепок
 land:()=>boN(.9,a=>{const w=boLp(),q=boRes();for(let i=0;i<a.length;i++){const t=i/BSR,n=Math.random()*2-1;a[i]=w(n,260)*Math.exp(-t/.07)*5+q(n,900,900)*Math.exp(-t/.03)*2.2}boThump(a,0,95,34,.13,1.5);for(let k=0;k<7;k++){const s=R(.004,.1)*BSR|0,f=R(1300,3200),g=R(.3,.8);for(let i=0;i<260&&s+i<a.length;i++)a[s+i]+=Math.sin(2*PI*f*i/BSR)*Math.exp(-i/45)*g*(Math.random()*.6+.7)}boWet(a,.03,.3,16,.3);boThump(a,.2,70,40,.05,.35)}),
 // гул сечи вдали: замкнутая петля
 war:async()=>{const Y=()=>new Promise(r=>setTimeout(r,16)),L=9*BSR,a=new Float32Array(L),add=(b,s,v,c)=>{const lp=boLp();for(let i=0;i<b.length;i++)a[(s+i)%L]+=lp(b[i],c)*v};for(let k=0;k<46;k++){const b=new Float32Array(.8*BSR);boMetal(b,0,.5,R(700,1500));add(b,R(L)|0,R(.08,.32),R(1400,3400));await Y()}for(let k=0;k<26;k++){const b=boMk[['grunt','die','yell'][k%3]]();add(b,R(L)|0,R(.12,.42),R(700,1700));await Y()}for(let k=0;k<30;k++){const b=new Float32Array(.3*BSR);boThump(b,0,R(80,130),45,.05,1);add(b,R(L)|0,R(.1,.35),600)}return a}};
const boVar={cut:6,blood:4,met:7,grunt:6,die:6,yell:5,fall:5,land:3,war:1};
// готовим понемногу, чтобы кадр не дёргался
async function boInit(){if(BO.st||!ac)return;BO.st=1;for(const k of['cut','met','grunt','land','fall','yell','die','blood','war']){const A=[];for(let i=0;i<boVar[k];i++){const a=boNorm(await boMk[k](),.9),b=ac.createBuffer(1,a.length,BSR);b.copyToChannel(a,0);A.push(b);BO.b[k]=A;await new Promise(r=>setTimeout(r,12))}}
 const s=ac.createBufferSource(),g=BO.wg=ac.createGain();s.buffer=BO.b.war[0];s.loop=true;g.gain.value=0;s.connect(g).connect(mst);s.start();BO.on=1}
const boL=()=>eg.on?{x:eg.x,z:eg.z,y:egAlt(),yaw:eg.yaw}:{x:pl.x,z:pl.z,y:0,yaw:pl.yaw};
// gap: одинаковые звуки не чаще, иначе в сече сольются в шум
const boGap={cut:.05,blood:.16,met:.045,grunt:.13,die:.15,land:.06};
function bo(k,x,z,v=1,r=1,w=0){const A=BO.b[k];if(!A||!ac||!play)return null;const t=ac.currentTime+w,h=boL(),dx=x-h.x,dz=z-h.z,l=Math.hypot(dx,dz,h.y),n=1/(1+Math.pow(l/6.5,1.45))*cl((75-l)/20);if(v*n<.02||t<(BO.l[k]||0))return null;BO.l[k]=t+(boGap[k]||0);BO.n=(BO.n||0)+1;const s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter(),p=ac.createStereoPanner();s.buffer=A[Math.random()*A.length|0];s.playbackRate.value=r*R(.93,1.08);f.type='lowpass';f.frequency.value=900+13000*n;g.gain.value=v*n*(voN?.6:1);p.pan.value=cl((dx*Math.cos(h.yaw)+dz*Math.sin(h.yaw))/Math.max(l,2.5),-1,1)*.8;s.connect(f).connect(g).connect(p).connect(mst);s.start(t);return s}
// крик, привязанный к человеку: летит вместе с ним
function boCry(u,k){const A=BO.b[k];if(!A||!ac||!play||DU.l.size>18)return;boHush(u);const b=A[Math.random()*A.length|0],t=ac.currentTime,s=ac.createBufferSource(),g=ac.createGain();u.vk=u.vk||R(.86,1.14);s.buffer=b;s.playbackRate.value=u.vk*R(.97,1.03);g.gain.value=1;s.connect(g).connect(duAt(u,k=='fall'?.62:.5,t,b.duration/u.vk,.35));s.start(t);u.cry={s,g}}
function boHush(u){const c=u.cry;if(!c)return;u.cry=null;const t=ac.currentTime;c.g.gain.cancelScheduledValues(t);c.g.gain.setTargetAtTime(0,t,.012);c.s.stop(t+.1)}
// удар по живому
function boHit(u,d){const v=cl(.45+d*.012,.5,1);bo('cut',u.x,u.z,.95*v,u.horse?.9:1);if(d>18||u.hp<=0)bo('blood',u.x,u.z,.6*v,1,.05);if(u.hp<=0)bo('die',u.x,u.z,.75,u.k1?.9+.16*u.k1:1,.04);else if(Math.random()<.6)bo('grunt',u.x,u.z,.6,u.k1?.9+.16*u.k1:1,.03)}
function boStep(dt){if(!BO.on)return;BO.w=(BO.w||0)-dt;if(BO.w>0)return;BO.w=.3;let n=0;if(stage&&play&&!kb.on&&!at.on&&!ay.on&&!over&&!won){const h=boL();let a=0,b=0;for(const u of us)if(u.st!='dead'&&u.st!='watch'&&Math.hypot(u.x-h.x,u.z-h.z)<60){if(u.tg&&Math.hypot(u.tg.x-u.x,u.tg.z-u.z)<7)u.team?a++:b++}n=cl(Math.min(a,b+3)*a/60,0,.3);if(big)for(const r of big.regs)if(r.fight&&r.n>=1){const e=big.ext(r),d=Math.max(0,Math.hypot(r.x-h.x,r.z-h.z)-e[0]);n=Math.max(n,.42*cl(r.n/500,.3,1)/(1+d*.012+h.y*.01))}}BO.wg.gain.setTargetAtTime(n,ac.currentTime,.6)}
// ================= живая добыча: схвачен, вырывается, кричит, падает и гибнет от удара
function snatch(u,q){rag(u);u.st='dead';u.liv=1;u.hp=0;u.t=0;u.lt=R(9);u.cw=.05;u.fd=0;u.hb=q;if(u.horse){loose.push({x:u.x,z:u.z,h:u.h,ph:u.ph,sp:u.sp,c:u.c,t:R(1.5,4)});u.horse=0}if(u.goh)u.goh.cl=0;u.rg.hat=true;for(const v of u.rg.V){v[0]=q.vx;v[1]=q.vy;v[2]=q.vz}bo('cut',u.x,u.z,.5,1.2)}
function letGo(u,q){u.pin=null;u.fallA=Math.max(.1,q.y-gy(q.x,q.z));u.fT=0;u.cw=0;u.fs=0;falling.push(u);for(const v of u.rg.V){v[0]=q.vx*.6;v[1]=Math.min(2,q.vy*.4);v[2]=q.vz*.6}whoosh(.8*vol(q.x,q.z))}
function livStep(dt){for(const u of us)if(u.liv){u.py=u.rg.P[2][1]-gy(u.x,u.z);u.cw-=dt;if(u.pin){if(u.cw<0){u.cw=R(1,1.5);boCry(u,'yell')}}else if(!u.fs){u.fs=1;boCry(u,'fall')}}}
// руки хватаются за лапы, в полёте молотят воздух; ноги бегут в пустоте
function strug(u,h){const g=u.rg,P=g.P,V=g.V,t=u.lt+=h,up=nrm(sub(mid(P[2],P[3]),mid(P[0],P[1]))),la=nrm(sub(P[0],P[1])),fw=crs(la,up),f=u.pin?.62:1.25,ad=(i,a,b,c)=>{for(let k=0;k<3;k++){const q=(fw[k]*a+up[k]*b+la[k]*c)*f*h;V[i][k]+=q;V[0][k]-=q*.25;V[1][k]-=q*.25}};
 const w=t*(u.pin?10.5:13);for(const[n,o,s]of[[9,10,0],[11,12,3.14]]){const a=Math.sin(w+s),b=Math.max(0,Math.cos(w+s));ad(n,a*85+20,b*75,0);ad(o,Math.sin(w+s-.9)*95-15,b*40,0)}
 for(const[e,n,s,d]of[[5,6,0,1],[7,8,2.2,-1]]){if(u.pin)for(let k=0;k<3;k++){const q=(u.pin[k]+(k==1?.25:0)-P[n][k])*150*h;V[n][k]+=q*(.55+.45*Math.sin(t*12+s));V[0][k]-=q*.2;V[1][k]-=q*.2}else{const a=t*15+s;ad(n,Math.cos(a)*120,Math.sin(a)*120+45,d*50);ad(e,Math.cos(a-.5)*50,Math.sin(a-.5)*50+20,d*25)}ad(n,Math.sin(t*17+s*2)*50,0,Math.cos(t*14+s)*45)}
 ad(4,Math.sin(t*8)*30,0,Math.sin(t*6.3)*28);ad(0,Math.sin(t*5)*30,0,Math.cos(t*4.3)*22)}
