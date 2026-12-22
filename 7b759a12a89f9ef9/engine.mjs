// 音の並びの候補をくらべる採点係（ブラウザでも Node でも同じもの）
export const VAR={ // ARPAbet → IPA の候補
P:['p'],B:['b'],T:['t','ɾ'],D:['d','ɾ'],K:['k'],G:['ɡ','g'],F:['f'],V:['v'],TH:['θ'],DH:['ð'],S:['s'],Z:['z'],SH:['ʃ'],ZH:['ʒ'],
CH:['tʃ'],JH:['dʒ'],M:['m'],N:['n'],NG:['ŋ'],L:['l'],R:['ɹ','r'],W:['w'],Y:['j'],HH:['h'],
AE:['æ','a'],AA:['ɑː','ɑ','ɔ','ɒ'],AO:['ɔː','ɔ','ɒ'],AH:['ʌ','ə','ɐ'],EH:['ɛ','e'],IH:['ɪ','ᵻ'],IHx:['ɪ','ᵻ','i'],IY:['iː','i'],UH:['ʊ'],UW:['uː','u','ʉ'],
ER:['ɜː','ɚ','ɝ'],EY:['eɪ'],AY:['aɪ'],OW:['oʊ','əʊ'],AW:['aʊ'],OY:['ɔɪ']};
export class Koe{
 constructor(ort,sess,kind,vocab){Object.assign(this,{ort,sess,kind,vocab});this.blank=kind==='w2v'?vocab['<pad>']:vocab['<blk>'];this.fill=kind==='w2v'?[]:['▁','ː','ʰ','̴','˞','̩','̚','ʔ'].map(s=>vocab[s]).filter(i=>i!==undefined); // 区切り・のばし等の印は「音なし」に含める
  }
 async logp(x){ // x: Float32Array 16kHz → {T,V,d}
  let o;
  if(this.kind==='w2v'){let m=0,s=0;for(const v of x)m+=v;m/=x.length;for(const v of x)s+=(v-m)**2;s=Math.sqrt(s/x.length+1e-7);
   const y=Float32Array.from(x,v=>(v-m)/s);const f={};for(const n of this.sess.inputNames)f[n]=n.includes('mask')?new this.ort.Tensor('int64',new BigInt64Array(y.length).fill(1n),[1,y.length]):new this.ort.Tensor('float32',y,[1,y.length]);
   o=await this.sess.run(f);}
  else{const {f,n}=fbank(x);const a=this.sess.inputNames;o=await this.sess.run({[a[0]]:new this.ort.Tensor('float32',f,[1,n,80]),[a[1]]:new this.ort.Tensor('int64',BigInt64Array.from([BigInt(n)]),[1])});}
  const t=o[this.sess.outputNames[0]];const [,T,V]=t.dims;const d=new Float32Array(T*V);
  for(let i=0;i<T;i++){let mx=-1e9;for(let j=0;j<V;j++)mx=Math.max(mx,t.data[i*V+j]);let z=0;for(let j=0;j<V;j++)z+=Math.exp(t.data[i*V+j]-mx);z=Math.log(z)+mx;for(let j=0;j<V;j++)d[i*V+j]=t.data[i*V+j]-z;
   if(this.fill.length){let s=0;for(const j of [this.blank,...this.fill])s+=Math.exp(d[i*V+j]);d[i*V+this.blank]=Math.log(s);}}
  return {T,V,d};}
 // 各音 = 候補トークン列の配列
 ids(ph){return ph.map(p=>(VAR[p]||[p]).map(s=>this.vocab[s]!==undefined?[this.vocab[s]]:[...s].map(c=>this.vocab[c])).filter(a=>a.every(i=>i!==undefined)));}
 // 1フレームでの「その音」の確率＝候補の最大。1音が2トークンなら2状態にのばす
 states(ph){const out=[];this.ids(ph).forEach((vs,k)=>{const L=Math.max(...vs.map(v=>v.length));for(let i=0;i<L;i++)out.push({k,ids:[...new Set(vs.filter(v=>v.length===L||i===0).map(v=>v[Math.min(i,v.length-1)]))]});});return out;}
 score(lp,ph,align=false){const st=this.states(ph),S=st.length*2+1,{T,V,d}=lp;const e=(t,s)=>s%2===0?d[t*V+this.blank]:Math.max(...st[(s-1)/2].ids.map(i=>d[t*V+i]));
  const same=(a,b)=>a.ids.some(i=>b.ids.includes(i));let p=new Float64Array(S).fill(-Infinity);p[0]=e(0,0);p[1]=e(0,1);const bp=[];
  const add=align?Math.max:(a,b)=>{if(a===-Infinity)return b;if(b===-Infinity)return a;const m=Math.max(a,b);return m+Math.log1p(Math.exp(Math.min(a,b)-m));};
  for(let t=1;t<T;t++){const q=new Float64Array(S).fill(-Infinity),b=new Int16Array(S);for(let s=0;s<S;s++){let v=p[s],w=s;if(s>0){if(p[s-1]>v)w=s-1;v=add(v,p[s-1]);}
    if(s>1&&s%2===1&&!same(st[(s-1)/2],st[(s-3)/2])){if(p[s-2]>Math.max(p[s],p[s-1]))w=s-2;v=add(v,p[s-2]);}q[s]=v+e(t,s);b[s]=w;}p=q;bp.push(b);}
  const r=add(p[S-1],p[S-2]);if(!align)return r;let s=p[S-1]>p[S-2]?S-1:S-2;const path=[s];for(let t=T-2;t>=0;t--){s=bp[t][s];path.unshift(s);}
  const seg=ph.map(()=>[1e9,-1]);path.forEach((s,t)=>{if(s%2){const g=seg[st[(s-1)/2].k];g[0]=Math.min(g[0],t);g[1]=Math.max(g[1],t);}});return {r,seg};}
 greedy(lp){const inv=this.inv||(this.inv=Object.fromEntries(Object.entries(this.vocab).map(([k,v])=>[v,k])));let last=-1,o=[];for(let t=0;t<lp.T;t++){let b=0;for(let j=1;j<lp.V;j++)if(lp.d[t*lp.V+j]>lp.d[t*lp.V+b])b=j;if(b!==last&&b!==this.blank)o.push(inv[b]);last=b;}return o.join(' ');}
}
// kaldi 形式の 80 次元 fbank（povey 窓・25ms/10ms・preemph .97・20Hz〜-400Hz）
let C;function setup(){const N=512,W=400,win=new Float64Array(W);for(let i=0;i<W;i++)win[i]=Math.pow(.5-.5*Math.cos(2*Math.PI*i/(W-1)),.85);
 const mel=f=>1127*Math.log(1+f/700),lo=mel(20),hi=mel(7600),D=(hi-lo)/81,B=[];for(let b=0;b<80;b++){const l=lo+b*D,c=l+D,r=c+D,w=[];for(let i=0;i<N/2;i++){const m=mel(i*16000/N);if(m>l&&m<r)w.push([i,m<=c?(m-l)/(c-l):(r-m)/(r-c)]);}B.push(w);}return C={N,W,win,B};}
function fft(re,im){const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]];}}
 for(let L=2;L<=n;L<<=1){const a=-2*Math.PI/L;for(let k=0;k<L/2;k++){const c=Math.cos(a*k),s=Math.sin(a*k);for(let i=k;i<n;i+=L){const j=i+L/2,x=re[j]*c-im[j]*s,y=re[j]*s+im[j]*c;re[j]=re[i]-x;im[j]=im[i]-y;re[i]+=x;im[i]+=y;}}}}
export function fbank(x){const {N,W,win,B}=C||setup(),H=160,n=Math.max(1,Math.floor((x.length+H/2)/H)),f=new Float32Array(n*80);const at=i=>{const L=x.length;while(i<0||i>=L)i=i<0?-i-1:2*L-1-i;return x[i];};
 for(let t=0;t<n;t++){const o=t*H+H/2-W/2,re=new Float64Array(N),im=new Float64Array(N);let m=0;for(let i=0;i<W;i++){re[i]=at(o+i);m+=re[i];}m/=W;for(let i=0;i<W;i++)re[i]-=m;for(let i=W-1;i>0;i--)re[i]-=.97*re[i-1];re[0]-=.97*re[0];for(let i=0;i<W;i++)re[i]*=win[i];fft(re,im);
  for(let b=0;b<80;b++){let s=0;for(const [i,w] of B[b])s+=w*(re[i]*re[i]+im[i]*im[i]);f[t*80+b]=Math.log(Math.max(s,1.1920929e-7));}}return {f,n};}
