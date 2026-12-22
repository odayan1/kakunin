// 先生が渡した専用リンク（?id=xxxx）で、本番のページを開いたときだけ、先生のシート「学習記録（アプリ）」へ答えの記録を送る。
// 名前と声は送らない。ID なし・確認用ページ・手元では送らない。ID はこの端末に覚える。外すときは ?id=off
const APP='phonics-koe',URL_='https://script.google.com/macros/s/AKfycbzl9ygX2TGUSIvZ-klW7BGiDgIkKHv6dnKAumzikZ0H2uE4anDp7DCqE3PLOJLp9g/exec',KEY=APP+'-id',Q=APP+'-q';
const GH=/\.github\.io$/.test(location.hostname),LIVE=GH&&location.pathname.startsWith(`/${APP}/`),ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{return null}};
const clean=x=>{x=String(x||'').normalize('NFKC').toLowerCase().trim();return /^[a-z][a-z0-9]{3}$/.test(x)?x:''};
const u=new URLSearchParams(location.search).get('id');let id=clean(ls(KEY));if(u&&u.toLowerCase()==='off')id='';else if(clean(u))id=clean(u);if(LIVE)ls(KEY,id||null);
const on=LIVE&&!!id;let dev=ls('__dev');if(!dev){dev=Math.random().toString(36).slice(2,12);if(on)ls('__dev',dev);}
const queue=r=>{let q=[];try{q=JSON.parse(ls(Q)||'[]')}catch{}q.push(r);ls(Q,JSON.stringify(q.slice(-50)));};
const post=r=>{try{fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(r),keepalive:true}).catch(()=>queue(r))}catch{queue(r)}};
export const rec=r=>{const o={v:1,app:APP,sid:id,dev,st:'done',ok:0,n:0,of:0,ms:0,...r};o.wrong=(o.wrong||[]).slice(0,50).map(x=>String(x).replace(/<[^>]*>/g,'').replace(/,\s*/g,'・').replace(/\s+/g,' ').slice(0,170));for(let m=150;JSON.stringify(o).length>3600&&m>=30;m-=20)o.wrong=o.wrong.map(x=>x.slice(0,m));return o;};
export const LOG={on,id,done:r=>{window.__log=(window.__log||[]).concat(rec(r));if(on)post(rec(r));}};
if(on){try{const q=JSON.parse(ls(Q)||'[]');if(q.length){ls(Q,'[]');q.forEach(post);}}catch{}}
