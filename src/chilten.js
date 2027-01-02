// ================= Кырк чилтен (Y): сорок копий баатыра, такие же сильные; враги их не видят и ранить не могут
const CHN=40,CHT=40,CHC=60;const CH={sm:[],g:[],t:0,cd:0,ca:0,ct:9,k:0,on:0};
// враги видят духов и бьются с ними, но клинок проходит сквозь дым
const chFoe=()=>CH.on&&CH.t>1.2&&CH.t<CHT?CH.g:[];
const chOk=()=>stage>0&&stage<8&&!kb.on&&!at.on&&!ay.on;
// новый этап чилтенов не отнимает: они встают рядом с героем на новом месте
function chReset(){CH.ca=0;CH.ct=9;if(CH.on&&stage<8&&CH.t<CHT){CH.re=1;return}CH.g=[];CH.t=CH.k=CH.on=0}
SAY.chl=[['Кырк чилтен, колдой көр!','Сорок чилтенов, поддержите меня!']];
// где встаёт дух: вразброс вокруг героя, лицом куда хочет
function chSlot(b){const mt=pl.mt&&pl.hs,a=b.i*2.39996+(CH.a0||0),r=(mt?6.5:4)+Math.sqrt(b.i)*(mt?2.3:1.5);return[pl.x+Math.sin(a)*r,pl.z+Math.cos(a)*r,R(6.28)]}
// чёрный дым: свой запас частиц, чтобы не отбирать у пыли и искр
const chSm=(x,y,z,o={})=>{const S_=CH.sm;if(S_.length<(o.red?1150:700)){const l=o.l||R(1.5,2.9);S_.push({x,y,z,vx:R(-.25,.25),vy:R(.05,.3),vz:R(-.25,.25),s:R(.22,.4),gs:R(.25,.5),c:[.012,.012,.016],a:R(.34,.55),k:0,r:R(6),...o,l,m:l})}};
function chCall(){if(over||!chOk())return;if(CH.on){hint('Чилтены уже с тобой: '+Math.ceil(Math.max(0,CHT-CH.t))+' с');return}if(CH.cd>0){hint('Кырк чилтен вернутся через '+Math.ceil(CH.cd)+' с');return}
 CH.on=1;CH.t=0;CH.ct=0;CH.cd=CHC+CHT;CH.k=0;CH.g=[];CH.fr=0;pl.sw=null;pl.aim=false;pl.draw=0;CH.x=pl.x;CH.z=pl.z;CH.a0=R(6.28);CH.sm=[];
 for(let i=0;i<CHN;i++){const b={gst:1,st:'go',team:0,i,vk:.72+((i*.618)%1)*.66,x:0,z:0,h:0,sp:0,ph:R(6.28),rear:0,br:0,bk:0,jp:0,c:pl.hs?pl.hs.c:[.3,.16,.08],mt:!!pl.mt,dv:1,at0:.45+(i>>1)*.045,tg:null,tt:0,w:R(.1,.8),aw:0,sw:null,n:i,vx:0,vz:0,fp:0,c_:{to:i*7.31,p:{wp:0,pit:0,blk:0,dodge:0,draw:0,aim:false,cool:0,buf:0,noSp:0,jw:0,jl:0,jf:0,jon:0,jp:0,kick:0},s:{by:0,ph:R(6),A:0,cv:null,dw:0,sD:null,hit:0}}};const q=chSlot(b);b.x=q[0];b.z=q[1];b.h=q[2];CH.g.push(b)}
shake=Math.max(shake,.7);say(SAY.chl,'Баатыр',.8,1);for(const[f,w]of[[49,0],[58,.3],[73,.7],[98,1.1]])tone(f,f*.97,3.8,.17,w,'sawtooth');duCall();drum(1,.05,.7);drum(1,.55,.7);title('Кырк чилтен','Сорок чёрных духов встают рядом',2600)}
// цель: живой враг ближе к баатыру либо место в далёком отряде похода
// десять держатся у баатыра, тридцать уходят парами: у каждой пары свой край поля
const CHG=10,chP=b=>b.i<CHG?-1:(b.i-CHG)>>1;
function chFar(b){const p=chP(b),m=CH.g[CHG+p*2],lead=m==b||!m,Z=big?250:115;
 // второй бьёт рядом с первым
 if(!lead&&m.tg&&Math.hypot(m.x-b.x,m.z-b.z)>22){const t=m.tg;return t.u?(egFoe(t.u)?{u:t.u}:null):{r:t.r,x:t.x+R(-4,4),z:t.z+R(-4,4)}}
 let q=null,d=1e9;for(const u of us){if(!egFoe(u)||u.chq>time&&u.chb!=b.i)continue;const h=Math.hypot(u.x-pl.x,u.z-pl.z);if(h>Z)continue;const l=Math.hypot(u.x-b.x,u.z-b.z)+(big?Math.max(0,30-h)*1.5:0)+R(4);if(l<d){d=l;q=u}}
 if(big){const A=big.regs.filter(r=>r.side&&r.n>=1&&Math.hypot(r.x-pl.x,r.z-pl.z)-big.ext(r)[0]<Z).sort((a,c)=>Math.hypot(a.x-pl.x,a.z-pl.z)-Math.hypot(c.x-pl.x,c.z-pl.z)).slice(0,8);if(A.length&&(!q||d>9)){const r=A[p%A.length],n=Math.ceil(r.n);let s=null,l=1e9;for(let i=0;i<14;i++){const c=big.slotW(r,Math.random()*n|0),k=Math.hypot(c[0]-b.x,c[1]-b.z)+R(10)+(Math.hypot(c[0]-pl.x,c[1]-pl.z)<25?40:0);if(k<l){l=k;s=c}}if(s)return{r,x:s[0],z:s[1]}}}
 if(q){q.chq=time+.5;q.chb=b.i;return{u:q}}return null}
function chAim(b){if(chP(b)>=0)return chFar(b);let q=null,d=46;for(const u of us){if(!egFoe(u)||u.chq>time&&u.chb!=b.i)continue;const l=Math.hypot(u.x-pl.x,u.z-pl.z)*.6+Math.hypot(u.x-b.x,u.z-b.z)*.6+R(5);if(l<d){d=l;q=u}}if(q){q.chq=time+.5;q.chb=b.i;return{u:q}}
 if(big){let r=null,m=40;for(const g of big.regs)if(g.side&&g.n>=1){const l=Math.hypot(g.x-pl.x,g.z-pl.z)-big.ext(g)[0];if(l<m){m=l;r=g}}if(r){let p=null,l=1e9;for(let i=0;i<9;i++){const c=big.slotW(r,Math.random()*Math.ceil(r.n)|0),k=Math.hypot(c[0]-pl.x,c[1]-pl.z);if(k<l){l=k;p=c}}return{r,x:p[0],z:p[1]}}}return null}
const chMote=(b,n,v=1)=>{for(let i=0;i<n;i++)chSm(b.x+R(-.5,.5),gy(b.x,b.z)+R(.1,b.mt?2.3:1.7),b.z+R(-.5,.5),{vx:R(-.7,.7),vy:R(.1,.8)*v,vz:R(-.7,.7),s:R(.4,.8),gs:.7,a:.5})};
// удар копии: тот же взмах, тот же урон и тот же охват, что у героя
function chLand(b){const w=b.sw,mt=b.mt,rc=(w.rc||2.65)+(mt?.9:.2),tol=w.tl||(mt?1.7:1),dm=(w.dm||37)*1.7*(w.fin?1.35:1)*(mt?1+b.sp/12:1);let n=0;for(const u of us){if(!egFoe(u)||n>=(w.mx||3)+(mt?2:1))continue;const dx=u.x-b.x,dz=u.z-b.z,d=Math.hypot(dx,dz);if(d>rc||Math.abs(wrap(Math.atan2(dx,dz)-b.face))>tol)continue;n++;const y=gy(u.x,u.z)+1.4;hit(u,dm,b.x,b.z,w.fin||w.big||mt?{big:1,pw:4.2}:{});for(let i=0;i<5;i++)chSm(u.x+R(-.3,.3),y+R(-.5,.3),u.z+R(-.3,.3),{vx:dx/d*R(.5,3),vz:dz/d*R(.5,3),vy:R(.2,1.6),s:R(.2,.35),gs:.9,l:R(.6,1.2),a:.65});sparks((u.x+b.x)/2,y,(u.z+b.z)/2,5);duHit(b,u,u.st=='dead');if(u.st=='dead')CH.k++}const q=b.tg;if(q&&q.r&&Math.hypot(q.x-b.x,q.z-b.z)<rc+1.5){const A=chP(b)>=0;let k=(A?7:5)+R(6)|0;CH.k+=k;q.r.gst=time+2.5;if(Math.hypot(b.x-eyeW[0],b.z-eyeW[2])<75&&us.reduce((s,u)=>s+(u.st=='dead'),0)<60)for(let i=0;i<2&&k>1;i++){const u=big.pick(q.r,b.x,b.z);if(!u)break;k--;hit(u,999,b.x,b.z,{big:1,pw:R(4,7)})}big.wound(q.r,k);dust(q.x,q.z,2,1);b.tg=null;b.w=R(.1,.4)}}
const CHM=['cutR','cutL','rise','leap','lunge','spin','cutR','low'];
function chSwing(b){b.n++;const mi=HR.MI[CHM[b.n%8]];b.sw=b.mt?{k:b.n%2?1:2,t:0,d:.5,hit:0}:{...mi,mv:CHM[b.n%8],t:0,hit:0};whoosh(.6*vol(b.x,b.z))}
function chStep(dt){duStep(dt);CH.pw=(CH.pw||0)*Math.exp(-dt*5);CH.cd=Math.max(0,CH.cd-dt);CH.ct+=dt;CH.ca=over?0:ss(0,.35,CH.ct)*(1-ss(1.5,2.1,CH.ct));if(!CH.on)return;if(CH.re){CH.re=0;for(const b of CH.g){const q=chSlot(b);b.x=q[0];b.z=q[1];b.h=q[2];b.sp=0;b.tg=b.sw=null;b.mt=!!pl.mt;b.c_.lp=null}}
 CH.t+=dt;{const S_=CH.sm;let n=0;for(const p of S_){p.l-=dt;if(p.l<=0)continue;const k=Math.exp(-dt*1.6);p.vx*=k;p.vz*=k;p.x+=(p.vx+wx.w*.25)*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.s+=p.gs*dt;S_[n++]=p}S_.length=n}if(over&&CH.t<CHT)CH.t=CHT;const go=CH.t>=CHT;
 if(!go){pl.hp=Math.min(100,pl.hp+3*dt);CH.fr-=dt;if(CH.fr<0&&CH.t>1){CH.fr=.5;for(const u of us)if(egFoe(u)&&u.v!=2&&!u.horse&&u.st=='go'&&Math.hypot(u.x-pl.x,u.z-pl.z)<20&&Math.random()<.12)u.fl=Math.max(u.fl||0,R(1,2));if(big)for(const r of big.regs)if(r.side&&r.n>=1&&Math.hypot(r.x-pl.x,r.z-pl.z)<big.ext(r)[0]+90)r.mor-=1.6}}
 let al=0;const nr=[],hv=pl.mt&&pl.hs?pl.hs.sp:Math.hypot(pl.vx||0,pl.vz||0),C=HR.tpc()?HR.ce:eyeW;
 for(const b of CH.g){const lt=CH.t-b.at0;b.w-=dt;b.dv=go?cl((CH.t-CHT-b.i*.02)/1.1):1-cl(lt/.9);if(!go||b.dv<1)al=1;if(!go&&lt>0&&!b.bn){b.bn=1;chMote(b,4,1.4)}if(go&&b.dv<1&&Math.random()<dt*4)chMote(b,1,1.5);
  // герой сел на коня или сошёл: копии повторяют
  if(b.mt!=!!pl.mt){b.mw=(b.mw||0)+dt;if(b.mw>.15+b.i*.025){b.mt=!!pl.mt;b.mw=0;b.sw=null;b.sp=Math.min(b.sp,5);chMote(b,5);if(pl.hs)b.c=pl.hs.c}}else b.mw=0;
  const mt=b.mt,VM_=mt?16.5:chP(b)>=0?9.2:7.8,T_=mt?3.4:9;let to=b.h,v=0,tx=null,tz;b.face=b.h;
  if(b.sw){const w=b.sw;w.t+=dt;if(!w.hit&&w.t>w.d*.44){w.hit=1;chLand(b)}if(w.t>=w.d)b.sw=null}
  const q=b.tg,u=q&&q.u;if(q&&(u&&!egFoe(u)||q.r&&q.r.n<1||(b.tt+=dt)>9||Math.hypot(b.x-pl.x,b.z-pl.z)>(chP(b)>=0?big?290:130:q.r?75:60))){b.tg=null;b.w=R(0,.06)}
  if(go||lt<.9){v=go?b.sp*(1-dt):0}
  else if(b.aw>0){b.aw-=dt;v=VM_*.85}
  else if(b.tg){const x=u?u.x:q.x,z=u?u.z:q.z,dx=x-b.x,dz=z-b.z,d=Math.hypot(dx,dz)||.01,a=Math.atan2(dx,dz);b.face=a;
   if(mt){const sd=b.i%2?1:-1,ox=Math.cos(a)*1.3*sd,oz=-Math.sin(a)*1.3*sd;to=Math.atan2(dx+ox,dz+oz);v=d<10&&Math.abs(wrap(to-b.h))>.9?6.5:VM_;if(d<4.6&&!b.sw&&Math.abs(wrap(a-b.h))<1.5)chSwing(b);if(d<2.4){b.aw=R(.35,.65);b.tg=null;b.w=b.aw+.05}}
   else{to=a;if(d>2.3)v=Math.min(VM_,2.2+(d-2)*2.5);if(d<2.9&&!b.sw&&Math.abs(wrap(a-b.h))<.7)chSwing(b);if(b.sw&&b.sw.go>0&&b.sw.t<b.sw.d*.5&&d>1.7)v=Math.max(v,b.sw.go)}}
  else{if(b.w<0){b.tg=chAim(b);b.tt=0;b.w=R(.06,.2)}b.rt=(b.rt??0)-dt;const far=Math.hypot(b.x-pl.x,b.z-pl.z),pr=chP(b),lim=pr>=0?big?110:70:mt?24:16;if(b.gx==null||b.rt<0||far>lim&&Math.hypot(b.gx-pl.x,b.gz-pl.z)>lim){const a=pr>=0?pr*.419+(CH.a0||0)+R(-.3,.3):R(6.28),r=pr>=0?R(26,big?90:58):R(mt?6:3.5,mt?19:13);b.gx=pl.x+(pl.vx||0)*.8+Math.sin(a)*r;b.gz=pl.z+(pl.vz||0)*.8+Math.cos(a)*r;b.rt=R(3.5,10);b.wv=pr>=0?mt?R(8,13):R(4,6.5):mt?R(2.5,6):R(1.3,2.6);b.lk=R(6.28);b.lt_=R(.8,3)}const dx=b.gx-b.x,dz=b.gz-b.z,d=Math.hypot(dx,dz);if(d>(mt?2.2:.7)){to=Math.atan2(dx,dz);v=far>lim?Math.min(VM_,hv+3+d*.5):Math.max(b.wv,Math.min(VM_,hv*.9));if(Math.abs(wrap(to-b.h))>1.1)v=Math.min(v,mt?2.5:1.2)}else{b.lt_-=dt;if(b.lt_<0){b.lt_=R(1.2,4);b.lk=b.h+R(-1.6,1.6)}to=b.h+wrap(b.lk-b.h)*(mt?.25:.5);b.face=b.lk}}
  const df=wrap(to-b.h),tr=cl(df*Math.min(1,dt*9),-T_*dt,T_*dt);b.h=wrap(b.h+tr);b.bk=mix(b.bk||0,mt?cl(tr/Math.max(dt,.001)*b.sp*.008,-.25,.25):0,1-Math.exp(-dt*5));b.sp+=cl(v-b.sp,-(mt?15:26)*dt,(mt?11:22)*dt);b.vx=Math.sin(b.h)*b.sp;b.vz=Math.cos(b.h)*b.sp;b.x+=b.vx*dt;b.z+=b.vz*dt;b.ph+=dt*HF(b.sp);
  // не толпятся, не заслоняют камеру
  let px=0,pz=0;const rr=mt?2:1.05,P=(x,z,r,k)=>{const a=b.x-x,c=b.z-z,l=Math.hypot(a,c);if(l<r&&l>.01){const m=(r-l)/l*k;px+=a*m;pz+=c*m}};for(const o of CH.g)if(o!=b)P(o.x,o.z,rr,.5);P(pl.x,pl.z,mt?2.9:1.7,1);if(C&&C[1]<gy(b.x,b.z)+(mt?3.6:2.6))P(C[0],C[2],mt?3:1.9,1);for(const o of us)if(!o.horse&&o.st!='dead'&&o.st!='watch'&&Math.abs(o.x-b.x)<1.2)P(o.x,o.z,1,.7);{const l=Math.hypot(px,pz),m=Math.min(1,dt*7)*(l>1?1/l:1);b.x+=px*m;b.z+=pz*m}
  // след: дым остаётся там, где дух прошёл, и сочится с плеч
  b.tr=(b.tr||0)+b.sp*dt;const g0=gy(b.x,b.z),ds=Math.hypot(b.x-pl.x,b.z-pl.z);if(b.dv<.6&&ds<110){const st_=(mt?.75:.55)*(ds>45?3:ds>20?1.6:1);while(b.tr>st_){b.tr-=st_;const bx=b.x-Math.sin(b.h)*(mt?1:.25),bz=b.z-Math.cos(b.h)*(mt?1:.25);chSm(bx+R(-.25,.25),g0+R(.1,mt?2.3:1.6),bz+R(-.25,.25),{vx:b.vx*.12,vz:b.vz*.12,a:R(.34,.5),s:R(.4,.7),gs:R(.3,.6)})}if(Math.random()<dt*(ds<20?2:.8))chSm(b.x+R(-.25,.25),g0+(Math.random()<.5?R(.05,.35):R(mt?2:1.2,mt?2.7:1.8)),b.z+R(-.25,.25),{s:R(.14,.28),a:R(.35,.5)});if(b.sw&&b.sw.t>b.sw.d*.2&&b.sw.t<b.sw.d*.65){const q=(b.sw.t/b.sw.d-.2)/.45,a=b.face+(b.n%2?1:-1)*mix(1.2,-1.2,q);chSm(b.x+Math.sin(a)*1.35,g0+(mt?2.1:mix(1.7,.95,q)),b.z+Math.cos(a)*1.35,{s:.13,gs:.5,l:.55,a:.75,vy:.1})}}if(mt&&b.dv<.5)nr.push([Math.hypot(b.x-pl.x,b.z-pl.z),b]);
  const c=b.c_,p=c.p;if(!mt)c.s.ph+=b.sp*dt*mix(4.1,2.25,ss(1.7,3.4,b.sp))+dt*.4*(b.sp<.3)}
 nr.sort((a,b)=>a[0]-b[0]);for(let i=0;i<Math.min(3,nr.length);i++)hoof(nr[i][1],.3);
 if(!al){CH.on=0;CH.g=[];hint(CH.k?'Чилтены ушли. Они сразили '+CH.k:'Чилтены ушли',3)}}
// в кадр: поза считается тем же кодом, что и у героя; далеко за спиной не считаем
function chVis(vis,e,f){if(!CH.on||!HR.on||big&&big.mapO)return;const dt=cl(time-(CH.tv??time),0,.05);CH.tv=time;for(const b of CH.g){if(b.dv>=1)continue;const dx=b.x-eyeW[0],dz=b.z-eyeW[2],d=Math.hypot(dx,dz),bh=offV(b.x,b.z,d,e,f);if(d>320||bh&&d>22)continue;const y=gy(b.x,b.z),c=b.c_;Object.assign(c.p,{mt:b.mt,hs:b.mt?b:null,x:b.x,y,z:b.z,vx:b.vx,vz:b.vz,sp:b.mt?0:b.sp,sw:b.sw,yaw:PI-(b.face??b.h)});c.s.by=b.h;const q=HR.copy(c,d<16?dt:0),o={u:{},hr:2,d,b:bh,so:Math.hypot(d,y+(b.mt?2:1.3)-eyeW[1])<(b.mt?1.1:.7),dv:b.dv,i:b.i,y,B:q.B,S:q.S,W:q.W};
 // красный дымок из глаз: остаётся в воздухе там, где прошёл взгляд
 if(dt&&b.dv<.4&&d<70&&HR.eye){const E=HR.eye(q.B),p=b.ey;b.ey=E;if(p&&Math.hypot(E[0]-p[0],E[2]-p[2])<1.5){const st=d<14?.08:d<30?.2:.7;b.et=(b.et||0)+Math.hypot(E[0]-p[0],E[1]-p[1],E[2]-p[2])+dt*(d<30?.7:.3);let n=Math.min(10,b.et/st|0);b.et-=n*st;for(let k=0;k<n;k++){const w=(k+1)/n;for(const j of d<22?[0,3]:[Math.random()<.5?0:3])chSm(mix(p[j],E[j],w),mix(p[j+1],E[j+1],w),mix(p[j+2],E[j+2],w),{red:1,vx:R(-.08,.08),vy:R(.03,.2),vz:R(-.08,.08),s:d<30?R(.045,.075):.09,gs:R(.08,.16),l:R(.6,1.15),a:R(.26,.42),c:[R(1.5,2.3),.03,.015],k:1})}}}
 if(b.mt){HX=b;poseH(b.x,b.z,b.h,b.ph,cl(b.sp/8));o.H=B.slice();o.hc=b.c}vis.push(o)}}
// дым призыва: чёрная волна по траве и вихрь вокруг баатыра
function chFx(){if(!CH.on)return[];const t=CH.t,o=CH.sm.slice();const q=(x,y,z,s,a)=>o.push({x,y,z,s,c:[.01,.01,.014],a,k:0,r:x*3+z,l:.5,m:1});
 if(t<2.8){const g=gy(pl.x,pl.z),A=cl(t*3)*cl((2.7-t)*1.4);for(let i=0;i<54;i++){const h=((i*.618)%1+t*.55)%1,a=i*i*1.37+t*(4+i%3)+h*5,r=(1.5-.4*h)*(.8+.5*((i*.37)%1))+(pl.mt?.9:0);q(pl.x+Math.sin(a)*r,g+h*(pl.mt?4:3),pl.z+Math.cos(a)*r,.16+.3*h,A*.5*(1-h))}
  const w=t*11;if(w<24)for(let i=0;i<72;i++){const a=i/72*6.283,x=CH.x+Math.sin(a)*w,z=CH.z+Math.cos(a)*w;q(x,gy(x,z)+.3,z,.5+w*.03,.6*(1-w/24))}}
 return o}
// мир темнеет по краям, пока духи рядом
function chDim(){const d=$('chd'),a=CH.on&&chOk()&&!over?ss(0,1.2,CH.t)*(1-ss(CHT-.5,CHT+1,CH.t))*.8:0;if(a!=CH.da){CH.da=a;d.style.display=a?'block':'none';d.style.opacity=a.toFixed(2)}}
// урон и убийства героя ускоряют перезарядку всех сил: удар — до 2 с, убийство — ещё 5 с
function chPow(d,k){const s=Math.min(2,d*.05)+(k?5:0);CH.pw=Math.min(1,(CH.pw||0)+(k?1:.45));if(!CH.on)CH.cd=Math.max(0,CH.cd-s);if(!eg.fk.length)eg.fc=Math.max(0,eg.fc-s);if(!(eg.tw>0))eg.tc=Math.max(0,eg.tc-s);if(!eg.st)eg.cd=Math.max(0,eg.cd-s);pl.cd=pl.cd.map(v=>v-s*.5)}
function chHud(d){chDim();{const g=CH.pw>.03?CH.pw:0;if(g!=d.g_){d.g_=g;d.parentNode.style.filter=g?'brightness('+(1+g*.9).toFixed(2)+')':''}}const a=CH.on&&CH.t<CHT;d.style.display=chOk()?'':'none';d.style.background=a?'#000d':'';d.children[2].style.height=(a?0:CH.cd/CHC*100)+'%'}
