// 録音（この端末の中だけ。保存しない・送らない）と、聞き取りモデルの読みこみ
let ac;
export const audio=()=>{ac=ac||new (window.AudioContext||window.webkitAudioContext)();return ac;};
export async function record(onLevel,maxMs=5000){const a=audio();await a.resume();
 const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true}});
 try{const src=a.createMediaStreamSource(st),pr=a.createScriptProcessor(2048,1,1),mute=a.createGain();mute.gain.value=0;const ch=[];const t0=performance.now();let nf=.012,voice=0,quiet=0,len=0;const dt=2048/a.sampleRate*1000;
  await new Promise(res=>{const lim=setTimeout(res,maxMs+1500);pr.onaudioprocess=e=>{const d=new Float32Array(e.inputBuffer.getChannelData(0));ch.push(d);len+=d.length;let s=0;for(const v of d)s+=v*v;s=Math.sqrt(s/d.length);onLevel?.(Math.min(1,s*5));const t=performance.now()-t0;
    if(t<350)nf=Math.min(nf,s);else{if(s>Math.max(.012,nf*3)){voice++;quiet=0;}else quiet++;}
    if((voice*dt>=90&&quiet*dt>=720)||t>maxMs){clearTimeout(lim);res();}};src.connect(pr);pr.connect(mute);mute.connect(a.destination);});
  pr.onaudioprocess=null;src.disconnect();pr.disconnect();mute.disconnect();
  const b=a.createBuffer(1,Math.max(1,len),a.sampleRate),o=b.getChannelData(0);let p=0;for(const c of ch){o.set(c,p);p+=c.length;}
  const oc=new OfflineAudioContext(1,Math.max(1,Math.ceil(b.duration*16000)),16000),n=oc.createBufferSource();n.buffer=b;n.connect(oc.destination);n.start();
  return {buf:b,x:(await oc.startRendering()).getChannelData(0)};
 }finally{st.getTracks().forEach(t=>t.stop());onLevel?.(0);}}
export function play(buf,gain=1){const a=audio();return new Promise(r=>{a.resume();const n=a.createBufferSource(),g=a.createGain();g.gain.value=gain;n.buffer=buf;n.connect(g);g.connect(a.destination);n.onended=r;n.start();setTimeout(r,buf.duration*1000+800);});}
// 声のある所だけ切り出し、大きさをそろえる（16kHz）。range＝切り出した所（秒）
export function trim(x){const H=160;let pk=0;const e=[];for(let i=0;i+H<=x.length;i+=H){let s=0;for(let j=i;j<i+H;j++){s+=x[j]*x[j];pk=Math.max(pk,Math.abs(x[j]));}e.push(Math.sqrt(s/H));}
 const so=[...e].sort((a,b)=>a-b),noise=so[Math.floor(so.length*.1)]||0,mx=so.at(-1)||0;if(pk<.02||mx<noise*3)return null;const th=Math.max(noise*2.5,mx*.03);
 const pkI=e.indexOf(mx);let a=pkI,b=pkI,g=0;for(let i=pkI;i>=0;i--){if(e[i]>th){a=i;g=0;}else if(++g>30)break;}g=0;for(let i=pkI;i<e.length;i++){if(e[i]>th){b=i;g=0;}else if(++g>30)break;}
 const p=Math.max(0,(a-12)*H),q=Math.min(x.length,(b+14)*H),s=x.subarray(p,q),y=new Float32Array(s.length+9600);for(let i=0;i<s.length;i++)y[4800+i]=s[i]*.5/pk;y.range=[p/16000,q/16000];y.peak=pk;return y;}
export const cut=(buf,range)=>{const a=audio(),s=Math.floor(range[0]*buf.sampleRate),e=Math.min(buf.length,Math.ceil(range[1]*buf.sampleRate)),b=a.createBuffer(1,Math.max(1,e-s),buf.sampleRate);b.copyToChannel(buf.getChannelData(0).slice(s,e),0);return b;};
// ---- モデル ----
const FLAG='phonics-koe-loading',CACHE='phonics-koe-model-1';
export const crashed=()=>{try{return !!localStorage.getItem(FLAG)}catch{return false}};
export const forgive=()=>{try{localStorage.removeItem(FLAG)}catch{}};
export async function loadKoe(onPct){try{return await load(onPct);}catch(e){forgive();throw e;}}
async function load(onPct){
 const {Koe}=await import('./engine.mjs');
 // iPhone で 4GB ぶんの場所取りに失敗しないよう、上限を 512MB に下げる
 if(!WebAssembly.Memory.__cap){const O=WebAssembly.Memory;const P=new Proxy(O,{construct:(t,[d])=>new t(d&&d.maximum>8192?{...d,maximum:8192}:d)});P.__cap=1;WebAssembly.Memory=P;}
 const ort=await import('./ort/ort.wasm.min.mjs');ort.env.wasm.wasmPaths=new URL('./ort/',location.href).href;ort.env.wasm.numThreads=self.crossOriginIsolated?Math.min(4,navigator.hardwareConcurrency||1):1;ort.env.logLevel='error';
 const url=new URL('./model/model.int8.onnx',location.href).href;let c=null,r=null;try{c=await caches.open(CACHE);r=await c.match(url);}catch{}
 const SIZE=70677672;let buf;
 if(r){buf=new Uint8Array(await r.arrayBuffer());if(buf.length!==SIZE){buf=null;try{await c.delete(url)}catch{}}}
 if(!buf){const R=await fetch(url);if(!R.ok)throw Error('model '+R.status);const rd=R.body.getReader();buf=new Uint8Array(SIZE);let g=0;for(;;){const {done,value}=await rd.read();if(done)break;if(g+value.length>SIZE)throw Error('model size');buf.set(value,g);g+=value.length;onPct?.(Math.round(100*g/SIZE));}
  if(g!==SIZE)throw Error('model size');try{await c?.put(url,new Response(new Blob([buf]),{headers:{'Content-Type':'application/octet-stream'}}))}catch{}}
 onPct?.(100);const V=Object.fromEntries((await (await fetch(new URL('./model/tokens.txt',location.href))).text()).trim().split('\n').map(l=>{const i=l.lastIndexOf(' ');return [l.slice(0,i),+l.slice(i+1)]}));
 try{localStorage.setItem(FLAG,'1')}catch{}                                    // ここで落ちたら、次に開いたとき聞きくらべに切りかえる
 const s=await ort.InferenceSession.create(buf,{executionProviders:['wasm']});buf=null;const k=new Koe(ort,s,'zipa',V);await k.logp(new Float32Array(16000).map(()=>Math.random()*.01));forgive();return k;}
