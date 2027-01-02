// ================= командность: полки идут одной линией, пехота бьёт вместе, конница заходит с боков, свободные идут на помощь
let tmT=0;const tmS=[[],[]];
const tmFree=r=>r.n>=1&&!r.flee&&!r.def&&!r.stay&&!r.res&&!(fol&&fol.has(r))&&!plans.some(p=>p.L.includes(r))&&(r.tm||!r.mv&&!r.tg);
function tmGo(L,x,z,h,v){send(L,x,z,h,0);for(const r of L){r.tm=1;r.vm=v;r.run=1}}
function tmHit(r,t,v){if(r.tg==t)return;strike([r],t);r.td=r.ne==t?r.nd:Math.hypot(t.x-r.x,t.z-r.z);r.tm=1;r.vm=v||0;r.sy=1}
function tmOne(L,F){const A=L.filter(r=>r.type%2),B=L.filter(r=>r.type==2),C=L.filter(r=>!r.type),I=A.length?A:B.length?B:C,c=cen(I);let b=null,d=1e9;for(const f of F){const q=Math.hypot(f.x-c[0],f.z-c[1]);if(q<d){d=q;b=f}}const E=F.filter(f=>Math.hypot(f.x-b.x,f.z-b.z)<650),e=cen(E),a=Math.atan2(e[0]-c[0],e[1]-c[1]),fx=Math.sin(a),fz=Math.cos(a),X=Math.cos(a),Z=-Math.sin(a),sd=r=>(r.x-c[0])*X+(r.z-c[1])*Z,fw=r=>(r.x-c[0])*fx+(r.z-c[1])*fz;
 const g=Math.min(...I.map(r=>r.nd)),war=I.some(r=>r.fight),vm=Math.min(...L.map(r=>SP[r.type]));
 // далеко: всё войско идёт общим строем и общим шагом
 if(g>175&&!war){const k=Math.max(0,d-ext(b)[1]-120),p=[c[0]+(b.x-c[0])/d*k,c[1]+(b.z-c[1])/d*k],M=L.filter(r=>!r.fight);if(!M.length)return;const o=M[0].tp;if(!o||M.some(r=>r.tp!=o||!r.mv)||Math.hypot(o[0]-p[0],o[1]-p[1])>110){tmGo(M,p[0],p[1],Math.atan2(b.x-c[0],b.z-c[1]),vm);for(const r of M)r.tp=p}return}
 for(const r of L)r.tp=null;
 // пехота: каждому полку свой участок, бегут вровень и бьют разом
 const P=A.filter(r=>!r.fight&&!r.tg).sort((p,q)=>sd(p)-sd(q)),Q=E.filter(f=>!f.flee).sort((p,q)=>sd(p)-sd(q));if(!Q.length)Q.push(b);const vf=A.length?Math.min(...A.map(r=>SP[r.type])):0;
 if(!war)P.forEach((r,i)=>tmHit(r,Q[Math.min(Q.length-1,(i+.5)*Q.length/P.length|0)],vf));
 else for(const r of P){let t=null,m=1e9;for(const f of Q){const al=I.find(q=>q!=r&&q.fight&&q.op==f),s=Math.hypot(f.x-r.x,f.z-r.z)*(al?.45+.4*al.mor/90*al.n/al.N:1)*(1+(f.aim||0)*.25);if(s<m){m=s;t=f}}if(t){t.aim=(t.aim||0)+1;tmHit(r,t)}}for(const f of Q)f.aim=0;
 const G=A.filter(r=>r.tm&&r.tg&&!r.fight),mt=G.reduce((s,r)=>s+(r.td||0),0)/(G.length||1);for(const r of G)r.sy=war?1:cl(1+((r.td||0)-mt)*.012,.72,1.15);
 // лучники бьют из-за спин пехоты
 for(const r of B)if(!r.fight&&!r.tg){let t=b,m=1e9;for(const f of E){const q=Math.hypot(f.x-r.x,f.z-r.z);if(q<m){m=q;t=f}}tmHit(r,t,A.length?vf:0)}
 // конница ждёт сбоку, пока пехота свяжет врага, потом бьёт во фланг и по лучникам
 if(!C.length)return;const go=!A.length||war&&(I.tw=1,A.some(r=>r.fight&&time-(r.fs||time)>2.5))||C.some(r=>r.nd<45);
 if(go){for(const r of C)if(!r.fight&&(!r.tg||!r.tm)){let t=null,m=1e9;for(const f of Q){const s=Math.hypot(f.x-r.x,f.z-r.z)*(f.type==2?.55:f.fight?.7:f.type==3?1.5:1)*(1+(f.aim||0)*.4);if(s<m){m=s;t=f}}if(t){t.aim=(t.aim||0)+1;tmHit(r,t)}}for(const f of Q)f.aim=0}
 else{const w=Math.max(...E.map(f=>Math.abs((f.x-e[0])*X+(f.z-e[1])*Z)+ext(f)[0]))+75,M=C.filter(r=>!r.fight&&!r.tg),q=M.slice().sort((p,o)=>sd(p)-sd(o)),n=q.length>1?q.length>>1:sd(q[0]||C[0])<0?1:0;for(const[S,s]of[[q.slice(0,n),-1],[q.slice(n),1]])if(S.length&&!S[0].tf){const f=Math.max(...E.map(fw))-25;tmGo(S,cl(c[0]+X*(w*s+(e[0]-c[0])*X+(e[1]-c[1])*Z)+fx*f,30,W-30),cl(c[1]+Z*(w*s+(e[0]-c[0])*X+(e[1]-c[1])*Z)+fz*f,30,H-30),a,0);for(const r of S)r.tf=1}}}
function team(L,F){const A=L.filter(r=>tmFree(r)||r.fight&&r.n>=1);while(A.length){const s=A.reduce((a,r)=>r.n>a.n?r:a),c=[];for(let i=A.length-1;i>=0;i--)if(Math.hypot(A[i].x-s.x,A[i].z-s.z)<650)c.push(...A.splice(i,1));const E=F.filter(f=>Math.hypot(f.x-s.x,f.z-s.z)<(mode?3000:900));if(E.length)tmOne(c,E)}}
function tmTick(){for(const r of regs){if(r.fight)r.fs=r.fs||time;else r.fs=0;if(!r.mv&&!r.tg)r.tf=0}for(const s of[0,1]){const L=tmS[s];if(L.length)team(L,regs.filter(r=>r.side!=s&&r.n>=1))}}
