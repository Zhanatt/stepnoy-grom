// сборка data/models.js: сжатые вершины 32 байта + картинки + движения
const fs=require('fs');const D=process.argv[2]+'/',M={};let tot=0;
const go=n=>{const a=fs.readFileSync(D+n+'.vb'),ib=fs.readFileSync(D+n+'.ib'),k=a.length/56,o=Buffer.alloc(k*32),i16=(v,s,p)=>{const q=Math.round(v/s*32767);if(Math.abs(q)>32767)throw Error(n+' вне диапазона '+v);o.writeInt16LE(q,p)};
const hf=v=>{if(!v)return 0;const s=v<0?0x8000:0;v=Math.abs(v);const e=Math.floor(Math.log2(v));if(e<-14)return s|Math.round(v*2**24);let m=Math.round((v/2**e-1)*1024),E=e+15;if(m==1024){m=0;E++}return s|E<<10|m};
for(let i=0;i<k;i++){const p=i*56,q=i*32,f=j=>a.readFloatLE(p+j*4);for(let j=0;j<3;j++)i16(f(j),2.7,q+j*2);o.writeInt16LE(Math.round(f(11)),q+6);for(let j=0;j<3;j++)o.writeInt8(Math.max(-127,Math.min(127,Math.round(f(3+j)*127))),q+8+j);i16(f(6),4,q+12);i16(f(7),4,q+14);for(let j=0;j<3;j++)o.writeUInt16LE(hf(f(8+j)),q+16+j*2);a.copy(o,q+24,p+48,p+56)}
const x=new Uint16Array(ib.length/4);if(k>65535)throw Error('много вершин');for(let i=0;i<x.length;i++)x[i]=ib.readUInt32LE(i*4);const b=Buffer.from(x.buffer);tot+=o.length+b.length;M[n]=[o.toString('base64'),b.toString('base64')]};
for(const n of['horse','head0','head1','head1L','head2','head2L','head3','head3L','headF','headC','cl4','cl5','cl6','hands',...[0,1].flatMap(t=>[0,1,2,3].map(v=>'cl'+t+v))])go(n);
const T=[0,1,2,3,4,5,6,7,8].map(i=>{const e=fs.existsSync(D+'t'+i+'.webp')?'webp':'jpg';return'data:image/'+(e=='jpg'?'jpeg':e)+';base64,'+fs.readFileSync(D+'t'+i+'.'+e).toString('base64')});
fs.writeFileSync(process.argv[3],'window.MDLS='+JSON.stringify({m:M,t:T,a:JSON.parse(fs.readFileSync(D+'moves.json'))}));console.log('сетки',(tot/1e6).toFixed(1),'МБ, файл',(fs.statSync(process.argv[3]).size/1e6).toFixed(1),'МБ')
