import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const D='#DIV/0!',V='#VALUE!',R='#REF!',M='#NAME?',A='#N/A',U='#NUM!',Y='#CIRC!';
const E=c=>({e:c}),X=v=>v&&typeof v=='object'&&v.e,fl=Math.floor,TB={TRUE:true,FALSE:false};
const E0=Date.UTC(1899,11,30);
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){
 const t=[];let m,i=0;TOK.lastIndex=0;
 while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m)
 const op=v=>t[i]?.[5]===v;
 const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
 const prim=()=>{
  const x=t[i++];
  if(x[1])return['l',+x[1]];
  if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
  if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(at);return['g',{c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])},p===q]}
  if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return['l',TB[w]??E(M)];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
  const e=cmp();i++;return e;
 };
 const un=()=>(op('-')||op('+')?['n',t[i++][5],un()]:prim());
 const pct=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
 let cmp=pct;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cmp=bin(cmp,o);
 return cmp();
}
const dy=(y,m,d)=>(Date.UTC(y,m-1,d)-E0)/864e5;
const cv=z=>{const d=new Date(E0+z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
function wb(text){
 const C=new Map(),od=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,s]=line.split('\t'),[c,r]=at(ref),x={};
  if(s[0]==='=')(x.ast=P(s.slice(1))),od.push([c,r,ref]);
  else x.v=s[0]==="'"?s.slice(1):TB[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
  C.set(r*32+c,x);
 }
 const G=[...C.values()].filter(x=>x.ast);
 const walk=(n,q)=>{if(n[0]==='g')q.push(n[1]);else if(n[0]==='b')walk(n[2],q),walk(n[3],q);else if(n[0]==='n')walk(n[2],q);else if(n[0]==='p')walk(n[1],q);else if(n[0]==='f')for(const a of n[2])walk(a,q)};
 const suc=f=>{const q=[],s=[];walk(f.ast,q);for(const r of q)for(let y=r.r1;y<=r.r2;y++)for(let c=r.c1;c<=r.c2;c++){const g=C.get(y*32+c);if(g?.ast)s.push(g)}return s};
 const ci=new Set();
 for(const f of G){const seen=new Set(),st=suc(f);while(st.length){const w=st.pop();if(w===f){ci.add(f);break}if(!seen.has(w)){seen.add(w);st.push(...suc(w))}}}
 const fin=x=>isFinite(x)?x:E(U);
 const get=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.ast)return x.v;if(ci.has(x))return E(Y);x.v??=ev(x.ast)??0;return x.v};
 const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
 const N=v=>{if(typeof v==='number')return v;if(v==null)return 0;if(X(v))return v;if(typeof v==='boolean')return v?1:0;const m=NT.exec(v);if(m===null)return E(V);const n=+m[1];return m[2]?n/100:n};
 const S=v=>{if(typeof v==='string')return v;if(v==null)return '';if(X(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return v===0?'0':String(+v.toPrecision(15))};
 const B=v=>{if(typeof v==='boolean')return v;if(X(v))return v;if(v==null)return false;if(typeof v==='number')return v!==0;return TB[v.toUpperCase()]??E(V)};
 const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
 const ord=(a,b)=>{
  if(a==null||b==null){if(a==null&&b==null)return 0;const z=v=>[0,'',false][rk(v)];if(a==null)a=z(b);else b=z(a)}
  const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;
  if(ra===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}
  return a<b?-1:a>b?1:0;
 };
 const rect=n=>n[0]==='g'?n[1]:null;
 const all=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(get(c,r));return o};
 const nums=a=>{const o=[];for(const n of a){const q=rect(n);for(const v of q!==null?all(q):[N(ev(n))]){if(X(v))return v;if(typeof v==='number')o.push(v)}}return o};
 const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||X(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
 const wh=v=>X(v)?v:Math.trunc(v);
 const ext=(a,h)=>{const x=nums(a);if(X(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
 const ag=(a,d)=>{const x=nums(a);if(X(x))return x;const s=x.reduce((p,y)=>p+y,0);return d?x.length===0?E(D):fin(s/x.length):fin(s)};
 const part=(a,k)=>{if(a.length!==1)return E(V);let n=N(ev(a[0]));if(X(n))return n;n=fl(n);if(n<61||n>2958465)return E(U);return cv(n)[k]};
 const side=(a,l)=>{if(a.length<1||a.length>2)return E(V);const t=S(ev(a[0]));if(X(t))return t;const n=a.length===2?wh(N(ev(a[1]))):1;if(X(n))return n;if(n<0)return E(V);return l?t.slice(0,n):n===0?'':t.slice(-n)};
 const F={
  SUM:a=>ag(a,0),
  AVERAGE:a=>ag(a,1),
  MIN:a=>ext(a,0),
  MAX:a=>ext(a,1),
  COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q!==null){for(const v of all(q))if(typeof v==='number')n++}else{const v=ev(x);n+=typeof v==='number'?1:typeof v==='boolean'?1:typeof v==='string'&&!X(N(v))?1:0}}return n},
  IF:a=>{if(a.length<2||a.length>3)return E(V);const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
  VLOOKUP:a=>{if(a.length<3||a.length>4)return E(V);const v=ev(a[0]);if(X(v))return v;if(v===null)return E(A);const q=rect(a[1]);if(q===null)return E(V);const col=wh(N(ev(a[2])));if(X(col))return col;const ap=a.length===4?B(ev(a[3])):true;if(X(ap))return ap;if(col<1)return E(V);if(col>q.c2-q.c1+1)return E(R);q.c2=q.c1;const k=look(v,all(q),ap?1:0);return k<0?E(A):get(q.c1+col-1,q.r1+k)},
  INDEX:a=>{if(a.length<2||a.length>3)return E(V);const q=rect(a[0]);if(q===null)return E(V);let row=wh(N(ev(a[1]))),col=1;if(X(row))return row;if(a.length===3){col=wh(N(ev(a[2])));if(X(col))return col}else if(q.r1===q.r2&&q.c2>q.c1)col=row,row=1;if(row<1||col<1)return E(V);if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)return E(R);return get(q.c1+col-1,q.r1+row-1)},
  MATCH:a=>{if(a.length<2||a.length>3)return E(V);const v=ev(a[0]);if(X(v))return v;if(v===null)return E(A);const q=rect(a[1]);if(q===null)return E(V);let t=1;if(a.length===3){t=wh(N(ev(a[2])));if(X(t))return t;t=Math.sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2)return E(A);const k=look(v,all(q),t);return k<0?E(A):k+1},
  CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q!==null?all(q):[ev(x)]){const t=S(v);if(X(t))return t;s+=t}}return s},
  LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
  LEN:a=>{if(a.length!==1)return E(V);const t=S(ev(a[0]));return X(t)?t:t.length},
  DATE:a=>{if(a.length!==3)return E(V);const p=[];for(const x of a){const n=wh(N(ev(x)));if(X(n))return n;p.push(n)}if(p[0]<1900||p[0]>9999)return E(U);const mo=p[0]*12+(p[1]-1),yy=fl(mo/12),s=dy(yy,mo-yy*12+1,1)+(p[2]-1);return s<61||s>2958465?E(U):s},
  YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2),
 };
 function ev(n){
  const[k,a,b,c]=n;
  if(k==='l'||k==='g')return k==='l'?a:b?get(a.c1,a.r1):E(V);
  if(k==='n'){if(a==='+')return ev(b);const x=N(ev(b));return X(x)?x:-x}
  if(k==='p'){const x=N(ev(a));return X(x)?x:x/100}
  if(k==='f')return Object.hasOwn(F,a)?F[a](b):E(M)
  const x=ev(b),y=ev(c);
  if(a==='&'){const s=S(x);if(X(s))return s;const t=S(y);return X(t)?t:s+t}
  if(a==='='||a==='<>'||a==='<'||a==='>'||a==='<='||a==='>='){if(X(x))return x;if(X(y))return y;const o=ord(x,y);return a==='='?o===0:a==='<>'?o!==0:a==='<'?o<0:a==='>'?o>0:a==='<='?o<=0:o>=0}
  const p=N(x);if(X(p))return p;const q=N(y);if(X(q))return q;
  if(a==='+'||a==='-'||a==='*'||a==='/')return a==='/'?q===0?E(D):fin(p/q):fin(a==='+'?p+q:a==='-'?p-q:p*q);
  if(p===0)return q===0?E(U):q<0?E(D):0;
  const z=Math.pow(p,q);return z!==z?E(U):fin(z);
 }
 const fmt=v=>X(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):String(v||0);
 return od.map(z=>`${z[2]}\t${fmt(get(z[0],z[1]))}\n`).join('');
}
for(const id of b(I).sort()){const o=O+'/'+id;a(o,{recursive:true}),d(o+'/values.txt',wb(c(I+'/'+id+'/workbook.txt','utf8')))}
