import*as f from"fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
const V='#VALUE!',D='#DIV/0!',R='#REF!',M='#NAME?',A='#N/A',U='#NUM!';
const X=v=>v?.e,E=e=>({e}),TB={TRUE:true,FALSE:false};
const E0=-22091616e5;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const a=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const P=s=>{const t=[];let m,i=0;TOK.lastIndex=0;for(;TOK.lastIndex<s.length&&(m=TOK.exec(s));)t.push(m);
const op=v=>t[i]?.[5]===v,bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];if(x[3]){const[p,q=p]=x[3].replace(/\$/g,'').split(':').map(a);return['g',{c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])},p===q]}if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return['l',TB[w]??E(M)];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}const e=cmp();i++;return e};
const un=()=>(op('-')||op('+')?['n',t[i++][5],un()]:prim());
const pct=()=>{let a=un();for(;op('%');i++)a=['p',0,a];return a};
let cmp=pct;for(const o of['^','*/','+-','&','<><=>='])cmp=bin(cmp,o);return cmp()}
const wb=t=>{const C=[],od=[];
for(const l of t.split('\n')){if(!l)continue;const[ref,s]=l.split('\t'),[c,r]=a(ref),x={};if(s[0]==='=')(x.ast=P(s.slice(1))),od.push(ref);else x.v=s[0]==="'"?s.slice(1):TB[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);C[r*32+c]=x}
const W=(n,q)=>{const k=n[0];if(k==='g')q.push(n[1]);else if(k==='b'){W(n[2],q);W(n[3],q)}else if(k==='f')n[2].forEach(a=>W(a,q));else if(k!=='l')W(n[2],q)};
const Y=f=>{const q=[],s=[];W(f.ast,q);for(const r of q)for(let y=r.r1;y<=r.r2;y++)for(let c=r.c1;c<=r.c2;c++){const g=C[y*32+c];if(g?.ast)s.push(g)}return s};
const ci=new Set();
for(const f of C.filter(x=>x.ast)){const seen=new Set(),st=Y(f);while(st.length){const w=st.pop();if(w===f){ci.add(f);break}if(!seen.has(w)){seen.add(w);st.push(...Y(w))}}}
const J=x=>isFinite(x)?x:E(U);
const G=(c,r)=>{const x=C[r*32+c];if(!x)return null;if(!x.ast)return x.v;if(ci.has(x))return E('#CIRC!');x.v??=e(x.ast)??0;return x.v};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const N=v=>{if(v===+v)return v;if(v==null)return 0;if(X(v))return v;if(typeof v==='boolean')return+v;const m=NT.exec(v);return m?+m[1]/(m[2]?100:1):E(V)};
const S=v=>{if(typeof v==='string')return v;if(v==null)return'';if(X(v))return v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))};
const B=v=>{if(typeof v==='boolean')return v;if(X(v))return v;if(v==null)return false;if(v===+v)return v!==0;return TB[v.toUpperCase()]??E(V)};
const Z=v=>+v===v?0:typeof v==='string'?1:2;
const Q=(a,b)=>{if(a==null)a=[0,'',false][Z(b)];if(b==null)b=[0,'',false][Z(a)];const ra=Z(a),rb=Z(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const T=n=>n[0]==='g'?n[1]:null;
const L=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(G(c,r));return o};
const K=(v,l,t)=>{if(v==null)return-1;let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||X(x)||Z(x)!==Z(v))continue;const o=Q(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const H=v=>X(v)?v:Math.trunc(v);
const ag=(a,m)=>{const x=[];for(const n of a){const q=T(n);for(const v of q?L(q):[N(e(n))]){if(X(v))return v;if(v===+v)x.push(v)}}if(m<2){const s=x.reduce((p,y)=>p+y,0);return m?x.length?J(s/x.length):E(D):J(s)}let r=x.length?x[0]:0;for(const y of x)if(m===2?y<r:y>r)r=y;return r};
const pt=(a,k)=>{if(a.length-1)return E(V);let n=N(e(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(U);const d=new Date(E0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const sd=(a,l)=>{if(a.length-1&&a.length-2)return E(V);const t=S(e(a[0]));if(X(t))return t;const n=a[1]?H(N(e(a[1]))):1;if(X(n))return n;if(n<0)return E(V);return l?t.slice(0,n):n===0?'':t.slice(-n)};
const F={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),COUNT:a=>{let n=0;for(const x of a){const q=T(x);if(q){for(const v of L(q))if(v===+v)n++}else{const v=e(x);n+=v===+v||typeof v==='boolean'||typeof v==='string'&&!X(N(v))?1:0}}return n},IF:a=>{if(a.length-2&&a.length-3)return E(V);const c=B(e(a[0]));if(X(c))return c;return c?e(a[1]):a[2]?e(a[2]):false},VLOOKUP:a=>{if(a.length-3&&a.length-4)return E(V);const v=e(a[0]);if(X(v))return v;const q=T(a[1]);if(!q)return E(V);const col=H(N(e(a[2])));if(X(col))return col;const ap=a[3]?B(e(a[3])):true;if(X(ap))return ap;if(col<1)return E(V);if(col>q.c2-q.c1+1)return E(R);q.c2=q.c1;const k=K(v,L(q),ap?1:0);return k<0?E(A):G(q.c1+col-1,q.r1+k)},INDEX:a=>{if(a.length-2&&a.length-3)return E(V);const q=T(a[0]);if(!q)return E(V);let row=H(N(e(a[1]))),col=1;if(X(row))return row;if(a[2]){col=H(N(e(a[2])));if(X(col))return col}else if(q.r1===q.r2&&q.c2>q.c1)col=row,row=1;if(row<1||col<1)return E(V);if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)return E(R);return G(q.c1+col-1,q.r1+row-1)},MATCH:a=>{if(a.length-2&&a.length-3)return E(V);const v=e(a[0]);if(X(v))return v;const q=T(a[1]);if(!q)return E(V);let t=1;if(a[2]){t=H(N(e(a[2])));if(X(t))return t;t=Math.sign(t)}if(q.r1!==q.r2&&q.c1!==q.c2)return E(A);const k=K(v,L(q),t);return k<0?E(A):k+1},CONCAT:a=>{let s='';for(const x of a){const q=T(x);for(const v of q?L(q):[e(x)]){const t=S(v);if(X(t))return t;s+=t}}return s},LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>{if(a.length-1)return E(V);const t=S(e(a[0]));return X(t)?t:t.length},DATE:a=>{if(a.length-3)return E(V);const p=a.map(x=>H(N(e(x))));for(const n of p)if(X(n))return n;if(p[0]<1900||p[0]>9999)return E(U);const s=(Date.UTC(p[0],p[1]-1,p[2])-E0)/864e5;return s<61||s>2958465?E(U):s},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const e=n=>{const[k,a,b,c]=n;if(k==='l'||k==='g')return k==='l'?a:b?G(a.c1,a.r1):E(V);if(k==='n'){if(a==='+')return e(b);const x=N(e(b));return X(x)?x:-x}if(k==='p'){const x=N(e(b));return X(x)?x:x/100}if(k==='f')return F[a]?F[a](b):E(M);const x=e(b),y=e(c);if(a==='&'){const s=S(x),t=S(y);return X(s)?s:X(t)?t:s+t}if('=<>'.includes(a[0])){if(X(x))return x;if(X(y))return y;const o=Q(x,y);return a==='='?o===0:a==='<>'?o!==0:a==='<'?o<0:a==='>'?o>0:a==='<='?o<=0:o>=0}const p=N(x),q=N(y);if(X(p))return p;if(X(q))return q;if(a!=='^')return a==='/'?q===0?E(D):J(p/q):J(a==='+'?p+q:a==='-'?p-q:p*q);if(p===0)return q===0?E(U):q<0?E(D):0;const z=p**q;return z!==z?E(U):J(z)}
const fm=v=>X(v)||(typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):String(v||0));
return od.map(z=>`${z}\t${fm(G(...a(z)))}\n`).join('')}
for(const id of f.readdirSync(I)){const o=O+'/'+id;f.mkdirSync(o,{recursive:true}),f.writeFileSync(o+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
