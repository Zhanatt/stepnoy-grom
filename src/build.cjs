const fs=require('fs'),rd_=n=>fs.readFileSync(__dirname+'/'+n,'utf8');let s=fs.readFileSync(__dirname+'/base.html','utf8');const r=(a,b,m)=>{const n=s.split(a).length-1;if(m?!n:n!=1)throw Error(n+' x '+a.slice(0,110));s=s.split(a).join(b)};
// ---- разметка
r('#m{position:fixed;inset:0;','#ov{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none}#log{position:fixed;left:26px;top:22px;width:360px;font-size:17px;text-shadow:0 1px 4px #000;pointer-events:none}#log div{margin-bottom:5px;transition:opacity 1s}#ord{position:fixed;left:30px;bottom:62px;font-size:18px;text-shadow:0 1px 5px #000}#ord b{color:#f0b871;font-weight:400}#ord div{font-size:24px;margin-top:4px;color:#fff3d8}#cn{white-space:pre-line}#egh{display:none;position:fixed;left:50%;bottom:96px;transform:translateX(-50%);text-align:center;text-shadow:0 1px 6px #000;pointer-events:none;white-space:nowrap}#egh b{display:block;font-weight:400;font-size:26px;color:#fff3d8}#egh span{font-size:15px;color:#d8cbb0}#grp{position:fixed;left:26px;top:50%;transform:translateY(-62%);font-size:16px;text-shadow:0 1px 4px #000;pointer-events:none}#grp div{display:grid;grid-template-columns:22px 118px 62px 110px;padding:3px 8px;color:#d8cbb0}#grp div span:nth-child(1){color:#f0b871}#grp div span:nth-child(3){text-align:right;padding-right:12px;font-variant-numeric:tabular-nums}#grp div span:nth-child(4){font-size:14px;opacity:.8;align-self:center}#grp .on{background:#8e2013cc;color:#fff}#grp .part{background:#0005}#tac{position:fixed;left:50%;bottom:110px;transform:translateX(-50%);display:none;gap:8px;z-index:4;width:min(1180px,96vw)}#tac button{display:flex;flex-direction:column;justify-content:flex-start;flex:1 1 0;margin:0;padding:10px 8px;background:#1f1812ee;font-size:15px;text-align:left;line-height:1.25}#tac button:hover{background:#3b2f23}#tac svg{width:100%;height:84px;display:block;margin-bottom:6px}#tac b{display:block;font-weight:400;color:#f0b871}#tac span{display:block;font-size:13px;margin-top:4px;color:#d8cbb0}\n#wm{position:fixed;inset:0;display:none;grid-template:1fr auto/300px 1fr;background:#1a1712;font:14px/1.35 "Segoe UI",sans-serif;z-index:4}#wt{grid-row:1/3;overflow:auto;padding:10px 0;scrollbar-width:thin;scrollbar-color:#6b5438 #0000}#wt div{display:flex;justify-content:space-between;gap:8px;padding:4px 12px;cursor:pointer}#wt div:hover{background:#4a3a2a}#wt .a{color:#f0b871;font-size:16px}#wt .b{padding-left:20px;margin-top:6px}#wt .c{padding-left:32px;color:#dcc9a6}#wt .d{padding-left:46px;font-size:13px;color:#b9a888}#wt .sel{background:#6d2418}#wt span:last-child{white-space:nowrap;font-variant-numeric:tabular-nums}#wmc{width:100%;height:100%;min-height:0;cursor:crosshair}#wb{padding:10px 14px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}#wi{width:100%;font-size:15px}#wk{display:contents}#wb button{margin:0;padding:8px 12px;font:14px "Segoe UI",sans-serif;background:#3b2f23}#wb button:hover{background:#56432f}#wb button.on{background:#a32a1c}#wb i{font-style:normal;opacity:.6;margin-left:5px}\n#ag{display:none;margin-top:14px;background:#0005;padding:14px 18px;font-size:16px}#ag .row{display:grid;grid-template-columns:112px 1fr 84px 138px;gap:10px;align-items:center;padding:5px 0}#ag small{grid-column:2/5;opacity:.75;margin-top:-4px}#ag input[type=range]{width:100%;accent-color:#c5472f}#ag input[type=number],#ag input[type=text],#ag select{font:16px Constantia,Georgia,serif;width:100%;background:#2a1d12;color:#f2e4cc;border:0;padding:6px}#ag .two{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:8px}#ag label span{display:block;margin-bottom:3px}#ag .tot{display:flex;justify-content:space-between;border-top:1px solid #fff3;padding-top:8px;font-size:19px}#ag button{margin-top:14px}#ag button:disabled{opacity:.5}\n#m{position:fixed;inset:0;');
r('#m>div{max-width:560px;','#m{z-index:5}#m>div{scrollbar-width:thin;scrollbar-color:#6b5438 #0000}#m>div{max-width:640px;');
r('<canvas id="c"></canvas>','<canvas id="c"></canvas><canvas id="ov"></canvas><div id="log"></div><div id="ord"></div><div id="grp"></div><div id="egh"><b></b><span>W, Shift — быстрее · S — медленнее · пробел — вверх · Q — стая · E — смерч · U — вернуться</span></div><div id="tac"></div>');
r('<div id="m"><div>','<div id="wm"><div id="wt"></div><canvas id="wmc"></canvas><div id="wb"><div id="wi"></div><div id="wk"></div><button id="wx">Жабуу <i>M</i></button></div></div><div id="m"><div>');
r('<button id="tb" class="g">','<button id="bb" class="g">Большой поход</button><button id="tb" class="g">');
r('<div id="tr"><label>','<div id="ag"><div id="rows"></div><div class="tot"><span>Жалпы</span><b id="tot"></b></div><div class="two"><label><span>Баш кол башынын аты</span><input type="text" id="nm" maxlength="24" value="Эр Солтоной"></label><label><span>Өз урууң</span><select id="tu"></select></label><label><span>Душмандын саны: <b id="ev"></b></span><input type="range" id="en" min="1000" max="50000" step="1000" value="30000"></label><label><span>Дайын курамдар</span><select id="pr"><option value="">Өзүм түзөм</option><option value="0">Тең курам</option><option value="1">Атчан кол</option><option value="2">Жөө кол</option><option value="3">Чакан кошуун</option></select></label></div><button id="g1">Жортуулга чыгуу</button><button id="g2" class="g">Түз кармашуу</button><div id="gw" role="status"></div></div><div id="tr"><label>');
r('<tr><td>P<td>','<tr><td colspan="2"><br>Большой поход: ты баш кол башы</tr><tr><td>4, 5, 6, 7<td>выбрать конницу, мечников, лучников, копейщиков</tr><tr><td>8, 9, 0<td>левое крыло, правое крыло, всё войско</tr><tr><td>T<td>атаковать туда, куда смотришь</tr><tr><td>B<td>идти туда, куда смотришь</tr><tr><td>H<td>за мной</tr><tr><td>N, J<td>стоять, держать оборону</tr><tr><td>G<td>военный приём: 8 схем, выбор цифрой 1–8</tr><tr><td>U, I<td>разделить выбранных пополам, взять вторую половину</tr><tr><td>K, L<td>оставить в резерве, вывести резерв в бой</tr><tr><td>Z, X, C, O<td>линия, клин, стена, рассыпной строй</tr><tr><td>U (Г), Ё или колесо<td>взлететь беркутом, ещё раз — вернуться</tr><tr><td>в полёте<td>мышь — куда лететь, W и Shift — быстрее, S — медленнее, пробел — вверх; врежься во врага, чтобы схватить, ЛКМ — бросить</tr><tr><td>M<td>карта: рамка выбирает, правая кнопка ведёт, колесо приближает</tr><tr><td>P<td>');
// ---- беркут
r("function skill(i){",fs.readFileSync(__dirname+'/eagle.js','utf8')+"function skill(i){");
r("pl.noSp-=dt;pl.ct=","eagleStep(dt);pl.noSp-=dt;pl.ct=");
r("bigMap=false;stage=n;stT=0;","bigMap=false;stage=n;stT=0;eg.st=0;eg.on=false;eg.cap=null;falling.length=0;eg.cd=0;");
r("for(let i=0;i<3;i++){const a=time*.22","eagleDraw(put,vis);for(let i=0;i<3;i++){const a=time*.22");
r("<div><b>R</b><span></span><i></i></div></div>","<div><b>R</b><span></span><i></i></div><div><b>Ё</b><span>Беркут</span><i></i></div></div>");
r("$('sk').childNodes.forEach((d,i)=>{const n=SKN[pl.wp][i];","$('sk').childNodes.forEach((d,i)=>{if(i==3){d.style.background=eg.st?'#8e2013cc':'';d.children[2].style.height=eg.cd/EGC*100+'%';return}const n=SKN[pl.wp][i];");
r("if(e.code=='KeyF')mount();","if(e.code=='KeyF')mount();if(e.code=='Backquote'||e.code=='KeyY')launchEagle();");
r("if(e.button==2)key.RMB=1;if(e.button==0){if(pl.wp==1)","if(e.button==2)key.RMB=1;if(e.button==1){e.preventDefault();launchEagle();return}if(eg.on){if(e.button==0)drop();return}if(e.button==0){if(pl.wp==1)");
// ---- глазами беркута
r("const look=()=>[","const look=()=>eg.on?egDir():[");r("const eyeP=()=>[pl.x,","const eyeP=()=>eg.on?egEye():[pl.x,");
r("const yw=pl.yaw+R(-q,q),pt=pl.pit+R(-q,q)","const yw=(eg.on?eg.yaw:pl.yaw)+R(-q,q),pt=(eg.on?eg.pit:pl.pit)+R(-q,q)");
r("if(!over&&stage&&!pl.nv){","if(!over&&stage&&!pl.nv&&!eg.on){");
r("fo=1/Math.tan((pl.wp==1","fo=1/Math.tan((eg.on?80+cl(Math.hypot(eg.vx,eg.vy,eg.vz)/50)*14:pl.wp==1");
r("const vol=(x,z)=>1/(1+Math.hypot(x-pl.x,z-pl.z)*.22)","const vol=(x,z)=>1/(1+(eg.on?Math.hypot(x-eg.x,z-eg.z,egAlt()):Math.hypot(x-pl.x,z-pl.z))*.22)");
r("function step(rd){","function step(rd){if(!eg.on){stepB(rd);return}const k={...key};eg.keys=k;for(const i in key)key[i]=0;stepB(rd);for(const i in k)key[i]=k[i]}\nfunction stepB(rd){");
r("function hurtPl(d){","function hurtPl(d){if(eg.on)d*=.3;");
r("onmousemove=e=>{if(!play)return;","onmousemove=e=>{if(!play)return;if(eg.on&&!(big&&big.mapO)){eg.yaw+=e.movementX*.0021;eg.pit=cl(eg.pit-e.movementY*.0021,-1.45,1.35);return}");
r("if(e.code=='Space')dodge();if(e.code=='KeyF')mount();","if(e.code=='Backquote'||e.code=='KeyY'){launchEagle();return}if(eg.on&&!/^Key[MP]$/.test(e.code))return;if(e.code=='Space')dodge();if(e.code=='KeyF')mount();");
r("g.P.forEach((p,i)=>{const v=g.V[i];v[1]-=9.81*h;for(let c=0;c<3;c++)p[c]+=v[c]*h});","g.P.forEach((p,i)=>{const v=g.V[i];v[1]-=9.81*h;for(let c=0;c<3;c++)p[c]+=v[c]*h});const pin=()=>{if(!u.pin)return;const w=(k+1)/n,x=Math.cos(eg.yaw)*.17,z=Math.sin(eg.yaw)*.17;for(const[i,s]of[[2,-1],[3,1]]){const p=g.P[i];for(let c=0;c<3;c++)p[c]=u.pin0[c]+(u.pin[c]-u.pin0[c])*w;p[0]+=x*s;p[2]+=z*s}};pin();");
r("  let e=0;g.P.forEach((p,i)=>{const v=g.V[i];for(let c=0;c<3;c++)v[c]=cl((p[c]-o[i][c])/h*.997,-16,16);","  pin();const vm=u.pin||u.fallA?75:16;let e=0;g.P.forEach((p,i)=>{const v=g.V[i];for(let c=0;c<3;c++)v[c]=cl((p[c]-o[i][c])/h*.997,-vm,vm);if(u.pin){const q=Math.min(1,h*4.5);v[0]+=(eg.vx-v[0])*q;v[1]+=(eg.vy-v[1])*q*.5;v[2]+=(eg.vz-v[2])*q}");
r("if(g.t>2.5&&g.e<.5||g.t>9)g.off=1;","if(u.pin||u.fallA&&falling.includes(u))g.t=0;else if(g.t>2.5&&g.e<.5||g.t>9)g.off=1;");
r("const f=(key.KeyW?1:0)-(key.KeyS?1:0),s=","const f=(key.KeyW?1:0)-(key.KeyS?1:0),s=");
// ---- мир
r("const gy=(x,z)=>{const u=cl((x-GO)","let big=null,bigW=null;const gy=(x,z)=>big?big.gy(x,z):gyS(x,z),gyS=(x,z)=>{const u=cl((x-GO)");
r("WX[5]=WX[1];","WX[5]=WX[1];WX[6]={e:.55,s:[4.6,3.8,2.9],T:[.09,.22,.46],H:[.5,.55,.6],F:[.42,.48,.55],d:.0002,m:0,r:0,w:.25,x:.56};");
r("p.z-=.0012;","p.z-=.0012*shk;");r("uniform highp sampler2DShadow shm;","uniform highp sampler2DShadow shm;uniform float shk;");
r("uniform highp sampler2D s;uniform vec4 pj;float lz(vec2 u){float d=texture(s,u).r*2.-1.;return 2.*.05*2600./(2600.05-d*2599.95);}","uniform highp sampler2D s;uniform vec4 pj;uniform vec2 nf;float lz(vec2 u){float d=texture(s,u).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-d*(nf.y-nf.x));}");
r("gl.uniform4f(p.u('pj'),asp/fo,1/fo,1/W,1/H)","{gl.uniform4f(p.u('pj'),asp/fo,1/fo,1/W,1/H);gl.uniform2f(p.u('nf'),big?.12:.05,big?9500:2600)}");
r("Pm=persp(fo,asp,.05,2600)","Pm=persp(fo,asp,big?.12:.05,big?9500:2600)");r("const w=wx,az=.12,","const w=wx,az=big?BAZ:.12,");
r("const ce=[e[0]+f[0]*15,e[1]-1,e[2]+f[2]*15],up=[ce[0]+sd[0]*70,ce[1]+sd[1]*70,ce[2]+sd[2]*70],LVm=mul([1/27,0,0,0,0,1/27,0,0,0,0,-1/75,0,0,0,-1,1],","const SR=big?62:27,ce=[e[0]+f[0]*(big?44:15),eg.on?gy(e[0]+f[0]*(big?44:15),e[2]+f[2]*(big?44:15))+2:e[1]-1,e[2]+f[2]*(big?44:15)],up=ce.map((v,i)=>v+sd[i]*(big?110:70)),LVm=mul([1/SR,0,0,0,0,1/SR,0,0,0,0,big?-1/115:-1/75,0,0,0,-1,1],");
r("gl.uniform1i(u('shm'),2);","gl.uniform1i(u('shm'),2);gl.uniform1f(u('shk'),big?.7:1);");
r("let fr=fires[0],bd=1e9;","let fr=fires[0]||[0,-9999,0],bd=1e9;");
r("if(stage!=5)for(const u of bgU){","if(big)for(const u of big.ldr){const q=far(u.x,u.z);if(q.b&&q.d>25)continue;const w={u,...q,c1:C1T[u.team]};poseU(u);w.B=B.slice();if(u.horse){poseH(u.x,u.z,u.h,u.ph,cl(u.sp/8));w.H=B.slice();w.hc=u.c}vis.push(w)}if(stage!=5&&!big)for(const u of bgU){");
r("T(pl.x*.5+Math.sin(a)*(24+i*9),pl.y+19+i*6,pl.z*.5-26+","T(pl.x*(big?1:.5)+Math.sin(a)*(24+i*9),pl.y+19+i*6,pl.z*(big?1:.5)-26+");
r("put(0,I);dr(ENV,C1T[0],C2T[0]);","if(big)big.camps(dr,p==pD,put,M,T,RY,S);else{put(0,I);dr(ENV,C1T[0],C2T[0])}");r("if(sh&&q.d>46)continue;","if(sh&&q.d>(big?70:46))continue;");
r("if(stage){put(0,M(T(.04,gy(0,-58)","if(stage&&!big){put(0,M(T(.04,gy(0,-58)");
r("gl.bindFramebuffer(gl.FRAMEBUFFER,smF);gl.viewport(0,0,2048,2048);gl.clear(gl.DEPTH_BUFFER_BIT);use(pD);scene(pD,LVm);gl.bindTexture(gl.TEXTURE_2D,smT);","{const z=big?4096:2048;gl.bindFramebuffer(gl.FRAMEBUFFER,big?big.smF:smF);gl.viewport(0,0,z,z)}gl.clear(gl.DEPTH_BUFFER_BIT);use(pD);scene(pD,LVm);if(big)big.draw(use,LVm,e,fo,1,SR+46);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,big?big.SMT:smT);");
r("use(pT);gl.uniformMatrix4fv(pT.u('VP'),false,VP);for(const m of[TER,FAR])","if(big)big.draw(use,VP,e,fo,0,SR+46);else{use(pT);gl.uniformMatrix4fv(pT.u('VP'),false,VP);for(const m of[TER,FAR])");
r("gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,7,scale>.75?150000:75000);","gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,7,scale>.75?150000:75000)}if(big)big.fx(use,VP,H);");
// ---- шаг
r("const dr=scene(pB,VP);","if(big)big.eye(VP,e,fo);const dr=scene(pB,VP);");
r("if(over>2.8)begin(stage)","if(over>2.8){if(big){over=0;big.respawn()}else begin(stage)}");
r("(key.ShiftLeft||key.ShiftRight?13:8)","(key.ShiftLeft||key.ShiftRight?big?17:13:big?9:8)");
r("const r=Math.hypot(pl.x,pl.z),mr=stage==5?22:85;if(r>mr){","const r=Math.hypot(pl.x,pl.z),mr=stage==5?22:85;if(big){pl.x=cl(pl.x,60,big.W-60);pl.z=cl(pl.z,60,big.H-60)}else if(r>mr){");
r("if(Math.hypot(u.x,u.z)>72){const to=Math.atan2(-u.x,-u.z);","const bx_=big?pl.x:0,bz_=big?pl.z:0;if(Math.hypot(u.x-bx_,u.z-bz_)>(big?34:72)){const to=Math.atan2(bx_-u.x,bz_-u.z);");
r("if(Math.hypot(l.x,l.z)>68)","if(!big&&Math.hypot(l.x,l.z)>68)");r("obs(l,.8)}\n","obs(l,.8)}if(big)loose=loose.filter(l=>Math.hypot(l.x-pl.x,l.z-pl.z)<110);\n");
r("const c=n.tm?[0,-58]:[0,50],","const c=big?[big.near?.x||n.x,big.near?.z||n.z]:n.tm?[0,-58]:[0,50],");
r("if(Math.hypot(q.x,q.z)>85)q.h=Math.atan2(-q.x,-q.z);","{const a=big?big.near?.x||q.x:0,b=big?big.near?.z||q.z:0;if(Math.hypot(q.x-a,q.z-b)>(big?120:85))q.h=Math.atan2(a-q.x,b-q.z)}");
r("for(const u of bgU){const a=time*.055","if(big)return;for(const u of bgU){const a=time*.055");
r("const slo=(x,z,a,b)=>{const l=Math.hypot(a,b);return l<.01?1:cl(1-1.3*(gy(x+a/l,z+b/l)-gy(x,z)),.5,1.25)}","const slo=(x,z,a,b)=>{const l=Math.hypot(a,b);return l<.01?1:big?cl(1-.95*(gy(x+a/l*2,z+b/l*2)-gy(x,z))/2,.06,1.1):cl(1-1.3*(gy(x+a/l,z+b/l)-gy(x,z)),.5,1.25)}");
r("function kill(u){","function kill(u){if(big)big.dead(u,byP);");r("function hit(u,d,fx,fz,o={}){","let byP=false;function hit(u,d,fx,fz,o={}){byP=fx==pl.x&&fz==pl.z;");
r("function stepU(u,dt){","function stepU(u,dt){if(big&&u.reg&&big.hold(u,dt))return;");
r("lifeStep(dt);if(!over&&!won)talk(dt);","lifeStep(dt);if(!over&&!won)talk(dt);if(big)big.step(dt);");
r("const fin=stage==4?vil.p>=1:!alive(1).length;if(!over&&!won&&fin){won=true;stT=0;","const fin=big?big.done():stage==4?vil.p>=1:!alive(1).length;if(big&&fin&&!won){won=true;stT=0;const w=fin>0;title(w?'Жеңиш!':'Жеңилдик',(w?'Моңгол колу талкаланды. ':'Колуң талкаланды. ')+'Биздин жоготуу '+big.nf(big.lost[0])+', моңголдордуку '+big.nf(big.lost[1]),6500);if(w)say(SAY.win,'Жигит',1,1)}else if(!over&&!won&&fin){won=true;stT=0;");
r("const c=stage==6;$('mt')","const c=stage>5;leaveBig();$('mt')");
r("if(mSt!=stage||stT<.1)","if(big){const q=big.score();if(over||q>.07)mWin=1;else if(q<.01)mWin=0}else if(mSt!=stage||stT<.1)");
r("if(over||!won&&b&&(q>.12||pl.hp<30))mWin=1;else if(","if(big);else if(over||!won&&b&&(q>.12||pl.hp<30))mWin=1;else if(");
r("function begin(n){","function begin(n){if(n!=7)leaveBig();else{big=bigW;wx={...WX[6]}}");
r(" if(n==1){pl.x=0;pl.z=31;"," if(n==7)big.start(agM,agN,agC,+$('en').value,+$('tu').value,$('nm').value.trim());\n if(n==1){pl.x=0;pl.z=31;");
r("['Боевая подготовка','Твоё войско, твои правила']]","['Боевая подготовка','Твоё войско, твои правила'],['Баш кол башы','H — артымдан, T — чабуул, M — карта']]");
r("title(...TT[n-1]);tone(","if(big){pl.hs.sp=0;pl.pit=-.03}title(...TT[n-1]);tone(");
// ---- управление
const B=fs.readFileSync(__dirname+'/world.js','utf8')+fs.readFileSync(__dirname+'/campaign.js','utf8').replace('/*KOMANDA*/',()=>fs.readFileSync(__dirname+'/komanda.js','utf8'));
s=s.replace("// ---------- управление\n",()=>`// ---------- большой поход
const BAZ=.85,agN=[20000,12000,9000,9000],agC=[3000,3000,3000,3000];let agM=0,home0=null;
const YM=[0,1].map(k=>{const fc=k?[.6,.6,.62]:[.8,.76,.68];loft(0,[[0,2.5],[1.45,2.5],[1.6,2.62],[1.62,2.5],[2.5,.95],[2.75,.5],[2.8,.42]],7,fc,{n:30});loft(0,[[2.78,.5],[2.9,.45],[2.92,.2],[2.85,0]],6,WD,{n:14});loft(0,[[.62,2.52],[.7,2.56],[.84,2.56],[.92,2.52]],0,C1,{n:30});loft(0,[[1.36,2.52],[1.42,2.555],[1.5,2.56],[1.55,2.53]],0,C1,{n:30});loft(0,[[0,.55,.06,0,2.5],[1.35,.55,.06,0,2.5],[1.4,0,0,0,2.5]],7,[.55,.14,.08],{m:RY(PI*.8),n:14});for(let i=0;i<9;i++){const a=i*.698;tube(0,[[Math.sin(a)*2.6,1.6,Math.cos(a)*2.6],[Math.sin(a)*1.0,2.5,Math.cos(a)*1.0],[Math.sin(a)*.5,2.8,Math.cos(a)*.5]],.018,2,LE,{n:4})}return mk()});
{for(let i=0;i<9;i++){const a=i*.7;ball(0,Math.sin(a)*.6,.03,Math.cos(a)*.6,.14,.11,.13,12,[.3,.28,.26])}for(let i=0;i<5;i++){const a=i*1.26;tube(0,[[Math.sin(a)*.45,0,Math.cos(a)*.45],[0,.4,0]],.05,13,[.12,.06,.03])}for(let i=0;i<3;i++){const a=i*2.09;tube(0,[[Math.sin(a)*.75,0,Math.cos(a)*.75],[0,1.75,0]],.028,6,WD)}tube(0,[[0,1.7,0],[0,1.02,0]],.007,5,[.1,.1,.1],{n:4});loft(0,[[.55,0],[.57,.14],[.68,.27],[.85,.32],[.92,.3],[.94,.33],[.95,.3],[.8,.28],[.7,0]],5,[.09,.085,.08],{n:18});for(let i=0;i<4;i++){const a=i*1.5+.4;ball(0,Math.sin(a)*1.9,.12,Math.cos(a)*1.9,.35,.13,.3,7,i%2?[.5,.12,.08]:[.55,.48,.36])}}const KZM=mk();
{tube(0,[[0,-.3,0],[0,6.4,0]],t=>.07-.02*t,6,WD);ball(0,0,6.5,0,.09,.18,.09,8,GD);for(let i=0;i<14;i++){const a=i*.45;ball(0,Math.sin(a)*.9,.08,Math.cos(a)*.9,.22,.17,.2,12,[.36,.33,.3])}}const PLM=mk();
function leaveBig(){if(!big)return;big.toggle(0);big=null;$('log').replaceChildren();$('ord').replaceChildren();$('grp').replaceChildren();$('tac').style.display='none';$('ov').getContext('2d').clearRect(0,0,9999,9999);OB.length=fires.length=0;OB.push(...home0.OB);fires.push(...home0.F);npcs.forEach((n,i)=>Object.assign(n,home0.N[i]));sheep.forEach((n,i)=>Object.assign(n,home0.S[i]));us=[];loose=[]}
function shout(){tone(196,190,1,.09,0,'sawtooth');tone(247,240,1,.07,.04,'sawtooth')}
function bigWorld(){${"const SUN=[Math.sin(BAZ)*Math.cos(WX[6].e),Math.sin(WX[6].e),-Math.cos(BAZ)*Math.cos(WX[6].e)];"}
${B}}
function needWorld(){if(bigW)return true;home0={OB:OB.slice(),F:fires.slice(),N:npcs.map(n=>({...n})),S:sheep.map(n=>({...n}))};bigW=bigWorld();return true}
{const TN=['Атчандар','Кылыччандар','Жаачылар','Найзакерлер'],RK=[[10000,'Түмөн башы'],[5000,'Беш миң башы'],[3000,'Үч миң башы'],[1000,'Миң башы'],[500,'Беш жүз башы'],[300,'Үч жүз башы'],[100,'Жүз башы']],CAP=50000,nf=v=>Math.round(v).toString().replace(/\\B(?=(\\d{3})+$)/g,' '),split=(n,M)=>{const o=[];while(n>0){const k=RK.find(k=>k[0]<=M&&k[0]<=n);const q=k?k[0]:n;o.push(q);n-=q}return o};
$('rows').innerHTML=TN.map((n,i)=>'<div class="row"><b>'+n+'</b><input type="range" min="0" max="'+CAP+'" step="100" id="r'+i+'" aria-label="'+n+'"><input type="number" min="0" max="'+CAP+'" id="n'+i+'" aria-label="'+n+' саны"><select id="c'+i+'" aria-label="'+n+' башчысы">'+RK.slice().reverse().map(k=>'<option value="'+k[0]+'">'+k[1]+'</option>').join('')+'</select><small id="s'+i+'"></small></div>').join('');
const upd=()=>{let q=0;agN.forEach((v,i)=>{q+=v;$('r'+i).value=v;if(document.activeElement!=$('n'+i))$('n'+i).value=v;$('c'+i).value=agC[i];const m={};for(const x of split(v,agC[i])){const k=(RK.find(k=>k[0]<=x)||RK[6])[1];m[k]=(m[k]||0)+1}$('s'+i).textContent=v?Object.entries(m).map(([k,c])=>c+' '+k).join(', '):'жок'});$('tot').textContent=nf(q)+' / '+nf(CAP);$('g1').disabled=$('g2').disabled=!q;$('ev').textContent=nf($('en').value)};
agN.forEach((_,i)=>{const set=v=>{const o=agN.reduce((a,b,j)=>a+(j==i?0:b),0);agN[i]=cl(Math.round(+v||0),0,CAP-o);$('pr').value='';upd()};$('r'+i).oninput=e=>set(e.target.value);$('n'+i).oninput=e=>set(e.target.value);$('n'+i).onblur=upd;$('c'+i).onchange=e=>{agC[i]=+e.target.value;upd()}});$('en').oninput=upd;$('pr').onchange=e=>{const v=e.target.value,p=[[12500,12500,12500,12500],[35000,5000,5000,5000],[8000,16000,12000,14000],[500,300,300,300]][v];if(p){p.forEach((x,i)=>{agN[i]=x;agC[i]=x<1000?100:3000});upd();$('pr').value=v}};
$('tu').innerHTML=['Кушчу','Саруу','Солто','Сарыбагыш','Багыш','Саяк','Монолдор','Азык','Бугу','Кыпчак','Муңгуш','Адигине','Черик'].map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('');$('tu').value=2;upd();
$('bb').onclick=()=>{const o=$('ag').style.display=='block';$('ag').style.display=o?'none':'block';$('tr').style.display='none';if(!o&&!bigW){$('gw').textContent='Дүйнө түзүлүүдө…';$('g1').disabled=$('g2').disabled=true;setTimeout(()=>{try{needWorld();$('gw').textContent=''}catch(e){$('gw').textContent='Дүйнө ачылган жок: '+e.message;console.error(e);return}upd()},60)}};
$('g1').onclick=()=>{agM=0;launch(7)};$('g2').onclick=()=>{agM=1;launch(7)}}
// ---------- управление
`);
r("document.onpointerlockchange=()=>{const l=document.pointerLockElement==cv;","document.onpointerlockchange=()=>{const l=document.pointerLockElement==cv;if(big&&big.mapO&&!l)return;");
r("onmousemove=e=>{if(!play)return;","onmousemove=e=>{if(!play||big&&big.mapO)return;");r("onmousedown=e=>{if(!play)return;","onmousedown=e=>{if(!play||big&&big.mapO)return;");r("onwheel=()=>{if(play)","onwheel=()=>{if(play&&!(big&&big.mapO))");
r("if(e.repeat)return;key[e.code]=1;","if(big&&big.mapO){if(e.code=='Tab'||e.ctrlKey)e.preventDefault();if(e.repeat)return;if(e.code=='KeyM'||e.code=='Escape')big.toggle(0);else if(e.code=='KeyP')mTog();else big.mapKey(e.code,e);return}if(e.repeat)return;if(big&&big.tacO){const d=/^Digit([1-8])$/.exec(e.code);if(d){big.tactic(d[1]-1);return}}key[e.code]=1;if(big){const d=/^Digit([4-90])$/.exec(e.code);if(d)big.choose(d[1]=='0'?6:d[1]-4);if(/^Key[TBHNJZXCVGUIKL]$/.test(e.code))big.cmd(e.code[3])}");
r("if(e.code=='KeyM')bigMap=!bigMap;","if(e.code=='KeyM'){if(big)big.toggle(1);else bigMap=!bigMap}");
r("function maps(){","function maps(){if(big){$('mm').style.display=$('cn').style.display=big.mapO?'none':'block';$('bm').style.display='none';return}");
r("hud();render();if(!froze","hud();eagleHud();render();if(big)big.ui(rd);if(!froze");
r("requestAnimationFrame(frame)})()</script>","if(HASH=='#t')window.G_={gy,eg,drop,falling,launchEagle,pl,key,begin,step,launch,needWorld,render,TT,get us(){return us},get big(){return big},get stage(){return stage},get over(){return over},get won(){return won},get scale(){return scale},showMenu,set ag(v){agM=v},agN,agC,OB,TRK,wpn,bot,mount,eyeP,get mWin(){return mWin},PHY,GX:GX_,kill,hit,set wx(v){wx=v},WX,get loose(){return loose}};\nrequestAnimationFrame(frame)})()</script>");
// ---- настоящие материалы, небо, свет, физика
{const G=require('./gfx_glsl.cjs'),rd=n=>fs.readFileSync(__dirname+'/'+n,'utf8');
r("return c*c*(c*.3+.7);}\nfloat h1(","return c*c*(c*.3+.7);}\n"+G.COM+"float h1(");
{const a=s.indexOf('float shd(vec3 P){'),b=s.indexOf('\n',a);if(a<0)throw Error('shd');s=s.slice(0,a)+'#ifdef FS_\n'+G.SHD+'\n#else\nfloat shd(vec3 P){return 1.;}\n#endif'+s.slice(b)}
r("vec3 sky(vec3 d){","vec3 sky(vec3 d){if(skq.x>.5)return skT(d,2.);");
r("vec3 amb(vec3 n){","vec3 amb(vec3 n){if(skq.x>.5)return shA(n)*.95+fg.z*.5;");
r("return mix(c,fC+sC*(pow(s,8.)*.1+pow(s,2.)*.025),a);}","vec3 fc=fC+sC*(pow(s,8.)*.1+pow(s,2.)*.025);if(skq.x>.5)fc=mix(skT(normalize(vec3(v.x,max(v.y,0.)+.035,v.z)),5.)*mix(1.,.72,pow(s,6.))+sC*pow(s,8.)*.02,fc,smoothstep(.004,.013,fg.x));return mix(c,fc,a);}");
r("e=mix(e,amb(n),r*.8);e=mix(e,kH*(.35+.5*max(rf.y,0.)),m*.45);","if(skq.x>.5)e=mix(shA(vec3(0.,-1.,0.))*.9,skT(vec3(rf.x,max(rf.y,.01),rf.z),1.+r*7.),smoothstep(-.15,.1,rf.y));else{e=mix(e,amb(n),r*.8);e=mix(e,kH*(.35+.5*max(rf.y,0.)),m*.45);}");
r("if(d.y>.01){vec2 q=d.xz/(d.y+.12);","if(skq.x>.5){c=skT(d,0.);c+=sC*(smoothstep(.99965,.99985,s)*20.+pow(max(s,0.),900.)*.8)*(1.-smoothstep(.2,.6,fg.w)*.95);}else if(d.y>.01){vec2 q=d.xz/(d.y+.12);");
r("c=mix(c,fC+sC*(pow(max(s,0.),8.)*.1+pow(max(s,0.),2.)*.025),exp(","if(skq.x>.5){float k_=smoothstep(.004,.013,fg.x);c=mix(c,mix(c,fC,.6),k_);c=mix(c,fC+sC*(pow(max(s,0.),8.)*.1+pow(max(s,0.),2.)*.025),k_*exp(-max(d.y,0.)*3.2)*.9);}else c=mix(c,fC+sC*(pow(max(s,0.),8.)*.1+pow(max(s,0.),2.)*.025),exp(");
r("gl.shaderSource(o,COM+s)","gl.shaderSource(o,(k==gl.FRAGMENT_SHADER?COM.replace('300 es','300 es\\n#define FS_'):COM)+s)");r("const TF=GC+`","const TF=GC+`"+G.GRD);
r("float s=shd(P);vec3 c=shade(a,mix(.95,.7,storm*.6),0.,n,v,s,.75+.25*g);",G.ST+"float s=shd(P);vec3 c=shade(a,ro_,0.,n,v,s,ao_);");
r("use(pS);gl.uniform2f(","gfxFrame(big?big.SMT:smT);use(pS);gl.uniform2f(");
r("gl.uniform1i(u('shm'),2);","gfxUse(u,az,SR);gl.uniform1i(u('shm'),2);");
r("gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,null);","gl.activeTexture(gl.TEXTURE6);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,null);");
r("// ---------- кадр\n","const GRD_=`"+G.GRD+"`;\n"+rd('gfx.js')+rd('phys.js')+"// ---------- кадр\n");
r("function ragStep(u,dt){const g=u.rg;g.t+=dt;if(g.off)return;","function ragStep(u,dt){const g=u.rg;g.t+=dt;if(g.ph){PHY.sync(u);return}if(g.off||PHY.rag(u))return;");
}
r("float w=(.0055+.0013*min(d,40.))","float w=(.0042+.0012*min(d,40.))");
r("vec3 c=C*(amb(vec3(0,1,0))*(.35+.65*K)","vec3 Cg=C*mix(vec3(1.),vec3(.86,1.04,.62),skq.x);vec3 c=Cg*(amb(vec3(0,1,0))*(.22+.68*K*K)");
r("out vec3 P,N,Cc;","out vec3 P,N,Cc,PE;");r("'vec3 P,N,Cc;vec2 U;float Mt;'","'vec3 P,N,Cc,PE;vec2 U;float Mt;'");r("P=w.xyz;U=uv;","P=w.xyz;PE=P-eye;U=uv;");r("in vec3 P,N,Cc;in vec2 U;flat in","in vec3 P,N,Cc,PE;in vec2 U;flat in");r("vec3 bmp(vec3 n,float h){vec3 a=dFdx(P),b=dFdy(P),","vec3 bmp(vec3 n,float h){vec3 a=dFdx(PE),b=dFdy(PE),");
r("eagleStep(dt);pl.noSp-=dt;","PHY.step(dt);eagleStep(dt);pl.noSp-=dt;");
r("us=us.filter(u=>0);","us=us.filter(u=>0);PHY.clear();");
r("if(u.horse){loose.push({x:u.x,","if(u.horse){if(!(Math.random()<.45&&PHY.horse(u.x,u.z,u.h,u.ph,u.sp,u.c,C1T[u.team],u.im)))loose.push({x:u.x,");
r("put(8,M(fl,T(0,-.17,.075)));put(9,lm(","put(8,g.sm?M(g.sm,S(k)):M(fl,T(0,-.17,.075)));put(9,lm(");
r("put(13,g.hat?M(","put(13,g.hm?M(g.hm,S(k),T(0,-.3,0)):g.hat?M(");
r("}for(const n of npcs){const q=far(n.x,n.z);if(q.d>90","}for(const h of PHY.dh){const q=far(h.x,h.z);if(q.b&&q.d>30)continue;PHY.hpose(h);vis.push({u:{},...q,H:B.slice(),hc:h.c,c1:h.c1})}for(const n of npcs){const q=far(n.x,n.z);if(q.d>90");
// ---- настоящие люди и кони
{const G=require('./models_glsl.cjs');
r("uniform vec3 c1,c2;uniform float hum;","uniform vec3 c1,c2;uniform float hum,skn,mth,jaw;uniform mat4 IB[14];");
r("layout(location=5)in float b;uniform mat4 VP,B[14];","layout(location=5)in float b;layout(location=6)in vec4 bi;layout(location=7)in vec4 bw;uniform mat4 VP,B[14];");
r("mat4 X=B[int(b+.5)];vec4 w=X*vec4(p,1.);",G.V);r("if(hum>.5&&b<.5&&p.y<-.04)","if(hum>.5&&skn<.5&&b<.5&&p.y<-.04)");
r("PE=P-eye;U=uv;","PE=P-eye;U=uv_;");r("Cc=c.x<-1.5?c2:c.x<-.5?c1:c;gl_Position=VP*w;}","Cc=c.x<-1.5?c2:c.x<-.5?c1:c;if(skn>.5&&m>20.5&&m<21.5)Cc=c1*.22+.006;gl_Position=VP*w;if(skn>1.5&&(m>24.5&&m<25.5||m>21.5&&m<22.5&&c.y>.4))gl_Position=vec4(2.,2.,2.,1.);}");
r("uniform float flash,vmf,hum;","uniform float flash,vmf,hum;uniform highp sampler2DArray md;uniform vec2 gz;");r("if(m==0||m==9){float w=sin(U.x*2400.)",G.F+"if(m==0||m==9){float w=sin(U.x*2400.)");
r("function poseW(root,o){","function poseW0(root,o){");r("const th=o.ride?1.15:","const th=o.ride?(MD.on?.86:1.15):");r("kn=o.ride?1.35:","kn=o.ride?(MD.on?1.14:1.35):");r("RZ(o.ride?(s?.62:-.62)","RZ(o.ride?(MD.on?.42:.62)*(s?1:-1)");r("(s?.07:-.07)),RX(","(s?.07:-.07)),RX(");r("// ================= настоящие материалы",rd_('models.js')+rd_('baatyr.js')+"// ================= настоящие материалы");
r("gl.bindVertexArray(m.v);gl.drawArrays(gl.TRIANGLES,0,m.n)};","MD.draw(p,m)};p.dep=p!=pB?1:0;");
r("if(q.B)dr(q.m||WA[q.u.team][q.u.v],q.c1,","if(q.B&&!q.m&&MD.on)MD.man(dr,p,q,q.c2?q.c2:q.u.v==2?[.05,.075,.2]:q.u.k2,q.u.heavy&&q.u.st=='wind'?.18+.18*Math.sin(time*30):0,sh);else if(q.B&&q.np!=null&&MD.on)MD.npc(dr,p,q);else if(q.B)dr(q.m||WA[q.u.team][q.u.v],q.c1,");r("L:[6,8,7][n.k],","L:[6,8,7][n.k],np:n.k,tm:n.tm,");r("hand(0,I,2,[.19,.1,.055],4,SK,10);hand(2,MIR,2,[.19,.1,.055],4,SK,10);","VMO=(()=>{const d=D;D=[];hand(0,I,2,[.19,.1,.055],4,SK,10);hand(2,MIR,2,[.19,.1,.055],4,SK,10);const r=mk();D=d;return r})();");r("// руки и оружие игрока","let VMO;// руки и оружие игрока");r("loft(b,[[-.3,.062],[-.32,.082],[-.36,.086],[-.38,.066]],3,FU,q);","grid.nf=1;loft(b,[[-.3,.062],[-.31,.078],[-.32,.084],[-.36,.087],[-.375,.08],[-.38,.066]],3,FU,q);grid.nf=0;");r("dr(VM,C1T[0],[.4,.1,.06]);","dr(VM,C1T[0],[.4,.1,.06]);dr(MD.on?MD.m.hands:VMO,C1T[0],[.4,.1,.06]);");
r("if(q.H)dr(HO,q.hc,q.c1,0,q.H)","if(q.H)dr(MD.on?MD.m.horse:HO,q.hc,q.c1,0,q.H)");
r("b=M(T(x,y,z),RY(h),RX(g));put(0,b);","b=M(T(x,y,z),RY(h),RX(g));if(MD.on){MD.horseP(b,ph,sp);return}put(0,b);");
r("y=mix(y,gyy+1.62+","y=mix(y,gyy+(MD.on?1.55:1.62)+");
r("poseW(R0,{ph:u.ph,","poseW(R0,{sp:u.st=='dead'||u.st=='watch'?0:u.sp,sk:skU(u),ph:u.ph,");r("{ph:n.ph,a:cl(n.sp/","{sp:n.sp,nm:n.cr>.2,ph:n.ph,a:cl(n.sp/");
r("ap(b[1],[.235,.4,0]),ap(b[1],[-.235,.4,0])","ap(b[1],[MD.on?.205:.235,.4,0]),ap(b[1],[MD.on?-.205:-.235,.4,0])");
r("RX(g.a),S(k),T(0,-.3,0)):mul(hm,HT_)","RX(g.a),S(k),T(0,-.3,0)):mul(hm,MD.on?MD.hat:HT_)");
r("u.ph+=m*2.1+","u.ph+=m*(MD.on?mix(4.36,2.37,ss(1.7,3.4,u.sp)):2.1)+");r("(u.sp>.4?4+u.sp*.55:0):u.sp*2.1)","(u.sp>.4?4+u.sp*.55:0):u.sp*(MD.on?mix(4.36,2.37,ss(1.7,3.4,u.sp)):2.1))");
r("gl.uniform1i(u('shr'),6);","gl.uniform1i(u('shr'),6);gl.uniform1i(u('md'),4);");r("for(const f of[sky_,phy_,mat_])","for(const f of[async()=>{await MD.load(js);ldGo('models')},sky_,phy_,mat_])");
r("for(let k=0;k<4;k++){mk(3+k*2,[cap(.18,.075,0,-.28,0),20]);mk(4+k*2,[cap(.2,.048,0,-.3,0),9])}","for(let k=0;k<4;k++){if(MD.on){mk(3+k*2,[k>1?cap(.17,.085,0,-.25,0):cap(.11,.075,0,-.18,0),20]);mk(4+k*2,[cap(.18,.048,0,-.25,.0),9])}else{mk(3+k*2,[cap(.18,.075,0,-.28,0),20]);mk(4+k*2,[cap(.2,.048,0,-.3,0),9])}}");
r("mk(0,[cap(.46,.285,0,-.02,-.05,1),250]);","mk(0,[MD.on?cap(.42,.3,0,-.09,-.08,1):cap(.46,.285,0,-.02,-.05,1),250]);");r("GX:GX_,","GX:GX_,MD,get npcs(){return npcs},");
}
// ---- движения коней и всадников, кок-бору
r("// ---------- кадр\n",rd_('kokboru.js')+"// ---------- кадр\n");
r("OB.push([x,z,s*.85])","OB.push([x,z,s*.85,1])");
{const a=s.indexOf(" for(let i=0;i<70;i++){const a=R(2*PI),r=R(14,110)"),e=s.indexOf('\n',a),L=s.slice(a,e);if(a<0)throw Error('камни');s=s.slice(0,a)+s.slice(e+1);r("const ENV=mk();","const ENV=mk();{"+L+"}const RKS=mk();")}
r("else{put(0,I);dr(ENV,C1T[0],C2T[0])}","else{put(0,I);dr(ENV,C1T[0],C2T[0]);if(kb.on)kbDraw(dr,p);else dr(RKS,C1T[0],C2T[0])}");
r("for(const m of[TER,FAR])","for(const m of[kb.on?kb.T:TER,FAR])");
r("const GC=\`","const GC=\`uniform float kbo;float kbm(vec2 p){if(kbo<.5)return 0.;vec2 q=abs(p)-vec2(61.5,22.5);float d=max(q.x,q.y)+(no(p*.4)-.5)*4.;return smoothstep(1.5,-1.5,d)*(.7+.3*smoothstep(.25,.6,no(p*.23+4.)));}");
r("float dt=smoothstep(.52,.68,fb(P.xz*.13+7.));a=mix(","float kq=kbm(P.xz),dt=max(min(1.,kq*1.5),smoothstep(.52,.68,fb(P.xz*.13+7.)));a=mix(");
r("float s=shd(P);vec3 c=shade(a,ro_,0.,n,v,s,ao_);","if(kbo>.5){vec2 q=abs(P.xz);float r=length(P.xz),w=max(.09,d*.0018),l=0.;if(q.x<60.1&&q.y<21.1)l=max(smoothstep(w,w*.4,abs(q.x-60.)),smoothstep(w,w*.4,abs(q.y-21.)));l=max(l,smoothstep(w,w*.4,abs(r-5.)));l=max(l,smoothstep(w,w*.4,q.x)*step(q.y,21.));a=mix(a,vec3(.72,.7,.64),l*.75*smoothstep(.2,.5,no(P.xz*3.)+.12));}float s=shd(P);vec3 c=shade(a,ro_,0.,n,v,s,ao_);");
r("float rk=smoothstep(.86,.7,n.y+","float rk=smoothstep(.86,.7,normalize(N).y+");r("(1.-dirt*.75);","(1.-dirt*.75)*(1.-kbm(b)*1.0);");r("C=gcol(b)*mix(.7,1.35,q.z)+vec3(.24,.2,.13)*tall*smoothstep(.45,1.,k);gl_Position=VP*vec4(p,1.);}","C=gcol(b)*mix(.7,1.35,q.z)+vec3(.24,.2,.13)*tall*smoothstep(.45,1.,k);gl_Position=VP*vec4(p,1.);if(H<.02)gl_Position=vec4(2.,2.,2.,1.);}");
r("gl.uniform1f(u('mq'),G.mq);","gl.uniform1f(u('mq'),G.mq);gl.uniform1f(u('kbo'),kb.on);");
// посадка и ход коня во всей игре
r("b=M(T(x,y,z),RY(h),RX(g));if(MD.on){MD.horseP(b,ph,sp);return}","hx=HX,gg=gy(x,z),b=M(T(x,gg,z),RY(h),hx?dynM(hx):I,T(0,y-gg,0),RX(g));HX=null;if(MD.on){MD.horseP(b,ph,sp,hx);return}");
r("poseH(h.x,h.z,h.h,h.ph,u.horse?cl(u.sp/8):1)","HX=h;poseH(h.x,h.z,h.h,h.ph,u.horse?cl(u.sp/8):1)");
r("poseH(h.x,h.z,h.h,h.ph,cl(Math.abs(h.sp)/8))","HX=h;poseH(h.x,h.z,h.h,h.ph,cl(Math.abs(h.sp)/8))");
r("function poseU(u){if(u.rg){poseR(u);return false}","function poseU(u){if(u.rg){poseR(u);return false}if(u.kb){poseK(u);return false}");
r("R0=M(T(u.x,y+br,u.z),ro,","R0=M(u.horse&&u.st!='dead'?M(T(u.x,gyy,u.z),ro,dynM(u),T(0,y+br-gyy+.07*gal(u.sp),0)):M(T(u.x,y+br,u.z),ro),");
r("lean:u.horse?.2:lean","lean:u.horse?.18+.36*gal(u.sp)-(u.br||0)*.2:lean");
r("u.ph+=dt*(4+u.sp*.55);u.cd-=dt;","u.ph+=dt*HF(u.sp);u.cd-=dt;");r("hs.ph+=hs.sp*dt*.95;","hs.ph+=HF(hs.sp)*dt;");r("l.ph+=dt*l.sp*.95;","l.ph+=dt*HF(l.sp);");
r("(key.ShiftLeft||key.ShiftRight?big?17:13:big?9:8)","(key.ShiftLeft||key.ShiftRight?big?17:13:big?9:8)*kbG()");
r("lifeStep(dt);if(!over&&!won)talk(dt);","lifeStep(dt);kbStep(dt);horseDyn(dt);if(!over&&!won&&!kb.on)talk(dt);");
r("const thr=us.filter(u=>u.st!='dead'","const thr=us.filter(u=>!kb.on&&u.st!='dead'");
r("function stepU(u,dt){","function stepU(u,dt){if(u.kb){kbU(u,dt);return}");
r("const fin=big?big.done():","const fin=kb.on?0:big?big.done():");
r("const c=stage>5;leaveBig();$('mt').textContent=c?","const c=stage>5,k_=stage==8;leaveBig();kbLeave();$('mt').textContent=k_?'Кок-бору окончен. Сыграем ещё или в поход?':c?");
r("function begin(n){","function begin(n){if(n!=8)kbLeave();");
r("title(...TT[n-1]);tone(","if(n==8)kbStart();title(...TT[n-1]);tone(");
r("'H — артымдан, T — чабуул, M — карта']]","'H — артымдан, T — чабуул, M — карта'],['Көк бөрү','Подними улак и забрось в синий казан']]");
r("WX[6]={","WX[7]={...WX[1],d:.0012,m:0,e:.62};WX[6]={");
r("F:fires.slice(),N:npcs.map(","F:fires.slice(),N:(kb.on?kb.N:npcs).map(");r("home0={OB:OB.slice()","home0={OB:(kb.on?kb.O:OB).slice()");r("S:sheep.map(n=>({...n}))};bigW","S:(kb.on?kb.S:sheep).map(n=>({...n}))};bigW");
r("if(big){const q=big.score();","if(kb.on)mWin=kb.sc[1]>kb.sc[0]?1:0;else if(big){const q=big.score();");r("if(big);else if(over||","if(big||kb.on);else if(over||");
// камера
r("const view=(e,f)=>{const z=f.map(v=>-v),x=nrm(crs([0,1,0],z))","const view=(e,f,up=[0,1,0])=>{const z=f.map(v=>-v),x=nrm(crs(up,z))");r("inv=(e,f)=>{const z=f.map(v=>-v),x=nrm(crs([0,1,0],z))","inv=(e,f,up=[0,1,0])=>{const z=f.map(v=>-v),x=nrm(crs(up,z))");
r("Vm=view(e,f),VP=mul(Pm,Vm),iV=inv(e,f);","uV=upV(),Vm=view(e,f,uV),VP=mul(Pm,Vm),iV=inv(e,f,uV);kVP=VP;");
r("let e=eyeP(),f=look();","let e=eyeP(),f=look();if(!eg.on&&stage&&!over){const q=eyeD();e=e.map((v,i)=>v+q[i])}");
r("+(over?-ss(0,1.2,over)*.3:0);","+(over?-ss(0,1.2,over)*.3:0)-(kb.on?kb.ln*.55:0);");
r("poseV(inv(e,f));","const iw=inv(e,f,uV);kb.on?poseVK(iw):poseV(iw);");
r("dr(MD.on?MD.m.hands:VMO,C1T[0],[.4,.1,.06]);","dr(MD.on?MD.m.hands:VMO,C1T[0],[.4,.1,.06]);if(kb.on)kbVM(dr,iw);");
// управление и экран
r("onmousedown=e=>{if(!play||big&&big.mapO)return;","onmousedown=e=>{if(!play||big&&big.mapO)return;if(kb.on){e.preventDefault();kbDown(e.button);return}");
r("onmouseup=e=>{","onmouseup=e=>{if(kb.on){if(play)kbUp(e.button);return}");r("onwheel=()=>{if(play&&","onwheel=()=>{if(play&&!kb.on&&");
r("key[e.code]=1;if(big){const d","key[e.code]=1;if(kb.on){kbKey(e.code);return}if(big){const d");
r("hud();eagleHud();","hud();kbHud();eagleHud();");r("function hud(){","function hud(){if(!kb.on)$('hp').parentNode.style.visibility='';");
r("if(!pl.mt)me2(g,(pl.hs.x-pl.x)*z","kbMap(g,z);if(!pl.mt)me2(g,(pl.hs.x-pl.x)*z");
r("safe:'Спасённые жители'","safe:'Спасённые жители',kbl:'Кок-бору: улак свободен',kbh:'Кок-бору: улак у наших',kbd:'Кок-бору: улак у соперника',kbe:'Кок-бору: просишь пас',kbg:'Кок-бору: гол'");
r('<button id="tb" class="g">','<button id="kk" class="g">Кок-бору</button><br><button id="kl" class="g" style="margin-left:0"></button><button id="tb" class="g">');r("$('tb').onclick=","$('kk').onclick=()=>launch(8);$('kl').onclick=kbLv;kbLb();$('tb').onclick=");
r('<div id="egh">','<div id="kbs"><div></div><p><span></span><em><u></u></em></p></div><div id="kbu" class="kbp"></div><div id="kbk" class="kbp"></div><div id="egh">');
r('#m{z-index:5}','#kbs{display:none;position:fixed;top:20px;left:50%;transform:translateX(-50%);text-align:center;text-shadow:0 1px 5px #000;pointer-events:none}#kbs>div{display:grid;grid-template-columns:1fr auto 1fr;gap:0 22px;align-items:center;font-size:21px;white-space:nowrap}#kbs b{font-weight:400}#kbs b:first-child{text-align:right;color:#ffb09a}#kbs b:nth-of-type(2){text-align:left;color:#a9c4ff}#kbs i{font-style:normal;font-size:40px;line-height:1;font-variant-numeric:tabular-nums}#kbs small{grid-column:1/4;font-size:18px;font-variant-numeric:tabular-nums}#kbs p{display:none;margin:12px auto 0;width:340px;font-size:18px}#kbs em{display:block;height:9px;background:#0009;margin-top:4px}#kbs u{display:block;height:100%;background:#d8a35a}.kbp{display:none;position:fixed;transform:translate(-50%,-100%);font-size:16px;white-space:nowrap;text-shadow:0 1px 4px #000,0 0 2px #000;pointer-events:none}#kbk{color:#a9c4ff}#m{z-index:5}');
r('<tr><td colspan="2"><br>Большой поход','<tr><td colspan="2"><br>Кок-бору: 4 минуты или до 5 голов</tr><tr><td>Левая кнопка<td>наклониться за улаком; тянуть его у соперника, прижавшись конём</tr><tr><td>Держать левую<td>замах: отпусти у синего казана или в сторону своего для паса</tr><tr><td>Правая кнопка<td>удержать улак, когда его вырывают</tr><tr><td>E<td>попросить пас</tr><tr><td>Пробел<td>рывок коня</tr><tr><td colspan="2"><br>Большой поход');
r("GX:GX_,MD,","GX:GX_,MD,kb,KZ,kbDown,kbUp,");
// ================= ат чабыш
r("// ---------- кадр\n",rd_('skachki.js')+rd_('noch.js')+"// ---------- кадр\n");
r("if(kb.on)kbDraw(dr,p);else dr(RKS,C1T[0],C2T[0])","if(kb.on)kbDraw(dr,p);else if(at.on)atDraw(dr);else dr(RKS,C1T[0],C2T[0])");
r("kb.on?kb.T:TER","kb.on?kb.T:at.on?at.T:TER");
r("uniform float kbo;float kbm(vec2 p){if(kbo<.5)return 0.;","uniform float kbo;float atd(vec2 p){vec2 q=abs(p)/vec2(165.,135.)+1e-5;float F=pow(pow(q.x,2.6)+pow(q.y,2.6),1./2.6),k=pow(F,-1.6);return(F-1.)/length(pow(q,vec2(1.6))*k/vec2(165.,135.));}float kbm(vec2 p){if(kbo<.5)return 0.;if(kbo>1.5){float d=abs(atd(p))+(no(p*.5)-.5)*1.4;return smoothstep(10.9,9.6,d);}");
r("if(kbo>.5){vec2 q=abs(P.xz);float r=length(P.xz)","if(kbo>1.5){ro_=max(ro_,.97);float e=atd(P.xz),t=smoothstep(10.6,9.7,abs(e));if(t>0.){float fd=1./(1.+d*.05),g=.5+.5*sin(e*15.+no(P.xz*.6)*1.6),h=smoothstep(.62,.8,no(P.xz*2.7))*smoothstep(.35,.6,no(P.xz*.33+3.));vec3 sd=vec3(.47,.35,.215)*(.86+.28*no(P.xz*.21))*(.92+.16*no(P.xz*9.));sd*=mix(1.,.8+.24*g,fd);sd*=1.-.42*h*fd;sd=mix(sd,sd*.8,smoothstep(3.5,0.,abs(e+4.5))*.6);a=mix(a,sd*(.75+.5*dot(a,vec3(.33))/.25),t*.92);ro_=mix(ro_,1.,t);if(P.z>0.)a=mix(a,vec3(.8,.78,.72),smoothstep(.55,.45,abs(P.x))*t*.9);}}if(kbo>.5&&kbo<1.5){vec2 q=abs(P.xz);float r=length(P.xz)");
r("gl.uniform1f(u('kbo'),kb.on);","gl.uniform1f(u('kbo'),kb.on?1:at.on?2:0);");
r("(key.ShiftLeft||key.ShiftRight?big?17:13:big?9:8)*kbG()","(key.ShiftLeft||key.ShiftRight?big?17:13:big?9:8)*kbG()");
r("hs.sp=pl.dodge>0?15:","hs.sp=at.on?atSp(dt):pl.dodge>0?15:");r("(pl.yaw+s*.75)","(pl.yaw+s*(at.on?.2:.75))");r("hs.h+=cl(df*3,-2,2)*dt","hs.h+=cl(df*(at.on?4:3),-(at.on?atTw:2),at.on?atTw:2)*dt");
r("mr=stage==5?22:85","mr=at.on?230:stage==5?22:85");
r("kbStep(dt);horseDyn(dt);if(!over&&!won&&!kb.on)talk(dt);","kbStep(dt);atStep(dt);horseDyn(dt);if(!over&&!won&&!kb.on&&!at.on)talk(dt);");
r("!kb.on&&u.st!='dead'","!kb.on&&!at.on&&u.st!='dead'");
r("if(u.kb){kbU(u,dt);return}","if(u.kb){u.at?atU(u,dt):kbU(u,dt);return}");
r("const fin=kb.on?0:big?","const fin=kb.on||at.on?0:big?");
r("k_=stage==8;leaveBig();kbLeave();","k_=stage==8,a_=stage==9;leaveBig();kbLeave();atLeave();");r("k_?'Кок-бору окончен. Сыграем ещё или в поход?':","a_?'Скачки окончены. Ещё заезд?':k_?'Кок-бору окончен. Сыграем ещё или в поход?':");
r("if(n!=8)kbLeave();","if(n!=8)kbLeave();if(n!=9)atLeave();");r("if(n==8)kbStart();","if(n==8)kbStart();if(n==9)atStart();");
r("['Көк бөрү','Подними улак и забрось в синий казан']]","['Көк бөрү','Подними улак и забрось в синий казан'],['Ат чабыш','Три круга, двенадцать коней']]");
r("WX[7]={","WX[8]={...WX[1],d:.0011,m:0,e:.5};WX[7]={");
r("(kb.on?kb.N:npcs)","(kb.on?kb.N:at.on?at.N:npcs)");r("(kb.on?kb.O:OB)","(kb.on?kb.O:at.on?at.O:OB)");r("(kb.on?kb.S:sheep)","(kb.on?kb.S:at.on?at.S:sheep)");
r("if(kb.on)mWin=kb.sc[1]>kb.sc[0]?1:0;","if(at.on)mWin=at.ph=='end'?(at.res[0]&&at.res[0].team?1:0):at.ld;else if(kb.on)mWin=kb.sc[1]>kb.sc[0]?1:0;");r("if(big||kb.on);","if(big||kb.on||at.on);");
r("const iw=inv(e,f,uV);","const iw=inv(e,f,uV);eyeW=e;lookW=f;at.fo=fo*Math.tan(62*PI/360);");
r("pl.sp>5?77:72","at.on?72+14*cl((pl.hs.sp-7)/10):pl.sp>5?77:72");
r("kb.on?poseVK(iw):poseV(iw);","kb.on||at.on?poseVK(iw):poseV(iw);");r("if(kb.on)kbVM(dr,iw);","if(kb.on)kbVM(dr,iw);if(at.on)atVM(dr,iw);");
r("if(kb.on){e.preventDefault();kbDown(e.button);return}","if(at.on){e.preventDefault();if(!e.button)atDown();return}if(kb.on){e.preventDefault();kbDown(e.button);return}");
r("onmouseup=e=>{","onmouseup=e=>{if(at.on)return;");r("if(play&&!kb.on&&","if(play&&!kb.on&&!at.on&&");
r("if(kb.on){kbKey(e.code);return}","if(at.on){atKey(e.code);return}if(kb.on){kbKey(e.code);return}");
r("kbHud();eagleHud();","kbHud();atHud();eagleHud();");r("if(!kb.on)$('hp')","if(!at.on)$('st').parentNode.style.visibility='';if(!kb.on&&!at.on)$('hp')");
r("function maps(){","function maps(){if(at.on&&stage){atMap();return}");
r("kbg:'Кок-бору: гол'","kbg:'Кок-бору: гол',atg:'Скачки: старт',atr:'Скачки: советы',att:'Скачки: конь устал',atl:'Скачки: последний круг',atf:'Скачки: финиш'");
r('<button id="kk" class="g">Кок-бору</button>','<br><button id="kk" class="g" style="margin-left:0">Кок-бору</button><button id="ka" class="g">Ат чабыш</button>');r("$('kk').onclick=","$('ka').onclick=()=>launch(9);$('kk').onclick=");
r('<div id="kbs">','<div id="ats"></div><div id="ate"><span></span><em><u></u></em></div><div id="atr"></div><div id="kbs">');
r('#kbs{display:none;','#ats{display:none;position:fixed;top:24px;left:30px;text-shadow:0 1px 5px #000;pointer-events:none;font-size:19px;line-height:1.35}#ats b{display:block;font-weight:400;font-size:64px;line-height:1;color:#fff3d8;font-variant-numeric:tabular-nums}#ats i{font-style:normal;font-size:26px;color:#d8cbb0}#ats span{display:block}#ats small{display:block;margin-top:8px;font-size:16px;color:#d8cbb0}#ate{display:none;position:fixed;left:50%;bottom:14px;transform:translateX(-50%);width:340px;text-align:center;font-size:17px;text-shadow:0 1px 4px #000;pointer-events:none}#ate em{display:block;height:10px;background:#0009;margin-top:5px}#ate u{display:block;height:100%}#atr{display:none;position:fixed;right:40px;top:50%;transform:translateY(-50%);background:#17110ce6;padding:18px 22px;font-size:18px;pointer-events:none}#atr h3{margin:0 0 10px;font-weight:400;font-size:22px;color:#fff3d8}#atr div{display:grid;grid-template-columns:34px 130px 90px 74px;padding:3px 8px;color:#d8cbb0;font-variant-numeric:tabular-nums}#atr div span:last-child{text-align:right}#atr .me{background:#8e2013;color:#fff}#kbs{display:none;');
r('<tr><td colspan="2"><br>Кок-бору: 4 минуты','<tr><td colspan="2"><br>Ат чабыш: три круга, двенадцать коней</tr><tr><td>W, мышь<td>скакать ровно, выбирать полосу; внутренняя короче</tr><tr><td>Shift<td>полный мах, конь быстро устаёт</tr><tr><td>Левая кнопка или пробел<td>камча: короткий рывок</tr><tr><td>S<td>придержать, конь отдышится</tr><tr><td>За чужой спиной<td>силы тратятся медленнее</tr><tr><td colspan="2"><br>Кок-бору: 4 минуты');
r("GX:GX_,MD,kb,","GX:GX_,MD,at,ATP,atR,atPl,atDown,kb,");
// посадка: таз гасит скачок, на рывке ниже к гриве
r("y+=bob;R_=p.slice(8,13)","y+=bob;if(u.at){const q=cl((u.sp-13.4)/2.6);lean+=.16*q-.12*(1-q)*g;z0-=Math.sin(u.ph+.9)*.05*g;y+=.05*q-bob*.45}R_=p.slice(8,13)");
r("if(!c&&u.wh<0&&u.sp>5){const q=Math.sin(-u.wh/.5*PI);","if(!c&&(u.at?u.wh<.5:u.wh<0)&&u.sp>5){const q=Math.sin(Math.abs(u.wh)/.5*PI);");
r("{const n=[...a,...d,...Y,...Z],t=time-(kb.vt??-9);","if(at.on)atHand(a,d);{const n=[...a,...d,...Y,...Z],t=time-(kb.vt??-9);");
// ================= ночь, живые звуки, голоса
r("uniform vec3 fire;","uniform vec4 FL[14];uniform vec2 ngt;vec3 fl_(vec3 P,vec3 n,float wr){vec3 c=vec3(0.);for(int i=0;i<14;i++){float w=FL[i].w;if(w<=0.)break;vec3 l=FL[i].xyz-P;float d2=dot(l,l);c+=vec3(1.,mix(.4,.47,ngt.y),mix(.1,.16,ngt.y))*w*mix(max(dot(n,l)/sqrt(d2+1e-4),0.),1.,wr)/(d2+mix(1.,2.6,ngt.y));}return c;}");
r("for(int i=0;i<1;i++){vec3 l=fire-P;float d2=dot(l,l);c+=a*vec3(1.,.4,.1)*max(dot(n,normalize(l)),0.)*9./(d2+1.);}","c+=a*fl_(P,n,.12*ngt.y);");
r("vec3 l=fire-P;c+=a*vec3(1.,.4,.1)*9./(dot(l,l)+1.);","c+=a*fl_(P,n,1.-.6*ngt.y);");r("vec3 l=fire-P;c+=C*vec3(1.,.4,.1)*9./(dot(l,l)+1.);","c+=C*fl_(P,vec3(0.,1.,0.),1.)*mix(1.,.25+.6*K,ngt.y);");
r("gl.uniform3f(u('fire'),fr[0],fr[1]+.7+Math.sin(time*13)*.06,fr[2]);","gl.uniform4fv(u('FL'),FLA);gl.uniform2f(u('ngt'),time%1e3,nt_);");
r(" let fr=fires[0]||[0,-9999,0],bd=1e9;for(const p of fires){const d=Math.hypot(p[0]-e[0],p[2]-e[2]);if(d<bd){bd=d;fr=p}}"," const nt_=isN()?1:0;noLight(e);");
r("mix(kH*.32+vec3(.05,.035,.02),","mix(kH*.32+vec3(.05,.035,.02)*(1.-ngt.y),");
r('gl.uniform4f(u("skq"),G.sh?1:0,','gl.uniform4f(u("skq"),G.sh&&!isN()?1:0,');
r("c+=sC*smoothstep(.99935,.9997,s)*14.*(1.-storm);","if(ngt.y<.5)c+=sC*smoothstep(.99935,.9997,s)*14.*(1.-storm);else{float up=smoothstep(-.02,.22,d.y);vec3 mw=normalize(vec3(.55,.42,.72));float bd=dot(d,mw)+.1*(fb(d.xz*3.+d.y*2.)-.5),mb=exp(-bd*bd*22.),mf=fb(d.xy*6.+d.zx*5.);c+=vec3(.05,.06,.095)*mb*mf*mf*1.6*up;for(int k=0;k<2;k++){vec3 q=d*(k<1?105.:210.),i=floor(q),f=fract(q)-.5;float h=h1(i.xy+i.z*37.7),g=h1(i.yz+i.x*11.3);if(h>(k<1?.962:.945)-.04*mb){float r=length(f-(vec3(g,fract(g*7.),fract(g*13.))-.5)*.5);c+=mix(vec3(.75,.86,1.2),vec3(1.2,.95,.7),fract(g*31.))*smoothstep(k<1?.19:.3,0.,r)*(k<1?2.6*g*g+.45:.6)*(.75+.25*sin(ngt.x*(2.+5.*g)+g*60.))*up;}}vec3 mt=(d-sD)*31.;float md_=smoothstep(.99952,.99961,s);c=mix(c,vec3(1.5,1.48,1.32)*(.62+.5*smoothstep(.3,.65,fb(mt.xy*2.4+mt.z+7.))),md_);c+=vec3(.16,.21,.32)*(pow(max(s,0.),900.)*.8+pow(max(s,0.),60.)*.16)*(1.-md_);}");
r("cv=mix(.5,.26,storm);float a=smoothstep(cv,cv+.3,k)","cv=mix(.5,.26,storm)+ngt.y*.07;float a=smoothstep(cv,cv+.3,k)*(1.-.35*ngt.y)");
// пламя
r("vec2 r=k.x>2.5?u*vec2(.012,1.)","vec2 r=k.x>3.5?u*vec2(.62,1.):k.x>2.5?u*vec2(.012,1.)");r("(k.x>2.5?vec3(.1,1.,.05):iV[1].xyz)","(k.x>3.5?vec3(0.,1.,0.):k.x>2.5?vec3(.1,1.,.05):iV[1].xyz)");r("float a=k.y,s=sin(a)","if(K>3.5)C.a=k.y;float a=k.y,s=sin(a)");
r("void main(){float r=length(v);if(K<.5){","void main(){float r=length(v);if(K>3.5){float y=v.y*.5+.5,n=fb(vec2(v.x*1.5+C.a,y*1.9-ngt.x*2.3+C.a*3.)),n2=no(vec2(v.x*4.+C.a,y*4.5-ngt.x*4.1));float x=v.x+(n-.5)*1.5*y+(n2-.5)*.35*y,w=.6*pow(max(1.-y,0.),.75)*smoothstep(-.12,.22,y)+.02,q=abs(x)/w,a=smoothstep(1.,.45,q)*smoothstep(.98,.6,y+(n-.5)*.7)*smoothstep(0.,.05,y);vec3 c=mix(vec3(4.2,.85,.08),vec3(7.5,3.6,.75),smoothstep(.95,.15,q+y*.55));o=vec4(c*C.rgb,a*.95);return;}if(K<.5){");
r("p.k==3?1:Math.min(","p.k>2?1:Math.min(");r("PN=900,","PN=2400,");r("ps.length<PN-60","ps.length<840");
r("const n=Math.min(PN,ps.length);if(n){","const nf_=noFlames(e),ps0=ps;if(nf_.length)ps=ps.concat(nf_);const n=Math.min(PN,ps.length);if(n){");
r(" gl.bindFramebuffer(gl.READ_FRAMEBUFFER,ms.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,full.f);gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.DEPTH_BUFFER_BIT"," ps=ps0;gl.bindFramebuffer(gl.READ_FRAMEBUFFER,ms.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,full.f);gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.DEPTH_BUFFER_BIT");
r("p.dep=p!=pB?1:0;if(big)","p.dep=p!=pB?1:0;noDraw(dr);if(big)");
// погода и время суток
r("wx=mixW(wx,WX[stage-1],","wx=mixW(wx,wxT(stage-1),");r("if(!stage){wx=WX[0];","if(!stage){wx=wxT(0);");r("big=bigW;wx={...WX[6]}}","big=bigW;wx={...wxT(6)}}");
r("function begin(n){","function begin(n){NO.key='';NO.H=null;");
r("WX[5]=WX[+$('ws').value];launch(6)","{const v=+$('ws').value;NO.tr=v==5?1:0;if(v<5)WX[5]=WX[v]}launch(6)");r('<option value="4">Гроза</option>','<option value="4">Гроза</option><option value="5">Ночь, факелы</option>');
r('<button id="tb" class="g">','<button id="kn" class="g"></button><button id="tb" class="g">');r("$('kl').onclick=kbLv;","$('kn').onclick=noSet;noLb();$('kl').onclick=kbLv;");
r("audio();if(ac)ac.resume();won=false;if(n)begin(n);","audio();if(ac)ac.resume();zvInit();won=false;if(n){begin(n);wx={...wxT(n-1)}}");
r("hud();kbHud();","zvStep();hud();kbHud();");r("kbStep(dt);atStep(dt);","kbStep(dt);atStep(dt);noSpark(dt);");
// голоса
r("const l=a[Math.random()*a.length|0];sayT=4.2;","a=sayL(a);const l=a[Math.random()*a.length|0];sayT=4.2;");
r("atg:'Скачки: старт'","kbs:'Кок-бору: начало',kbz:'Кок-бору: болельщики',kbw:'Кок-бору: победа',bgi:'Начало',bgt:'Ты: в атаку (T)',bgf:'Ты: за мной (H)',bgs:'Ты: стой (N)',bgd:'Ты: оборона (J)',bgg:'Ты: идти туда (B)',bgk:'Жигит в бою',bgm:'Монгол',bgv:'Жители айыла',bgw:'Победа',atz:'Скачки: болельщики',atw:'Скачки: призовое место',atg:'Скачки: старт'");
r("const say_=()=>{shout()};","const say_=()=>{shout();bgSay('T')};");r("tell(selN+': артымдан!')}","tell(selN+': артымдан!');bgSay('H')}");r("tell(selN+': токто')}","tell(selN+': токто');bgSay('N')}");r("tell(selN+': коргон!')}","tell(selN+': коргон!');bgSay('J')}");r("tell(selN+': ошол жерге бар')}","tell(selN+': ошол жерге бар');bgSay('B')}");
r("return{head:r=>{","return{ext,head:r=>{");
r("function needWorld(){","const bgSay=k=>say({T:SAY.bgt,H:SAY.bgf,N:SAY.bgs,J:SAY.bgd,B:SAY.bgg}[k],'Ты',.8,1);function needWorld(){");
r("const list=()=>{$('vl').replaceChildren();for(const k in SAY){const h=document.createElement('h3');h.textContent=RL[k]||k;","const list=()=>{$('vl').replaceChildren();const L_=VG.map(g=>[g[0],[]]);for(const k in SAY)L_[VG.findIndex(g=>g[1](k))][1].push(k);for(const[g,K]of L_){const t=K.flatMap(k=>SAY[k]),q=document.createElement('h2');q.textContent=g+': '+t.filter(l=>VO[l[0]]?.length).length+' из '+t.length;$('vl').append(q);for(const k of K){const h=document.createElement('h3');h.textContent=(RL[k]||k).replace(/^(Кок-бору|Скачки): /,'');");
r("$('vl').append(h,...SAY[k].map(row))}cnt()};","$('vl').append(h,...SAY[k].map(row))}}cnt()};");
r("if(w)say(SAY.win,'Жигит',1,1)}else if(!over","if(w)say(SAY.bgw,'Жигит',1,1)}else if(!over");
r("if(Math.random()<.2)say(SAY.foe,'Монгол',.7);","if(big){if(Math.random()<.25)say(SAY.bgm,'Монгол',.7);else say(SAY.bgk,'Жигит',.9)}else if(Math.random()<.2)say(SAY.foe,'Монгол',.7);");
r("say(f?SAY.fear:safe?","say(at.on?SAY.atz:kb.on?SAY.kbz:big?SAY.bgv:f?SAY.fear:safe?");
r("if(n==8)kbStart();","if(n==8){kbStart();setTimeout(()=>play&&kb.on&&say(SAY.kbs,'Аксакал',1,1),900)}if(n==7)setTimeout(()=>play&&big&&say(SAY.bgi,'Кол башчы',1,1),2500);");
r("function begin(n){","function begin(n){voStop();");r("async function voPlay(k){","let voN=null;const voStop=()=>{try{voN&&voN.stop()}catch{}voN=null};async function voPlay(k){");r("n.start(0,t.o,t.d)}","n.start(0,t.o,t.d);voN=n;n.onended=()=>{if(voN==n)voN=null}}");
r("say([SAY.start[0]],'Ты',.8,1)","say(big?SAY.bgt:[SAY.start[0]],'Ты',.8,1)");r("GX:GX_,MD,at,","GX:GX_,MD,get ac(){return ac},get mst(){return mst},get drn(){return drn},get wind(){return wind},NO,noSet,ZV,SAY,VO,sayL,get npcs(){return npcs},at,");
r("+(n.k==2?.16:0)","+(n.k==2&&!n.at?.16:0)");
r('<button id="tb" class="g">','<br><button id="tb" class="g" style="margin-left:0">');r('<button id="vb" class="g"','<br><button id="vb" style="margin-left:0" class="g"');r('#vo p{font-size:16px}','#vo p{font-size:16px}#vo h2{font-weight:400;font-size:23px;margin:26px 0 0;color:#fff3d8}#vo h2:first-child{margin-top:12px}');
r("const b=Math.floor(hs.ph/PI*1.5);if(b!=hs.lb){hs.lb=b;tone(88,42,.09,.5);hiss(480,1,.05,.3)}","if(ZV.on)hoof(hs,.8);else{const b=Math.floor(hs.ph/PI*1.5);if(b!=hs.lb){hs.lb=b;tone(88,42,.09,.5);hiss(480,1,.05,.3)}}");
// болельщики: машут, подпрыгивают, у каждого четвёртого ночью факел
r("function poseN(n){const y=gy(n.x,n.z)+(.95-.42*n.cr)*n.s,","function poseN(n){const ch=n.at?n.ch_||0:0,tc=n.tc&&isN(),y=gy(n.x,n.z)+(.95-.42*n.cr)*n.s+ch*.07*n.s*Math.max(0,Math.sin(time*(6.5+n.ph*.3)+n.ph*9)),");
r("{sp:n.sp,nm:n.cr>.2,ph:n.ph,","{sp:n.sp,nm:n.cr>.2,ph:n.ph,at_:ch,");
r("arm:n.cr>.2?[2.1,.3,1.7,0,0]:","arm:tc?[1.45+.7*ch+.12*Math.sin(time*3+n.ph),.2-.42*ch,.7-.5*ch,0,0]:ch>.05&&!n.cr?[mix(.2,2.85,ch)+ch*.18*Math.sin(time*7+n.ph*5),.14-.52*ch+.12*ch*Math.sin(time*5+n.ph*3),.25-.1*ch,0,0]:n.cr>.2?[2.1,.3,1.7,0,0]:");
r("sh:n.cr>.2?[2.1,.3,1.7,0,0]:","sh:ch>.05&&!n.cr&&(n.ph*10|0)%3?[mix(.2,2.75,ch)+ch*.22*Math.sin(time*6.4+n.ph*4),.14-.5*ch,.25-.08*ch,0,0]:n.cr>.2?[2.1,.3,1.7,0,0]:");
r("if(q.d>90||q.b&&q.d>25)continue;poseN(n);","if(q.d>(n.at?150:90)||q.b&&q.d>25)continue;poseN(n);if(n.tc&&nt_&&q.d<70){const m=bm(5);nh_.push([m[12],m[13]+.52,m[14],.12*Math.sin(n.ph)])}");
r(" const vis=[];for(const u of us){"," const vis=[],nh_=[];eyeW=e;for(const u of us){");r(" const scene=(p,vp)=>{"," NO.H=nh_;const scene=(p,vp)=>{");
// меню и пауза 30 кадров, игра до ~120: не занимать видеокарту целиком
r("function frame(ms_){","function frame(ms_){if(!TEST&&last&&ms_>last&&ms_-last<(play?5.4:30)){requestAnimationFrame(frame);return}");
r("kbs:'Кок-бору: начало'","ayu:'Кузнец хану',ayw:'Женщина хану',ayk:'Ребёнок хану',aye:'Аксакал хану',aym:'Джигит хану',ayz:'Кыз куумай: девушка зовёт',ayo:'Кыз куумай: догнал',ayj:'Кыз куумай: теперь ты убегай',ayb:'Күрөш: болельщики',ayc:'Чүкө: болельщики',ayd0:'Разговор 1: аксакал и мужчина',ayd1:'Разговор 2: женщина и женщина',ayd2:'Разговор 3: ребёнок и ребёнок',ayd3:'Разговор 4: женщина и ребёнок',ayd4:'Разговор 5: мужчина и кузнец',ayd5:'Разговор 6: мужчина и мужчина',ayd6:'Разговор 7: аксакал и ребёнок',ayd7:'Разговор 8: женщина и аксакал',ayd8:'Разговор 9: женщина и женщина',ayd9:'Разговор 10: мужчина и мужчина',ayd10:'Разговор 11: аксакал и аксакал',ayd11:'Разговор 12: кузнец и ребёнок',ayd12:'Разговор 13: мужчина и мужчина',ayd13:'Разговор 14: женщина и мужчина',ayd14:'Разговор 15: аксакал и мужчина',ayd15:'Разговор 16: женщина и женщина',ayd16:'Разговор 17: женщина и аксакал',ayd17:'Разговор 18: аксакал и мужчина',ayd18:'Разговор 19: мужчина и женщина',ayd19:'Разговор 20: мужчина и мужчина',ayd20:'Разговор 21: аксакал и ребёнок',kbs:'Кок-бору: начало'");
// ================= айыл
r("// ---------- кадр\n",rd_('ayil.js')+"// ---------- кадр\n");
r("for(const n of npcs){if(Math.hypot(n.x-pl.x,n.z-pl.z)>85)continue;","if(!ay.on)for(const n of npcs){if(Math.hypot(n.x-pl.x,n.z-pl.z)>85)continue;");
r("lifeStep(dt);kbStep(dt);atStep(dt);","lifeStep(dt);kbStep(dt);atStep(dt);ayStep(dt);");
r("if(!at.on||dt<=0)return;const hs=pl.hs,A=at.auto;","if(!at.on||dt<=0)return;if(at.kz){kzStep(dt);return}const hs=pl.hs,A=at.auto;");
r("function atU(o,dt){","function atU(o,dt){if(at.kz)return;");
r("function atHud(){if(!at.on||!stage)return;","function atHud(){if(!at.on||!stage)return;if(at.kz){kzHud();return}");
r("const fin=kb.on||at.on?0:","const fin=kb.on||at.on||ay.on?0:");
r("function atLeave(){if(!at.on)return;","function atLeave(){if(ay.on)ayLeave();if(!at.on)return;at.kz=0;");
r("function begin(n){","function begin(n){if(n!=10&&ay.on)ayLeave();");
r("function atStart(){","function atStart(){at.kz=0;");r("pl.y=gy(pl.x,pl.z)}\nfunction atLeave","pl.y=gy(pl.x,pl.z);if(at.kzq){at.kzq=0;kzStart()}}\nfunction atLeave");
r("at.on?at.N:npcs)","at.on?at.N:ay.on?ay.N:npcs)");
r("if(at.on){atKey(e.code);return}","if(ay.on&&stage==10){ayKey(e.code);return}if(at.on){atKey(e.code);return}");
r("if(at.on){e.preventDefault();if(!e.button)atDown();return}","if(ay.on&&stage==10){e.preventDefault();ayMouse(e.button,1);return}if(at.on){e.preventDefault();if(!e.button)atDown();return}");
r("onmouseup=e=>{if(at.on)return;","onmouseup=e=>{if(ay.on&&stage==10){if(play)ayMouse(e.button,0);return}if(at.on)return;");
r("f=[Math.sin(yw)*Math.cos(pt),Math.sin(pt),-Math.cos(yw)*Math.cos(pt)];","f=[Math.sin(yw)*Math.cos(pt),Math.sin(pt),-Math.cos(yw)*Math.cos(pt)];if(ay.on&&ay.cam){e=ay.cam.e.map(v=>v+R(-q,q)*.5);f=nrm(sub(ay.cam.l,e))}");
r("if(!over&&stage&&!pl.nv&&!eg.on){","if(!over&&stage&&!pl.nv&&!eg.on&&!ay.on){");
r("else dr(RKS,C1T[0],C2T[0])}","else dr(RKS,C1T[0],C2T[0]);if(ay.on&&AYM)ayDraw(dr)}");
r("function poseN(n){","function poseN(n){if(ay.on&&ayPose(n))return;");
r("poseN(n);if(n.tc&&nt_","poseN(n);if(n.k==3){vis.push({u:{team:0,v:n.id%2*3,kb:1,ng:AYM&&AYM.kp,s:n.s,k1:n.k1,k2:n.c2,st:n.lt_>time?'tk':'go'},...q,B:B.slice(),c1:n.c1,c2:n.c2});continue}if(n.tc&&nt_");
r("q.hc=u.c}if(q.B||q.H)vis.push(q)}","q.hc=u.c}if(u.gz)Object.assign(q,{m:CM[0][0],np:0,tm:0,hat:1,L:6,id:1,c1:u.c1_,c2:u.c2_,fv:[1.05,0,0]});if(q.B||q.H)vis.push(q)}");
r("dr(u.kb&&KG_?KG_[u.team]","dr(u.ng?u.ng:u.kb&&KG_?KG_[u.team]");
r("for(const s of[0,1]){const f=o.ph+(s?PI:0),b=9+s*2,x=s?.095:-.095;","for(const s of[0,1]){const f=o.ph+(s?PI:0),b=9+s*2,x=s?.095:-.095;if(o.lg2){const L=o.lg2[s],h=M(root,T(x,-.02,0),RZ(L[2]*(s?1:-1)),RX(-L[0]));put(b,h);put(b+1,M(h,T(0,-.46,0),RX(L[1])));continue}");
r("atHud();eagleHud();","atHud();ayHud();eagleHud();");
r("if(won&&stT>(stage>3?6.5:3.5)){won=false;if(stage<5)begin(stage+1);else{","if(won&&stT>(stage>3?6.5:3.5)){won=false;if(stage<5)begin(stage+1);else if(at.ry&&(stage==8||stage==9)){at.ry=0;begin(10);wx={...wxT(9)}}else{");
r("const launch=n=>{","const launch=n=>{if(n)at.ry=0;");
r("$('ka').onclick=()=>launch(9)","$('ka').onclick=()=>{at.kzq=0;launch(9)};$('ky').onclick=()=>{at.kzq=1;launch(9)};$('kv').onclick=()=>{ay.want=0;launch(10)};$('kr').onclick=()=>{ay.want='kur';launch(10)};$('kc').onclick=()=>{ay.want='chu';launch(10)}");
r('<button id="kk" class="g" style="margin-left:0">','<button id="kv" class="g" style="margin-left:0">Айыл</button><button id="kr" class="g">Күрөш</button><button id="kc" class="g">Чүкө</button><button id="ky" class="g">Кыз куумай</button><br><button id="kk" class="g" style="margin-left:0">');
r("const VG=[","const VG=[['Айыл: жизнь и разговоры',k=>k.startsWith('ay')],");
r('<div id="ats"></div>','<div id="ayh"></div><div id="ayk"><span></span><em><u></u></em></div>'+'<div class="ayb"></div>'.repeat(4)+'<div id="ats"></div>');
r('#ats{display:none;','#ayh{display:none;position:fixed;top:24px;left:30px;text-shadow:0 1px 5px #000;pointer-events:none;font-size:19px;line-height:1.4}#ayh b{display:block;font-weight:400;font-size:56px;line-height:1.1;color:#fff3d8;font-variant-numeric:tabular-nums}#ayh span{display:block}#ayk{display:none;position:fixed;left:50%;bottom:24px;transform:translateX(-50%);width:460px;text-align:center;font-size:22px;text-shadow:0 1px 6px #000,0 0 2px #000;pointer-events:none}#ayk em{display:block;height:9px;margin:9px auto 0;width:300px;background:#0008}#ayk u{display:block;height:100%;background:#d8a35a}.ayb{display:none;position:fixed;left:0;top:0;max-width:340px;padding:8px 15px 10px;background:#17110cdc;font-size:20px;line-height:1.3;text-align:center;pointer-events:none;transform-origin:0 0;color:#fff3d8}.ayb i{display:block;font-style:normal;font-size:14px;color:#f0b871}.ayb small{display:block;font-size:15px;color:#d8c7a4}#ats{display:none;');
r("NO,noSet,ZV,","ay,ayGame,ayC,ayKey,AYD,NO,noSet,ZV,");
r("if(n==9)atStart();title(...TT[n-1]);","title(...TT[n-1]);if(n==9)atStart();if(n==10)ayStart();");
r("uniform sampler2D hm;uniform vec3 push;","uniform sampler2D hm;uniform float ayf;uniform vec3 push;");
r("H*=mix(.12,1.,smoothstep(.5,1.7,d));","H*=mix(.12,1.,smoothstep(.5,1.7,d));if(ayf>.5){float m_=min(min(length(b-vec2(-8.,19.))-3.9,length(b-vec2(9.,20.))-2.5),min(length(b-vec2(-5.,32.6))-1.3,min(length((b-vec2(5.7,32.))*vec2(.75,1.))-1.3,length(b-vec2(16.3,36.7))-1.1)));m_=min(m_,min(length(b-vec2(-13.,39.))-3.,length(b-vec2(11.,42.))-3.));H*=mix(.05,1.,smoothstep(-.3,.9,m_+(no(b*2.)-.5)*.9));}");
r("gl.uniform1i(pG.u('hm'),1);","gl.uniform1i(pG.u('hm'),1);gl.uniform1f(pG.u('ayf'),ay.on?1:0);");
r("dr(o.m['cl'+u.team+u.v]","dr(o.m[u.ng?'cl6':'cl'+u.team+u.v]");
r("dr(o.ng[q.tm][q.np],","dr(o.ng[q.tm][q.hat||q.np],");
r("np:n.k,tm:n.tm,id:n.s}","np:n.k,tm:n.tm,id:n.s,hat:n.mai}");
// ---- силы беркута
{const EJ=fs.readFileSync(__dirname+'/sila.js','utf8');r("function eagleDraw(put,vis){",EJ+"\nfunction eagleDraw(put,vis){flockDraw(put,vis);");}
r("function eagleStep(dt){","function eagleStep(dt){flockStep(dt);if(eg.on)whirlStep(dt);");
r("const k=1-Math.exp(-dt*3.2);eg.vx+=(g[0]-eg.vx)*k;","if(eg.tw>0){const y=gy(eg.x,eg.z)+4.2,v=q.KeyS?4:11;g=[Math.sin(eg.yaw)*v,cl((y-eg.y)*2.4,-22,10),-Math.cos(eg.yaw)*v]}const k=1-Math.exp(-dt*3.2);eg.vx+=(g[0]-eg.vx)*k;");
r("if(!eg.cap&&eg.gt<0){","if(!eg.cap&&eg.gt<0&&!(eg.tw>0)){");
r("RY(h),RX(-p*.9),RZ(-eg.rl),S(eg.on?.78:1.35))","RY(h+(eg.tw>0?eg.ta:0)),RX(-p*.9),RZ(-eg.rl-(eg.tw>0?.9:0)),S(eg.tw>0?1.5:eg.on?.78:1.35))");
r("function eagleHud(){","function eagleHud(){silaHud();");
r("function eagleHome(m){","function eagleHome(m){eg.tw=0;");
r("const nf_=noFlames(e),","const nf_=noFlames(e).concat(whirlFx()),");
r("if(eg.on&&!/^Key[MP]$/.test(e.code))return;","if(eg.on&&e.code=='KeyQ'){flock();return}if(eg.on&&e.code=='KeyE'){whirl();return}if(eg.on&&!/^Key[MP]$/.test(e.code))return;");
r("if(ay.on&&ay.cam){e=","if(eg.on&&eg.tw>0){const w_=whirlCam(e,f);if(w_){e=w_.e;f=w_.f}}if(ay.on&&ay.cam){e=");
r("falling.length=0;eg.cd=0;","falling.length=0;eg.cd=0;egReset();");
r("return{ext,head:r=>{","return{ext,pick,pick,wound:(r,k)=>hit(r,k,null,1.6),follow,head:r=>{");
r('<div id="ats"></div>','<div id="egs"><div><b>Q</b><span>Стая</span><i></i><em></em></div><div><b>E</b><span>Смерч</span><i></i><em></em></div></div><div id="ats"></div>');
r("#ats{display:none;","#egs{display:none;position:fixed;right:34px;bottom:120px;gap:12px;pointer-events:none}#egs div{position:relative;width:92px;height:92px;background:#17110cd8;text-align:center;overflow:hidden;color:#f2e4cc}#egs .on{background:#8e2013}#egs b{display:block;font-weight:400;font-size:30px;margin-top:12px;color:#f0b871}#egs span{display:block;font-size:17px}#egs i{position:absolute;right:6px;top:4px;font-style:normal;font-size:14px}#egs em{position:absolute;left:0;bottom:0;width:100%;background:#000a}#ats{display:none;");
r("ay,ayGame,ayC,","flock,whirl,ay,ayGame,ayC,");
// пока летишь, приёмы героя не показываем; смерч гуще
r("$('sk').style.display=on?'flex':'none';","$('sk').style.display=on&&!eg.on?'flex':'none';");
r("c:[.4,.33,.24],a:A*.26*(1-h*.6)","c:i%3?[.3,.23,.15]:[.42,.35,.26],a:A*.42*(1-h*.62)");
// музыка качается, только когда начинает звучать, а не сразу при открытии
r("for(const k in TRK){TRK[k].loop=true;","for(const k in TRK){TRK[k].preload='none';TRK[k].loop=true;");
// записи пользователя лежат в data/golosa.js: звучат у всех, свои записи браузера главнее
r("if(!TEST)VDB(o=>{const q=o.openCursor();q.onsuccess=()=>{const c=q.result;if(c){if(c.value.length)","const VX={};if(!TEST)VDB(o=>{const q=o.openCursor();q.onsuccess=()=>{const c=q.result;if(c){VX[c.key]=1;if(c.value.length)");
r("c.continue()}}}).catch(()=>{})}","c.continue()}}}).catch(()=>{}).then(()=>GX_.load).then(()=>{const s=document.createElement('script');s.src='data/golosa.js';s.onload=()=>{for(const k in window.VOK)if(!VX[k]&&!VO[k])VO[k]=window.VOK[k].map(x=>({b:unb(x)}));delete window.VOK};document.head.append(s)})}");
// мышь не захватилась (Chrome держит паузу после Esc): игра идёт дальше, захват по щелчку
r("const p=cv.requestPointerLock();if(p&&p.catch)p.catch(()=>{})};$('go')","const p=cv.requestPointerLock();if(p&&p.catch)p.catch(noLock)},noLock=()=>{if(!stage||document.pointerLockElement||big&&big.mapO)return;showMenu(0);if(ac)mst.gain.value=.8;hint('Щёлкни мышью, чтобы управлять взглядом',6)};document.onpointerlockerror=noLock;$('go')");
r("onmousedown=e=>{if(!play||big&&big.mapO)return;","onmousedown=e=>{if(!play||big&&big.mapO)return;if(!TEST&&!document.pointerLockElement&&!(big&&big.tacO)&&!e.target.closest('button,input,select')){const p=cv.requestPointerLock();if(p&&p.catch)p.catch(()=>{});return}");
r("flock,whirl,ay,","get play(){return play},flock,whirl,ay,");
r("float s=shd(P+n*.03);","float s=shd(P+n*(m>25?.045:.03));");r("aim(ap(H,[hb?-.013:.013,0,.1]),el)","aim(ap(H,[hb?-.013:.013,0,HR.on?.062:.1]),el)");
// ---- главный герой: баатыр, вид от третьего и первого лица (клавиша O)
r("if(ay.on&&ay.cam){e=ay.cam.e.map(","if(HR.tpc())e=HR.cam(f);if(ay.on&&ay.cam){e=ay.cam.e.map(");
r("fo=1/Math.tan((eg.on?80+cl(Math.hypot(eg.vx,eg.vy,eg.vz)/50)*14:","fo=1/Math.tan((HR.tpc()&&!at.on?HR.fov(72):eg.on?80+cl(Math.hypot(eg.vx,eg.vy,eg.vz)/50)*14:");
r("eagleDraw(put,vis);for(let i=0;i<3;i++)","eagleDraw(put,vis);HR.vis(vis);for(let i=0;i<3;i++)");
r("if(!sh&&q.b)continue;{const u=q.u,","if(!sh&&(q.b||q.so))continue;if(q.hr){HR.draw(dr,p,q,sh);continue}{const u=q.u,");
r("if(!over&&stage&&!pl.nv&&!eg.on&&!ay.on){","if(!over&&stage&&!pl.nv&&!eg.on&&!ay.on&&!HR.tpc()){");
r("dr(MD.on?MD.m.hands:VMO,C1T[0],[.4,.1,.06]);","if(HR.on){dr(MD.m.bt_fpR,C1T[0],C2T[0]);dr(MD.m.bt_fpL,C1T[0],C2T[0])}else dr(MD.on?MD.m.hands:VMO,C1T[0],[.4,.1,.06]);");
r("dr(VM,C1T[0],[.4,.1,.06]);if(HR.on)","if(HR.on){const a=bm(9),b=bm(10);put(9,S(0));put(10,S(0));dr(VM,C1T[0],[.4,.1,.06]);put(9,a);put(10,b)}else dr(VM,C1T[0],[.4,.1,.06]);if(HR.on)");
r("-Math.cos(y)*c],e=eyeP(),v=22+40","-Math.cos(y)*c],e=HR.aim(f),v=22+40");
r("pl.sw=null;const f=look(),e=eyeP();ars.push(","pl.sw=null;const f=look(),e=HR.aim(f);ars.push(");
r("for(const[u,d]of T_){const rel=Math.abs(wrap(Math.atan2(u.x-pl.x,-(u.z-pl.z))-pl.yaw));","for(const[u,d]of T_){const rel=Math.abs(wrap(Math.atan2(u.x-pl.x,-(u.z-pl.z))-HR.ya()));");
r("if(!sp)pl.lastDir=k||pl.lastDir;","HR.lock();if(!sp)pl.lastDir=k||pl.lastDir;");
r("&&f>0&&pl.st>2","&&(f>0||HR.tpc()&&!pl.mt&&(f||s))&&pl.st>2");
r("function hurtPl(d){","function hurtPl(d){HR.hit=Math.min(1.2,HR.hit+.35+d*.02);");
r("for(const u of us)stepU(u,dt);","HR.step(dt);for(const u of us)stepU(u,dt);");
r("key[e.code]=1;if(ay.on&&stage==10)","key[e.code]=1;if(e.code=='KeyV'){HR.tog();return}if(ay.on&&stage==10)");
r("<tr><td>M<td>большая карта</tr>","<tr><td>V<td>вид от третьего или первого лица</tr><tr><td>M<td>большая карта</tr>");
r("LW={models:5,","LW={models:5,baatyr:3,");r("js('models','high');js('sky','high');","js('models','high');js('baatyr','high').catch(()=>{});js('sky','high');");r("ldGo('models')}","ldGo('models');ldGo('baatyr')}");
// кнопка вида в меню и подсказка на экране
r('<button id="kn" class="g"></button>','<button id="kn" class="g"></button><br><button id="kw" class="g" style="margin-left:0"></button>');
r('<div id="ats"></div>','<div id="vw"><b>V</b> Вид: <span></span></div><div id="ats"></div>');
r("#ats{display:none;","#vw{position:fixed;left:34px;bottom:72px;font-size:17px;text-shadow:0 1px 4px #000;pointer-events:none;opacity:.85}#vw b{font-weight:400;color:#f0b871}#ats{display:none;");
r("$('kl').onclick=kbLv;kbLb();","$('kl').onclick=kbLv;kbLb();$('kw').onclick=HR.tog;HR.lb();");
r("-(kb.on?kb.ln*.55:0);","-(kb.on?kb.ln*(HR.tpc()?.12:.55):0);");
// приёмы сабли
r("HR.lock();if(!sp)pl.lastDir","{const q=HR.pick(o);if(q)Object.assign(pl.sw,q)}HR.lock();if(!sp)pl.lastDir");
r("const reach=(w.whirl?3.2:","const reach=(w.rc||w.whirl?w.rc||3.2:");r("tol=w.whirl?9:","tol=w.tl||w.whirl?w.tl||9:");r("mxn=w.whirl?12:","mxn=w.mx||w.whirl?w.mx||12:");
r("brk=w.fin||w.whirl||","brk=w.br||w.fin||w.whirl||");r("hit(u,(sp?(k?26:36):k?25:37)*","hit(u,(w.dm||(sp?(k?26:36):k?25:37))*");r("pl.z,w.fin||w.whirl||sp&&k?{","pl.z,w.big||w.fin||w.whirl||sp&&k?{");
r("[a,b]=SW[pl.sw.k]","[a,b]={lunge:[[.38,-.24,-.3,-1.42,.05,0],[.1,-.17,-.98,-1.5,0,0]],rise:[[.5,-.5,-.5,-1.9,.3,-.9],[-.12,.18,-.72,-.1,-.2,-.4]],low:[[.5,-.3,-.5,-1.2,.3,-1.3],[-.36,-.46,-.66,-1.6,0,1.45]]}[pl.sw.mv]||SW[pl.sw.k]");
r("gl.disable(gl.BLEND)}\n ps=ps0;","gl.disable(gl.BLEND)}\n HR.fx(VP,e);ps=ps0;");
r("<td>удар; три подряд дают комбо</tr>","<td>удар; четыре подряд — связка с рубкой в прыжке</tr><tr><td>Shift + левая<td>выпад остриём с разбега</tr><tr><td>S + левая<td>подрез по ногам с отходом</tr><tr><td>Дважды A, S или D<td>уклониться; сразу после этого левая кнопка — вертушка</tr><tr><td>Пробел + левая<td>рубка в прыжке</tr><tr><td>Правая + левая<td>удар щитом, сбивает защиту</tr>");
// шкалы сил больше нет, силы в бою не кончаются
r("pl.st=cl(pl.st+dt*(run?-11:key.RMB?9:pl.sw?6:21),0,100);","pl.st=100;");
r("</style>","#hud div:last-child,#ate{display:none!important}</style>");
// пробел — прыжок везде, Shift верхом — камча, V — вид
r("pl.y=mix(pl.y,gy(pl.x,pl.z),Math.min(1,dt*14));","pl.y=mix(pl.y-(pl.jy||0),gy(pl.x,pl.z),Math.min(1,dt*14));HR.jst(dt);pl.jy=pl.mt?0:pl.jp;pl.y+=pl.jy;");
r("hs.ph+=HF(hs.sp)*dt;if(Math.abs(hs.sp)>2){","hs.ph+=HF(hs.sp)*dt*(hs.jon?.1:1);if(Math.abs(hs.sp)>2&&!hs.jon){");
s=s.replace(/if\(e\.code=='Space'\)dodge\(\);/g,"if(e.code=='Space')HR.jump();");
r("key[e.code]=1;if(e.code=='KeyV')","key[e.code]=1;if(/^Key[ASD]$/.test(e.code)){const n=performance.now();if(HR.dk==e.code&&n-HR.dt_<260&&!pl.mt&&!at.on&&!kb.on&&!eg.on&&!(ay.on&&ay.md!='walk')){HR.dk='';dodge()}else{HR.dk=e.code;HR.dt_=n}}if(e.code=='KeyV')");
r("/^Key[TBHNJZXCVGUIKL]$/","/^Key[TBHNJZXCOGUIKL]$/");r("'ZXCV'.indexOf(k)","'ZXCO'.indexOf(k)",1);
r("at.on?72+14*cl((pl.hs.sp-7)/10):","at.on?72+14*cl((pl.hs.sp-7)/10)+7*(HR.nf||0):");
r("if(at.on)atHand(a,d);","if(at.on||kb.on&&HR.nit)atHand(a,d);");r("if(at.on)atVM(dr,iw);","if(at.on||kb.on&&at.wt<.7&&HR.mH)atVM(dr,iw);");
r("<tr><td>Пробел<td>рывок коня</tr>","<tr><td>Держать Shift<td>камча, рывок коня</tr><tr><td>Пробел<td>прыжок на коне</tr>");
r("<tr><td>Пробел<td>уклониться</tr>","<tr><td>Пробел<td>прыжок: пешим и на коне, во всех играх</tr><tr><td>Shift верхом<td>камча: конь идёт на рывке, пока держишь</tr>");
r("<tr><td>Shift<td>полный мах, конь быстро устаёт</tr><tr><td>Левая кнопка или пробел<td>камча: короткий рывок</tr>","<tr><td>Держать Shift<td>камча, рывок; конь устаёт, отпусти — отдышится</tr><tr><td>Пробел<td>прыжок</tr>");
// ---- сорок чилтенов
r("function eagleDraw(put,vis){",rd_('boy.js')+rd_('kagyl.js')+rd_('kontr.js')+rd_('avto.js')+rd_('ort.js')+rd_('duhi.js')+rd_('chilten.js')+"\nfunction eagleDraw(put,vis){");
r("function eagleStep(dt){","function eagleStep(dt){chStep(dt);");
r("egReset();over=0;","egReset();chReset();over=0;");
r("concat(whirlFx()),","concat(whirlFx(),chFx()),");
r("if(q.hr){HR.draw(dr,p,q,sh);continue}","if(q.hr==2){HR.dcopy(dr,p,q,sh);continue}if(q.hr){HR.draw(dr,p,q,sh);continue}");
r("uniform float flash,vmf,hum;uniform highp sampler2DArray md;","uniform float flash,vmf,hum;uniform vec4 gho;uniform highp sampler2DArray md;");
r("void main(){int m=int(Mt+.5);vec3 a=Cc,n=normalize(N),v=normalize(eye-P);",`void main(){int m=int(Mt+.5);vec3 a=Cc,n=normalize(N),v=normalize(eye-P);
if(gho.x>1.){if(m==22)discard;float yy=P.y-gho.w,nv=abs(dot(n,v)),w1=fb(vec2(P.x+P.z,P.y*1.1-t*.55)*2.7+gho.z),w2=fb(vec2(P.x-P.z,P.y*2.-t*1.1)*5.+gho.z*2.),ct=gho.y*1.35-.05;if(gho.y>.001&&w1*.75+yy*.14<ct)discard;if(w1+yy*1.7<.5)discard;
float L=dot(a,vec3(.33)),rm=pow(1.-nv,3.);vec3 c=vec3(.0035,.0038,.005)+vec3(.03,.034,.045)*rm*(.5+w2)+vec3(.02,.022,.03)*pow(max(dot(n,normalize(v+sD)),0.),24.);if(m==23||m==29)c=vec3(7.5,.16,.05)*(.8+.2*sin(t*2.3+gho.z*9.));o=vec4(mix(c,fog(c,P),.35),1.);return;}`);
r("$('sk').childNodes.forEach((d,i)=>{if(i==3){","$('sk').childNodes.forEach((d,i)=>{if(i==4){chHud(d);return}if(i==3){");
r("<div><b>Ё</b><span>Беркут</span><i></i></div>","<div><b>Ё</b><span>Беркут</span><i></i></div><div><b>Y</b><span>Чилтен</span><i></i></div>");
r("if(e.code=='Backquote'||e.code=='KeyY'){launchEagle();return}","if(e.code=='KeyY'){chCall();return}if(e.code=='Backquote'){launchEagle();return}");
r("if(e.code=='Backquote'||e.code=='KeyY')launchEagle();","");
r("if(eg.on)d*=.3;","if(eg.on)d*=.3;if(CH.on)d*=.3;");
r("<tr><td>Пробел<td>прыжок: пешим и на коне, во всех играх</tr>","<tr><td>Пробел<td>прыжок: пешим и на коне, во всех играх</tr><tr><td>Y (Н)<td>Кырк чилтен: сорок чёрных духов с твоим обликом бьются рядом 40 секунд, урона не получают</tr>");
// ---- беркут-спутник
r("function eagleDraw(put,vis){",rd_('berkut.js')+"\nfunction eagleDraw(put,vis){");
r("function eagleStep(dt){","function eagleStep(dt){bkStep(dt);");
r("HR.vis(vis);","HR.vis(vis);chVis(vis,e,f);bkDraw(put,vis);");
r("put(0,m);put(1,mul(m,M(RZ(-f),RY(-s))));put(2,mul(m,M(RZ(f),RY(s))));vis.push({u:{},d:4,B:B.slice(),m:EG,","if(HR.on&&!(eg.tw>0))bkEagle(m);else{put(0,m);put(1,mul(m,M(RZ(-f),RY(-s))));put(2,mul(m,M(RZ(f),RY(s))))}vis.push({u:{},d:4,B:B.slice(),m:HR.on&&!(eg.tw>0)?BKM:EG,");
// ---- U — режим беркута (Ё тоже работает), стая — Q в полёте; «разделить отряд» переехало на запятую
r("if(e.code=='KeyY'){chCall();return}","if(e.code=='KeyY'){chCall();return}if(e.code=='KeyU'){launchEagle();return}");
r("/^Key[TBHNJZXCOGUIKL]$/","/^Key[TBHNJZXCOGIKL]$/");
r("if(/^Key[TBHNJZXCOGIKL]$/.test(e.code))big.cmd(e.code[3])","if(e.code=='Comma')big.cmd('U');if(/^Key[TBHNJZXCOGIKL]$/.test(e.code))big.cmd(e.code[3])");
r("else big.mapKey(e.code,e);return}","else big.mapKey(e.code=='Comma'?'KeyU':e.code,e);return}");
r("<div><b>Ё</b><span>Беркут</span>","<div><b>U</b><span>Беркут</span>");
r("<tr><td>U, I<td>разделить","<tr><td>, (Б) и I<td>разделить");
r("if(u.rg)return;u.hp-=d;","if(u.rg)return;if(byP&&u.team)chPow(Math.min(d,u.hp),d>=u.hp);u.hp-=d;");
r("<tr><td>Y (Н)<td>","<tr><td colspan=\"2\">Твои удары и убийства ускоряют перезарядку всех сил</tr><tr><td>Y (Н)<td>");
r('<div id="egs">','<div id="chd" style="position:fixed;inset:0;pointer-events:none;opacity:0;display:none;background:radial-gradient(ellipse at 50% 55%,#05060a33 20%,#020308cc 100%)"></div><div id="egs">');
// ---- кто за кадром: считаем по настоящему направлению взгляда, с наклоном вниз и вверх
r("function render(){size();","const offV=(x,z,d,e,f,y)=>{const dy=(y??gy(x,z)+1.2)-e[1],al=(x-e[0])*f[0]+dy*f[1]+(z-e[2])*f[2],D=Math.hypot(d,dy);return al<-4||D>9&&al<D*.3};\nfunction render(){size();");
r("al=dx*f[0]+dz*f[2],bk=al<-4||(d>12&&al<d*.45);","bk=offV(u.x,u.z,d,e,f,u.rg?u.rg.P[0][1]:undefined);");
r("al=dx*f[0]+dz*f[2];return{d,b:al<-3||d>12&&al<d*.45}","b=offV(x,z,d,e,f);return{d,b}");
// ---- эффект скорости: мир смазывается по ходу коня (ближнее сильнее, горы почти нет), всадник и скачущие рядом остаются чёткими
r("const DV=BV.replace(",`const MF=\`in vec2 v;out vec4 o;uniform sampler2D s;uniform highp sampler2D b,g;uniform vec4 pj;uniform vec2 nf;uniform float hv;uniform vec3 mv,hc,hh,hu;uniform vec4 ot[6];uniform float k;
float lz(vec2 u){float d=texture(b,u).r*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-d*(nf.y-nf.x));}
float kp(vec2 u,float z){vec3 q=vec3((u*2.-1.)*pj.xy*z,z)-hc;float a=dot(q,hh),c=dot(q,hu);vec3 r=q-hh*a-hu*c;if(hv>.5&&texture(g,u).r<.9999)return 0.;return smoothstep(.82,1.2,length(vec3(a/1.75,c/1.55,length(r)/.95)))*smoothstep(.7,1.3,z);}
void main(){vec2 u=v*.5+.5;float z=lz(u);vec4 c0=texture(s,u);float m=kp(u,z);vec3 p=vec3((u*2.-1.)*pj.xy*z,z);for(int i=0;i<6;i++)if(ot[i].w>0.)m*=mix(1.,smoothstep(.9,1.7,length(p-ot[i].xyz)),.85);
vec3 p2=p-mv;p2.z=max(p2.z,.25);vec2 d=(p2.xy/(p2.z*pj.xy)*.5+.5)-u;
vec2 c=mv.z>.05?mv.xy/(mv.z*pj.xy)*.5+.5:vec2(.5);c=clamp(c,vec2(.1),vec2(.9));vec2 w=u-c;float e=smoothstep(.16,.75,length(w*vec2(1.25,1.)));d+=w*e*.13*k;float l=length(d);d*=min(1.,.2/max(l,1e-4));d*=m;
vec3 a=min(c0.rgb,vec3(24.));float n=1.,j=h1(gl_FragCoord.xy+fract(t)*57.);if(m>.01)for(int i=0;i<18;i++){vec2 q=clamp(u+d*((float(i)+j)/18.-.5),vec2(.001),vec2(.999));float g=.03+.97*kp(q,lz(q));a+=min(texture(s,q).rgb,vec3(24.))*g;n+=g;}a/=n;
float an=atan(w.y,w.x)*38.,id=floor(an),h=h1(vec2(id,7.)),f=fract(h*9.+t*(1.6+h*2.)-length(w)*1.1),ln=step(.72,h)*smoothstep(.5,.12,abs(fract(an)-.5))*smoothstep(.0,.25,f)*smoothstep(.6,.25,f);a+=(a*.55+.035)*ln*e*k*m;
o=vec4(mix(c0.rgb,a,smoothstep(0.,.12,k)),c0.a);}\`;
const DV=BV.replace(`);
r("pC=prog(QV,CF),","pC=prog(QV,CF),pM=prog(QV,MF),");
r("let dT,aoT,","let dT,aoT,moT,hvT,");r("for(const o of[full,q1,q2,q3])","for(const o of[full,q1,q2,q3,moT,hvT])");r("full=tgt(w,h);","full=tgt(w,h);moT=tgt(w,h);hvT=tgt(w,h);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,null,0);gl.deleteTexture(hvT.x);hvT.x=tex(w,h,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,gl.NEAREST);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,hvT.x,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);");
r(" ps_(pC,null,[full,q1,q3,aoT],",` const sf=HR.sf||0;if(sf>.01&&pl.hs){const o=pl.hs,V=(x,y,z)=>[x*iV[0]+y*iV[1]+z*iV[2],x*iV[4]+y*iV[5]+z*iV[6],x*f[0]+y*f[1]+z*f[2]],sn=Math.sin(o.h),cs=Math.cos(o.h),q=sf*(at.on||kb.on?.05:.075)*Math.max(o.sp,9),O=new Float32Array(24);let n=0;for(const u of us)if(n<6&&u.horse&&u.st!='dead'&&Math.hypot(u.x-o.x,u.z-o.z)<22&&u.sp>o.sp*.6&&Math.cos(u.h-o.h)>.6){O.set([...V(u.x-e[0],gy(u.x,u.z)+1.3-e[1],u.z-e[2]),1],n++*4)}
  const hv=!HR.tpc();if(hv){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,ms.f);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,hvT.f);gl.blitFramebuffer(0,0,W,H,0,0,W,H,gl.DEPTH_BUFFER_BIT,gl.NEAREST)}ps_(pM,moT,[full,dT,hvT],p=>{gl.uniform1f(p.u('hv'),hv?1:0);gl.uniform4f(p.u('pj'),asp/fo,1/fo,0,0);gl.uniform2f(p.u('nf'),big?.12:.05,big?9500:2600);gl.uniform3fv(p.u('mv'),V(sn*q,0,cs*q));gl.uniform3fv(p.u('hc'),V(o.x+sn*.15-e[0],gy(o.x,o.z)+1.4+(o.jp||0)-e[1],o.z+cs*.15-e[2]));gl.uniform3fv(p.u('hh'),V(sn,0,cs));gl.uniform3fv(p.u('hu'),V(0,1,0));gl.uniform4fv(p.u('ot[0]'),O);gl.uniform1f(p.u('k'),sf);gl.uniform1f(p.u('t'),time%1e3)})}
 ps_(pC,null,[sf>.01&&pl.hs?moT:full,q1,q3,aoT],`);
r("HR.tpc()&&!at.on?HR.fov(72):","HR.tpc()&&!at.on?HR.fov(72)+(HR.sf||0)*13:");
// ---- каждый боец сам ищет врага: духи тоже цель, ждущие не стоят, а наскакивают и отходят
r("const foes=u.team?[...(over?[]:[pl]),...us]:us;for(const f of foes){if(f==u||","const foes=u.team?[...(over?[]:[pl]),...chFoe(),...us]:us;for(const f of foes){if(f==u||");
r("function strike(u){const t=u.tg;if(!t)return;","function strike(u){const t=u.tg;if(!t)return;if(t.gst){whoosh(vol(u.x,u.z));if(Math.hypot(t.x-u.x,t.z-u.z)<3)for(let i=0;i<5;i++)chSm(t.x+R(-.3,.3),gy(t.x,t.z)+R(.9,1.8),t.z+R(-.3,.3),{vx:Math.sin(u.h)*R(.5,2),vz:Math.cos(u.h)*R(.5,2),s:R(.2,.35),l:R(.5,1)});return}");
r("tok<(stage==1?1:2)","tok<(stage==1?1:big?3:2)");
r("(ch?2.1:1.75):t==pl?3.5:2.1;","(ch?2.1:1.75):t==pl?3.1+1.1*Math.sin(time*.9+u.x0_):2.1;");
r("u.gt-=dt;u.g+=","u.x0_=u.x0_??R(6.28);u.gt-=dt;u.g+=");
// отбитый айыл: оставшиеся монголы тоже не стоят, а падают в последнем бою
r("const fin=kb.on||at.on||ay.on?0:big?","if(won&&!big&&stage==4)for(const u of us)if(u.team&&u.st!='dead'){u.st=u.st=='watch'?'go':u.st;u.fin=(u.fin??R(.2,4))-dt;if(u.fin<0)kill(u)}const fin=kb.on||at.on||ay.on?0:big?");
// ---- когти: держит та птица, что схватила; живой вырывается на каждом шаге
r("w=(k+1)/n,x=Math.cos(eg.yaw)*.17,z=Math.sin(eg.yaw)*.17;","w=(k+1)/n,hb=u.hb||eg,x=Math.cos(hb.yaw)*.17,z=Math.sin(hb.yaw)*.17;");
r("v[0]+=(eg.vx-v[0])*q;v[1]+=(eg.vy-v[1])*q*.5;v[2]+=(eg.vz-v[2])*q}","const hb=u.hb||eg;v[0]+=(hb.vx-v[0])*q*.5;v[1]+=(hb.vy-v[1])*q*.25;v[2]+=(hb.vz-v[2])*q*.5}");
r("const o=g.P.map(p=>[...p]);","if(u.liv)strug(u,h);const o=g.P.map(p=>[...p]);");
r("const fin=kb.on||at.on||ay.on?0:","const fin=kb.on||at.on||ay.on||!big&&us.some(u=>u.liv)?0:");
// ---- звуки ударов
r("dust(u.x,u.z,2,.7);thud(v*.9);","dust(u.x,u.z,2,.7);thud(v*.5);boHit(u,d);");
r("clang=(v=1)=>{","clang=(v=1)=>{if(BO.b.met){if(v>.03&&ac&&play){const t=ac.currentTime;if(t>(BO.l.met||0)){BO.l.met=t+.045;const s=ac.createBufferSource(),g=ac.createGain(),A=BO.b.met;s.buffer=A[Math.random()*A.length|0];s.playbackRate.value=R(.88,1.15);g.gain.value=Math.min(.8,.5*v);s.connect(g).connect(mst);s.start()}}return}");
r("HR.hit=Math.min(1.2,HR.hit+.35+d*.02);","HR.hit=Math.min(1.2,HR.hit+.35+d*.02);if(d>3){bo('cut',pl.x,pl.z,.75)}");
// ---- первая стычка на копьях
r("hang:[.1,.12,.3,1.1,0]};","hang:[.1,.12,.3,1.1,0],up:[.35,.14,1.5,.4,0],lv:[.15,.12,1.42,1.55,0],tw:[-.45,.2,1.95,1.45,0],ts:[1.15,-.06,.22,1.35,0]};");
r("if(big&&u.reg&&big.hold(u,dt))return;","if((u.car||u.rsh)&&kgRun(u,dt))return;if(big&&u.reg&&big.hold(u,dt))return;");
r("if(u.st=='go'){const can=","if(u.st=='go'&&kgFoot(u,t,D))return;if(u.st=='go'){const can=");
r("sp=D>7?4.6:ch?2.7:2.3}","sp=kgCh(u,t,D)?7:D>7?4.6:ch?2.7:2.3}");
r("o.tr=time+1.6;hit(o,13,u.x,u.z,{big:1,pw:4.5});u.sp*=.8","o.tr=time+1.6;if(u.v==3&&!(u.imt>time)&&impale(u,o)){u.imt=time+7;return}hit(o,13,u.x,u.z,{big:1,pw:4.5});u.sp*=.8");
r(" const id=(u.s*977+u.k1*313)%1,i2="," if(u.st!='dead'&&u.st!='watch')k=kgArm(u,k);const id=(u.s*977+u.k1*313)%1,i2=");
// ---- контратака
r("function swing(o){","function swing(o){if(!o&&ctSwing())return;");
r("function land(){const w=pl.sw,","function land(){if(pl.sw.rp)ctLand(pl.sw);const w=pl.sw,");
r("function hurtPl(d){","function hurtPl(d){if(CT.iv>time)return;");
r("if(pl.bt<.26){clang(1.3);sparks(bx,y,bz,34);u.st='stag';u.t=0;u.sd=u.v==2?1.25:1.7;slow=.22;slowT=.32;shake=.5;pl.st=Math.min(100,pl.st+20);pl.cd=pl.cd.map(v=>v-2);pl.kick=1;hint('Отбив! Бей')}","if(pl.bt<.3){ctParry(u);if(CT.n<5)hint('Отбив! Левая кнопка — ответный удар')}");
r("pl.dodge=.3;hiss(","pl.dodge=.3;ctDodge();hiss(");
r(",VP=mul(Pm,Vm),iV=inv(e,f,uV);kVP=VP;",",VP=mul(Pm,Vm),iV=inv(e,f,uV);kVP=VP;ctDraw();");
// ---- беркут в небе, баатыр сам по себе
r("if(!eg.on){stepB(rd);return}const k={...key};eg.keys=k;for(const i in key)key[i]=0;stepB(rd);for(const i in k)key[i]=k[i]}","if(!eg.on){if(AV.on)avEnd();stepB(rd);return}const k={...key},sh=shake,hu=hurt;eg.keys=k;for(const i in key)key[i]=0;avStep(rd);stepB(rd);for(const i in key)key[i]=k[i]||0;slowT=stop_=0;shake=Math.min(shake,sh);hurt=Math.min(hurt,Math.max(hu,.35))}");
r("if(eg.on)d*=.3;","if(eg.on)d*=.18;");
// ---- поджог айыла и сильнее враги в этапах
r("foot(1,16,-8,2,4)}","foot(1,26,-8,2,4);ride(1,5,-26,6)}");
r("ride(1,14,-40,3)}","ride(1,20,-40,3);foot(1,10,-46,1,3)}");
r("foot(1,26,-18,3,4);ride(1,5,-32,7)}","foot(1,34,-18,3,4);ride(1,9,-32,7)}");
r("foot(1,16,-40,2,2);for(let i=0;i<5;i++)","foot(1,22,-40,2,2);for(let i=0;i<9;i++)");
r("hp:t?55:85})}},ride=","hp:t?(n<6&&i%5==2?105:64):85,s:t&&n<6&&i%5==2?1.09:R(.94,1.05)})}},ride=");
r("hp:t?38:75,cd:0","hp:t?(n<6?50:38):75,cd:0");
r("for(let i=0;i<6;i++)unit([0,1,3][i%3],1,R(-9,9),-80+R(-2,2),{hp:55})","for(let i=0;i<9;i++)unit([0,1,3][i%3],1,R(-9,9),-80+R(-2,2),{hp:i%4?64:100})");
r(" pl.hs={x:pl.x+(n==5?3:0)"," brReset(n);pl.hs={x:pl.x+(n==5?3:0)");
r("lifeStep(dt);kbStep(dt);","lifeStep(dt);brStep(dt);kbStep(dt);");
r("if((u.car||u.rsh)&&kgRun(u,dt))return;","if((u.car||u.rsh)&&kgRun(u,dt))return;if(u.brn&&brRun(u,dt))return;");
r("if(ay.on&&AYM)ayDraw(dr)}","if(ay.on&&AYM)ayDraw(dr);ortDraw(dr)}");
r("kbMap(g,z);","kbMap(g,z);ortMap(g,z);");
r("g.fillStyle=o[1]<0?'#7d8597':'#e6d9ba'","g.fillStyle=brCol(o)||(o[1]<0?'#7d8597':'#e6d9ba')");
r("const on=stage>0;$('hud')","ortHud();const on=stage>0;$('hud')");
r("else hint('Жеңиш! Победа',2.5)","else hint('Жеңиш! Победа. Спасено юрт: '+(BR.Y.length-brLost())+' из '+BR.Y.length,3.2)");
r("'Ты впереди. W — веди коня, F — спешиться'","'Не дай врагу сжечь наш айыл. W — веди коня, F — спешиться'");
r("'Очисти село и встань у знамени. Мирных не трогаем'","'Очисти село и встань у знамени. Мирных не трогаем, юрт не жжём'");
// ---- командность бойцов
r("let d=Math.hypot(f.x-u.x,f.z-u.z);if(f==u.tg)d-=1.5;","let d=Math.hypot(f.x-u.x,f.z-u.z);if(f==u.tg)d-=1.5;if(f!=pl)d+=mate(u,f);");
r("sp=kgCh(u,t,D)?7:D>7?4.6:ch?2.7:2.3}","sp=(kgCh(u,t,D)?7:D>7?4.6:ch?2.7:2.3)*pace(u,t,dx/D,dz/D,D);if(u.side_&&D<4.5){mx+=dz/D*u.side_*.8;mz-=dx/D*u.side_*.8}}");
r("<tr><td>Левая кнопка<td>удар; четыре подряд — связка с рубкой в прыжке</tr>","<tr><td>Левая кнопка<td>удар; четыре подряд — связка с рубкой в прыжке</tr><tr><td>Блик на клинке врага<td>он бьёт: нажми левую в миг золотой вспышки — контратака насмерть. Красный блик не отбить, уклонись</tr>");
r("if(HASH=='#t')window.G_={","if(HASH=='#t')window.G_={HR,AV,BR,bot:i=>bot(i),PO,bm:i=>bm(i),poseU:u=>poseU(u),B,BK:BKT,CH,chCall:()=>chCall(),us_:()=>us,swg:()=>swing(),BO,boMk,boInit:()=>boInit(),flock:()=>flock(),grab:u=>grab(u),drp:()=>drop(),au:(c,m,n)=>{ac=c;mst=m;audio.n=n},DUF:{duMoan,duWhis,duGrowl,duWail,duCall,duBye,duBed},");
fs.writeFileSync(__dirname+'/../'+(process.argv[2]||'index.html'),s);console.log('собрано',s.length);
