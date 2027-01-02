// ================= кайтарма сокку: душман кылыч көтөргөндө жарк этет, дал ошол учур сеники
const CT={n:0,cd:0,g:[],d:null,w:null,hb:0};
// сколько осталось до удара по герою; null — этот враг сейчас не бьёт
const ctT=u=>u.tg!=pl||u.st!='wind'&&!(u.st=='str'&&u.t<.1)?null:u.st=='wind'?u.wd-u.t+(u.horse?0:.1):.1-u.t;
const ctD=u=>Math.hypot(u.x-pl.x,u.z-pl.z),ctR=u=>u.horse?4.6:u.v==2?3.6:3.3,CTW=.34;
function ctFind(w=CTW){let b=null,m=9;for(const u of us){if(!u.team||u.st=='dead')continue;const t=ctT(u);if(t!=null&&t<w&&t<m&&ctD(u)<ctR(u)){m=t;b=u}}return b}
const ctOk=()=>stage&&!over&&!eg.on&&!kb.on&&!at.on&&!ay.on&&pl.wp!=1;
// отбил в последний миг: звон, время замирает, враг открыт
function ctParry(u){clang(1.5);tone(2600,1500,.35,.1);tone(90,45,.35,.5);const x=(u.x+pl.x)/2,z=(u.z+pl.z)/2,y=pl.y+(pl.mt?2.2:1.45);sparks(x,y,z,16);if(u.horse&&pl.wp==2)unhorse(u);u.st='stag';u.t=0;u.sd=u.v==2?1.5:2;u.gt=0;slow=.16;slowT=.3;shake=.7;flash=Math.max(flash,.25);pl.kick=1;pl.rp=u;pl.rt=time+1.5;pl.st=Math.min(100,pl.st+22);pl.cd=pl.cd.map(v=>v-2);pl.rec=0;CT.iv=time+.55;CT.n++;ctGl(u,'k')}
// ответный удар: один, но насмерть
const CTM=[{mv:'lunge',k:0,d:.4,go:4},{mv:'spin',k:1,d:.6},{mv:'rise',k:2,d:.44,go:2},{mv:'low',k:1,d:.46},{mv:'leap',k:0,d:.58,go:3}];
function ctBlow(u){const m=CTM[CT.m=((CT.m??-1)+1+(Math.random()*3|0))%CTM.length];pl.sw=null;pl.buf=0;pl.rec=0;pl.rp=null;pl.rt=0;CT.iv=time+.75;swing(pl.wp==2||pl.mt?{k:pl.wp==2?0:1,d:.38,free:1,rp:u}:{...m,free:1,rp:u});HR.tg=u;CT.ty=HR.tpc()?0:.3;CT.tu=u;u.sd=Math.max(u.sd||0,1.4)}
function ctSwing(){if(!ctOk())return false;if(pl.rp&&pl.rt>time&&pl.rp.st!='dead'&&ctD(pl.rp)<4.6){ctBlow(pl.rp);return true}const u=ctFind();if(!u||u.heavy||pl.sw&&pl.sw.rp)return false;ctParry(u);ctBlow(u);return true}
function ctLand(w){const u=w.rp;if(!u||u.st=='dead')return;const d=ctD(u)||1,x=(u.x-pl.x)/d,z=(u.z-pl.z)/d;if(d>6)return;const y=gy(u.x,u.z)+(u.horse?2:1.35);sparks(u.x-x*.3,y,u.z-z*.3,10);kgBl(u.x,y,u.z,26,[x+z*.5,z-x*.5]);hit(u,u.v==2?85:999,pl.x,pl.z,{big:1,pw:R(3.5,5)});bo('cut',u.x,u.z,1,.8);slow=.22;slowT=.34;shake=.9;stop_=.09;pl.combo+=2;pl.ct=4;pl.st=Math.min(100,pl.st+14);
 // соседи видят это и шатаются
 if(u.st=='dead')for(const o of us)if(o.team&&o!=u&&o.st=='go'&&!o.horse&&o.v!=2&&ctD(o)<4.5&&Math.random()<.5){o.st='stag';o.t=0;o.sd=.55}}
// ушёл от удара в последний миг — тоже открыл врага
function ctDodge(){const u=ctFind(.4);if(!u)return;pl.rp=u;pl.rt=time+1.4;slow=.25;slowT=.35;CT.iv=time+.4;u.sd=1;tone(500,180,.4,.12);ctGl(u,'k')}
function ctGl(u,c){const e=CT.g.find(e=>e.u==u)||(CT.g.push({u,t:0}),CT.g[CT.g.length-1]);e.c=c;e.t=0}
function ctStep(dt){}
function ctrStep(dt){CT.cd-=dt;if(CT.ty>0&&CT.tu){CT.ty-=dt;const a=wrap(Math.atan2(CT.tu.x-pl.x,-(CT.tu.z-pl.z))-pl.yaw);pl.yaw+=a*Math.min(1,dt*13)}const on=ctOk();
 for(const u of us){if(!u.team||u.st=='dead')continue;const t=on?ctT(u):null;if(t==null||ctD(u)>ctR(u)+1){u.cw_=0;continue}if(!u.cw_){u.cw_=1;ctGl(u,u.heavy?'r':'w');tone(u.heavy?700:2100,u.heavy?500:2900,.16,.07*vol(u.x,u.z))}
  // «чувство»: за миг до удара мир замедляется
  if(u.cw_==1&&t<CTW&&ctD(u)<ctR(u)){u.cw_=2;ctGl(u,u.heavy?'r':'g');if(CT.cd<0&&!pl.sw&&slowT<=0){CT.cd=1.6;slow=.34;slowT=.42;CT.hb=1;tone(62,40,.3,.5);tone(58,38,.3,.4,.16);if((CT.h=(CT.h||0)+1)<5)hint(u.heavy?'Красный удар не отбить: уклонись (дважды A, S или D)':'Сейчас! Левая кнопка — контратака',1.3)}}}
 for(const e of CT.g)e.t+=dt/Math.max(slowT>0?slow:1,.3)*.8;CT.g=CT.g.filter(e=>e.t<(e.c=='k'?.3:.55)&&(e.u.st!='dead'||e.c=='k'));CT.hb*=Math.exp(-dt*5)}
// блик на клинке врага, поверх картинки
function ctDraw(){if(!CT.d){CT.d=[0,1,2,3].map(()=>{const d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;display:none;z-index:3';d.innerHTML='<i></i><i></i><b></b>';document.body.append(d);return d});const s=document.createElement('style');s.textContent='.ctg i{position:absolute;left:-75px;top:-2px;width:150px;height:4px;border-radius:50%;background:radial-gradient(closest-side,#fff,var(--c) 35%,transparent)}.ctg i+i{transform:rotate(90deg) scaleX(.75)}.ctg b{position:absolute;left:-26px;top:-26px;width:52px;height:52px;border-radius:50%;background:radial-gradient(closest-side,#fff,var(--c) 30%,transparent)}';document.head.append(s);CT.v=document.createElement('div');CT.v.style.cssText='position:fixed;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 50% 50%,transparent 45%,#0a0806cc 100%)';document.body.append(CT.v)}
 CT.v.style.opacity=stage&&!over?cl(slowT>0?.55:CT.hb*.5):0;let n=0;if(kVP&&stage&&play)for(const e of CT.g){if(n>3)break;const u=e.u,y=gy(u.x,u.z)+(u.horse?2.75:1.95),a=u.h-.9,x=u.x+Math.sin(a)*.35,z=u.z+Math.cos(a)*.35,m=kVP,w=m[3]*x+m[7]*y+m[11]*z+m[15];if(w<.3)continue;const X=((m[0]*x+m[4]*y+m[8]*z+m[12])/w*.5+.5)*innerWidth,Y=(.5-(m[1]*x+m[5]*y+m[9]*z+m[13])/w*.5)*innerHeight,d=CT.d[n++],k=e.t/(e.c=='k'?.3:.55),s=(e.c=='k'?2.6:e.c=='g'?1.7:e.c=='r'?1.8:1.05)*Math.sin(PI*Math.min(1,k*.85+.15))*cl(4/w,.45,1.5);d.className='ctg';d.style.display='';d.style.setProperty('--c',{w:'#bfe0ffb0',g:'#ffc24dd0',r:'#ff3a1ed0',k:'#fff3c8e0'}[e.c]);d.style.transform=`translate(${X}px,${Y}px) scale(${s}) rotate(${20+k*40}deg)`}for(;n<4;n++)CT.d[n].style.display='none'}
