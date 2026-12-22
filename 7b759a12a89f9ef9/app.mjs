import {LEVELS,phones,ODD} from './levels.mjs';import {byWord,options,swaps,quiz,shuffle,PREP,CHECK} from './quiz.mjs';import * as mic from './mic.mjs';import {judge,mode as voiceMode,NAME,TIP,aim} from './judge.mjs';import {LOG} from './log.mjs';
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],M=$('#m'),H=$('#hd'),A=[PREP,...LEVELS];
const KEY='phonics-koe-v1';let S={set:{},pass:{},start:null,intro:0,mode:'easy',adult:0,fb:[]};try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};
const wait=ms=>new Promise(r=>setTimeout(r,ms));let gen=0;                       // 画面が変わったら、前の画面の続きを止める
// ---- お手本の声（ブラウザの読み上げ） ----
const T=window.speechSynthesis;let voice=null,hasVoice=null;
function pick(){const v=(T?.getVoices()||[]).filter(v=>/^en/i.test(v.lang)),us=v.filter(v=>/^en[-_]US/i.test(v.lang)),bad=/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i;
 const ok=us.filter(v=>!bad.test(v.name));voice=ok.find(v=>/google|natural|premium|enhanced/i.test(v.name))||ok.find(v=>/samantha|ava|allison|zira|aria/i.test(v.name))||ok[0]||us[0]||v[0]||null;if(T?.getVoices().length)hasVoice=!!voice;}
pick();T?.addEventListener?.('voiceschanged',pick);
let cur=null;function say(w,rate=.8){return new Promise(res=>{if(!T)return res();T.cancel();const u=new SpeechSynthesisUtterance(w);cur=u;u.lang='en-US';if(voice)u.voice=voice;u.rate=rate;let d=0;const end=()=>{if(!d){d=1;res();}};u.onend=u.onerror=end;setTimeout(end,3500);(window.__said??=[]).push(w);setTimeout(()=>T.speak(u),30);});}
// ---- 部品 ----
const head=(t,right='',home=true)=>{H.innerHTML=`<div>${home?'<button id="home">ホーム</button>':''}<b>${t}</b><span>${right}</span></div>`;const b=$('#home');if(b)b.onclick=()=>leave(showHome);};
let busy=false;function leave(go){if(!busy)return go();const d=$('#dlg');d.innerHTML='<p><b>とちゅうでやめますか？</b><br>この回の答えは残りません。</p><div class="row"><button class="act alt" id="dn">つづける</button><button class="act" id="dy">やめる</button></div>';d.showModal();$('#dn').onclick=()=>d.close();$('#dy').onclick=()=>{d.close();busy=false;go();};}
const page=(h,b=false)=>{gen++;busy=b;T?.cancel();M.innerHTML=h;scrollTo(0,0);return gen;};
const tiles=(x,cls=()=>'',tag='div')=>`<div class="tiles en n${x.ch.length}">${x.ch.map((c,i)=>{const k=cls(i)||'';return `<${tag} data-i="${i}" class="${x.ph[i].length?'':'mute '}${k}">${c}${k.includes('good')?'<span>○</span>':k.includes('bad')?'<span>△</span>':''}</${tag}>`}).join('')}</div>`;
const vis=e=>e?.scrollIntoView({block:'nearest',behavior:'smooth'});
const voiceWarn=()=>hasVoice===false?'<p class="warn">このスマホやパソコンには、英語の読み上げの声が入っていないようです。音が出ないときは、ほかの機械かブラウザ（Chrome・Safari）で開いてください。</p>':'';
const K=(l,s,p)=>`${l}-${s}-${p}`,done=(l,s,p)=>!!S.set[K(l,s,p)],mark=(l,s,p)=>{S.set[K(l,s,p)]=1;save();};
const parts=l=>l===0?['ear']:['card','ear','koe'];
const LN=l=>l===0?'じゅんび':'レベル'+l;
// つづり1つぶんの音カードを探す（コツを出すため）
const cardOf=(x,i)=>{const p=x.ph[i].join('+'),all=LEVELS.flatMap(L=>L.sets.flatMap(s=>s.g)).filter(g=>g[1]===p);const t=x.ch[i]+(x.ch.at(-1)==='e'&&!x.ph.at(-1).length&&x.ch[i].length===1?'_e':'');return all.find(g=>g[0]===t)||all.find(g=>g[0]===x.ch[i])||all[0];};
// ---- ホーム ----
function showHome(){head('フォニックス','',false);const first=!S.intro;const here=S.start!=null?A.findIndex((L,i)=>i>=S.start&&!S.pass[i]):-1;
 page(`<h1>文字を見て、英語の音にする</h1><p class="sub">はじめて見る英単語でも、読み方の見当がつくようになります。</p>${voiceWarn()}
 ${first?'<button class="act" id="go">はじめる</button><p class="sub" style="margin:8px 0 14px">さいしょに1分の説明と、10問のチェックがあります。</p>':here>=0?`<button class="act" id="next">${LN(here)}「${A[here].name.replace(/^じゅんび：/,'')}」へ</button><p style="margin:2px 0 6px"><button class="txt" id="chk">はじめの10問チェックをやりなおす</button></p>`:S.start==null?'<button class="act" id="chk">はじめの10問チェック</button><p class="sub" style="margin:8px 0 14px">どこから始めるとよいかが分かります。</p>':'<div class="box good"><b class="h">レベル8まで合かく！</b><p>フォニックスの主な決まりは、ひと通り終わりです。</p></div>'}
 ${A.map((L,i)=>{const all=L.sets.length*parts(i).length,n=L.sets.reduce((a,_,s)=>a+parts(i).filter(p=>done(i,s,p)).length,0),c=S.pass[i]?'done':i===here?'here':'';return `<button class="lv ${c}" data-l="${i}"><i>${i||'耳'}</i><strong>${i?L.name:'じゅんび：耳ならし'}</strong><small class="${i?'en':''}" style="font-weight:400">${i?sample(L):'文字なしで、音のちがいを聞く'}</small><em>${S.pass[i]?'合かく':i===here?'ここから':n?`${n}/${all}`:''}</em></button>`;}).join('')}
 <p style="margin-top:14px"><button class="txt" id="roma">ローマ字とのちがい</button>　<button class="txt" id="adult">おうちの方・先生へ</button></p>`);
 $('#go')&&($('#go').onclick=()=>showIntro(true));$('#chk')&&($('#chk').onclick=showCheck);$('#next')&&($('#next').onclick=()=>showLevel(here));$('#roma').onclick=()=>showIntro(false);$('#adult').onclick=showAdult;$$('.lv').forEach(b=>b.onclick=()=>showLevel(+b.dataset.l));}
const sample=L=>({1:'sat, pin, tap',2:'dog, red, bus, duck',3:'ship, chip, thin, ring',4:'stop, black, hand',5:'cap → cape, pin → pine',6:'rain, feet, boat, night',7:'farm, bird, chair',8:'saw, blue, city, said'})[L.id];
// ---- ローマ字とのちがい ----
function showIntro(first){head('ローマ字とのちがい');page(`<h2>同じ文字でも、英語は音がちがう</h2>
 <table><tr><th></th><th>ローマ字</th><th>英語</th></tr><tr><th>何の音か</th><td>日本語の音</td><td>英語の音</td></tr><tr><th class="en">a</th><td>いつも「ア」</td><td><span class="en">cat</span> では「エ」と「ア」の間<br><span class="en">cake</span> では「エイ」</td></tr><tr><th class="en">t</th><td><span class="en">ta</span>「タ」のように、母音がつく</td><td><span class="en">cat</span> のおわりは、息だけの「トッ」。「ト」ではない</td></tr></table>
 <div class="row"><button class="act alt" data-w="cat">▶ <span class="en">cat</span></button><button class="act alt" data-w="cake">▶ <span class="en">cake</span></button></div>
 <div class="box"><p style="margin:0"><b>おぼえること</b>：文字の「名前」ではなく、「音」で読みます。<span class="en">s</span> は「エス」ではなく「スーッ」。</p></div>
 <button class="act" id="ok">${first?'10問チェックへ':'ホームにもどる'}</button>${first?'<p><button class="txt" id="sk">チェックをしないで、はじめから</button></p>':''}`);
 $$('[data-w]').forEach(b=>b.onclick=()=>say(b.dataset.w));$('#ok').onclick=()=>{S.intro=1;save();first?showCheck():showHome();};$('#sk')&&($('#sk').onclick=()=>{S.intro=1;S.start=0;save();showHome();});}
// ---- 耳の問題（1問） ----
const POS=['はじめ','まんなか','おわり'];
const diffText=(a,b)=>{if(a.ch.length>1&&a.ch.length===b.ch.length){const d=a.ch.map((c,i)=>c!==b.ch[i]?i:-1).filter(i=>i>=0);if(d.length===1)return `ちがうのは <b class="en">${a.ch[d[0]]}</b> と <b class="en">${b.ch[d[0]]}</b> です。`;}return '';};
function explain(x,b){if(ODD[x.w])return `<b class="en">${x.w}</b>：${ODD[x.w]}`;const i=b&&x.ch.length===b.ch.length?x.ch.findIndex((c,j)=>c!==b.ch[j]):x.ch.findIndex((c,j)=>x.ph[j].length&&cardOf(x,j)&&c.length>1);const k=i<0?x.ph.findIndex(p=>p.length):i,e=x.ch.at(-1)==='e'&&!x.ph.at(-1).length;
 const j=e&&(!b||b.ch.length!==x.ch.length)?x.ph.findIndex(p=>/^(EY|AY|OW|UW|IY)$/.test(p.at(-1)||'')):k,c=cardOf(x,j<0?k:j);return c?`<b class="en">${c[0].replace('_e','＿e')}</b>：${c[4]}`:'';}
// 答えは onDone({ok,given}) で返す。given＝何と答えたか
function ask(q,box,onDone){window.__q=q;let shut=false;const end=(ok,given)=>{shut=true;onDone({ok,given});};
 const idk='<p style="text-align:center;margin:0"><button class="txt" id="idk">わからない</button></p>';
 if(q.type){const w=q.type==='where';let nn=0;box.innerHTML=`<h2>${w?'2つの単語は、どこがちがう？':`2つの単語の「${POS[q.pos]}の音」は同じ？`}</h2><button class="snd" id="s"><i class="ic"></i>2つとも聞く</button><div class="opts ${w?'three':''}" ${w?'':'style="grid-template-columns:1fr 1fr"'}>${(w?POS.map((p,i)=>[i,p]):[[1,'同じ'],[0,'ちがう']]).map(([v,t])=>`<button data-v="${v}">${t}</button>`).join('')}</div>${idk}`;
  const s=$('#s',box),pl=async()=>{const g=gen,n=++nn;s.classList.add('play');await say(q.a);await wait(350);if(g===gen&&n===nn)await say(q.b);if(n===nn)s.classList.remove('play');};s.onclick=pl;pl();
  const fin=v=>{if(shut)return;$$('.opts button',box).forEach(b=>{b.disabled=true;if(+b.dataset.v===q.ans)b.classList.add('good');else if(+b.dataset.v===v)b.classList.add('bad');});$('#idk',box).parentNode.remove();end(v===q.ans,v<0?'わからない':w?POS[v]:v?'同じ':'ちがう');};$$('.opts button',box).forEach(b=>b.onclick=()=>fin(+b.dataset.v));$('#idk',box).onclick=()=>fin(-1);return;}
 const {x,opt}=q;
 if(q.kind==='ear'){box.innerHTML=`<h2>聞こえた単語はどれ？</h2><button class="snd" id="s"><i class="ic"></i>もう一回聞く</button><div class="opts">${opt.map(o=>`<button data-w="${o.w}"><span class="en">${o.w}</span></button>`).join('')}</div>${idk}`;const s=$('#s',box);s.onclick=()=>say(x.w);say(x.w);
  const fin=w=>{if(shut)return;$$('.opts button',box).forEach(b=>{b.disabled=true;const o=byWord[b.dataset.w];b.insertAdjacentHTML('beforeend',`<div class="sub">${o.m}</div>`);if(o.w===x.w)b.classList.add('good');else if(o.w===w)b.classList.add('bad');});$('#idk',box).parentNode.remove();end(w===x.w,w||'わからない');};$$('.opts button',box).forEach(b=>b.onclick=()=>fin(b.dataset.w));$('#idk',box).onclick=()=>fin('');return;}
 let sel='';box.innerHTML=`<h2>この単語の読み方はどれ？</h2>${tiles(x)}<div class="opts">${opt.map((o,i)=>`<button data-w="${o.w}"><span class="s"><i class="ic"></i>音${i+1}</span></button>`).join('')}</div><button class="act" id="ok" disabled>音を聞いて、えらぶ</button>${idk}`;
 $$('.opts button',box).forEach((b,i)=>b.onclick=()=>{if(shut)return say(b.dataset.w);sel=b.dataset.w;$$('.opts button',box).forEach(c=>c.classList.toggle('sel',c===b));say(sel);const k=$('#ok',box);k.disabled=false;k.textContent=`「音${i+1}」にする`;});
 const fin=w=>{if(shut)return;$$('.opts button',box).forEach(b=>{const o=byWord[b.dataset.w];b.classList.remove('sel');$('.s',b).insertAdjacentHTML('beforeend',`<span class="en" style="font-size:22px">${o.w}</span><span class="sub" style="font-weight:400">${o.m}</span>`);if(o.w===x.w)b.classList.add('good');else if(o.w===w)b.classList.add('bad');});$('#ok',box).remove();$('#idk',box).parentNode.remove();end(w===x.w,w||'わからない');};
 $('#ok',box).onclick=()=>fin(sel);$('#idk',box).onclick=()=>fin('');}
const qName=q=>q.type?`${q.type==='where'?'どこがちがう':POS[q.pos]+'の音'}：${q.a}・${q.b}`:`${q.kind==='ear'?'音→文字':'文字→音'}：${q.x.w}`,qAns=q=>q.type?(q.type==='where'?POS[q.ans]:q.ans?'同じ':'ちがう'):q.x.w;
function why(q,r){if(q.type){return q.type==='where'?`ちがうのは「${POS[q.ans]}の音」です。（${byWord[q.a].m} ／ ${byWord[q.b].m}）`:q.ans?`「${POS[q.pos]}の音」は、同じです。`:`「${POS[q.pos]}の音」がちがいます。`;}
 const b=!r.ok&&byWord[r.given];return `<b class="en">${q.x.w}</b> は「${q.x.m}」。${b?diffText(q.x,b):''}<br>${explain(q.x,b||null)}`;}
// 問題を順に出す。まちがえた問題だけ、おわりにもう一度出す（again）
function run(title,qs,{again=true,stop=null,explainNow=true},fin){const t0=Date.now(),first=[];let list=qs.map((q,i)=>({q,i})),round=0,at=0;
 const next=()=>{if(at>=list.length||stop?.(first)){const miss=again?list.filter(e=>e.miss):[];if(!miss.length||stop?.(first))return done_();list=miss.map(e=>({q:e.q,i:e.i}));round++;at=0;}
  const e=list[at];head(title,round?`もう一回 ${at+1}/${list.length}`:`${at+1}/${list.length}`);page(`${round&&at===0?'<p class="warn">まちがえた問題だけ、もう一回。</p>':''}<div id="q"></div><div id="fb"></div>`,true);
  const q=round&&e.q.x?{...e.q,opt:shuffle(e.q.opt)}:e.q;
  ask(q,$('#q'),r=>{if(!r.ok)e.miss=1;if(!round)first.push({q,...r});at++;const last=at>=list.length;$('#fb').innerHTML=explainNow?`<div class="box ${r.ok?'good':'bad'}" role="status"><b class="h">${r.ok?'せいかい！':r.given==='わからない'?'答えを見ておこう':'ざんねん'}</b><p>${why(q,r)}</p></div><div class="row">${q.type?'<button class="act alt" id="re">もう一回聞く</button>':`<button class="act alt" id="re">お手本を聞く</button>`}<button class="act" id="nx">つぎへ</button></div>`:'<button class="act" id="nx">つぎへ</button>';
   $('#re')&&($('#re').onclick=async()=>{if(q.type){await say(q.a);await wait(300);await say(q.b);}else say(q.x.w);});$('#nx').onclick=next;vis($('#nx'));});};
 const done_=()=>{busy=false;const n=first.filter(r=>r.ok).length;LOG.done({sec:title,ok:n,n:first.length,of:qs.length,ms:Date.now()-t0,wrong:first.filter(r=>!r.ok).map(r=>`${qName(r.q)} を「${r.given}」（正しくは ${qAns(r.q)}）`)});fin(first);};next();}
// ---- はじめの10問チェック ----
function showCheck(){head('はじめの10問チェック');page(`<h2>どこから始めるかを決めます</h2><p>音を聞いて答える問題が、10問まで出ます。2問つづけてまちがえたら、そこで終わりです。</p><p>テストではないので、わからないときは「わからない」をおしてください。</p>${voiceWarn()}<button class="act" id="go">始める</button>`);
 $('#go').onclick=()=>{const qs=CHECK.map(c=>c.type?{...c}:{lv:c.lv,kind:c.k,x:byWord[c.w],opt:shuffle(c.o.map(w=>byWord[w]))});
  run('10問チェック',qs,{again:false,explainNow:false,stop:f=>f.length>1&&!f.at(-1).ok&&!f.at(-2).ok},f=>{const b=f.find(r=>!r.ok),s=b?b.q.lv:9;S.start=Math.min(s,8);S.intro=1;save();
   head('チェックの結果');page(`<h2>${b?`${LN(s)}から始めよう`:'10問ぜんぶ、せいかい！'}</h2><p>${b?`${f.length}問のうち ${f.filter(r=>r.ok).length}問せいかいでした。`:'主な決まりは、もう知っているようです。気になるレベルの「合かくチェック」をためしてみよう。'}</p>${b?`<div class="box"><b class="h">${A[s].name}</b><p>${A[s].lead}</p></div>`:''}<button class="act" id="go">${b?LN(s)+'へ':'ホームへ'}</button><p class="sub" style="margin-top:10px">ほかのレベルも、ホームからいつでもえらべます。</p>`);$('#go').onclick=()=>b?showLevel(s):showHome();});};}
// ---- レベルの画面 ----
const PN={card:['音カード','文字と音'],ear:['耳','聞いてえらぶ'],koe:['口','声に出す']};
function showLevel(l){const L=A[l];head(LN(l));let nx=null;L.sets.forEach((s,i)=>parts(l).forEach(p=>{if(!nx&&!done(l,i,p))nx=[i,p];}));
 page(`<h2>${l?L.name:'耳ならし'}</h2><p>${L.lead}</p>${voiceWarn()}${nx?`<button class="act" id="nx" style="margin-bottom:14px">${L.sets[nx[0]].name.length>14?'':`<span>${L.sets[nx[0]].name}</span> の`}「${PN[nx[1]][0]}」を始める</button>`:''}
 ${L.sets.map((s,i)=>`<div class="set"><h3>${s.name}</h3><div class="row">${parts(l).map(p=>`<button class="st ${done(l,i,p)?'done':''}" data-s="${i}" data-p="${p}">${PN[p][0]}<small>${done(l,i,p)?'おわった':PN[p][1]}</small></button>`).join('')}</div></div>`).join('')}
 <div class="set" style="border-color:var(--ink)"><h3>${LN(l)}の合かくチェック${S.pass[l]?'　<span style="color:var(--ok)">合かく</span>':''}</h3><p class="sub">${l===8?'練習していない単語から8問と、決まりに合わない単語から2問。':l?'練習していない単語から10問。':'新しい組み合わせで10問。'}8問せいかいで合かくです。</p><button class="act ${nx?'alt':''}" id="ck">${S.pass[l]?'もう一回ためす':'合かくチェック'}</button></div>`);
 $('#nx')&&($('#nx').onclick=()=>start(l,...nx));$$('.st').forEach(b=>b.onclick=()=>start(l,+b.dataset.s,b.dataset.p));$('#ck').onclick=()=>showExam(l);}
const start=(l,s,p)=>({card:showCards,ear:showEar,koe:showKoe})[p](l,s);
function finish(l,s,p,html){mark(l,s,p);head(LN(l));const ps=parts(l),i=ps.indexOf(p);let nx=i+1<ps.length?[s,ps[i+1]]:s+1<A[l].sets.length?[s+1,ps[0]]:null;page(`${html}<button class="act" id="nx">${nx?`つぎは「${nx[0]===s?PN[nx[1]][0]:A[l].sets[nx[0]].name}」`:'合かくチェックへ'}</button><p><button class="txt" id="bk">${LN(l)}の画面にもどる</button></p>`);$('#nx').onclick=()=>nx?start(l,...nx):showExam(l);$('#bk').onclick=()=>showLevel(l);}
// ---- 音カードと、文字の入れかえ ----
function showCards(l,s){const st=A[l].sets[s];let i=0;const card=()=>{const g=st.g[i],x=byWord[g[3]]||byWord[g[3].toLowerCase()],e=g[0].includes('_e');head(`${LN(l)}　音カード`,`${i+1}/${st.g.length}`);
  const hit=c=>e?(c===g[0][0]||c==='e'):c===g[0];let used=0;const f=x.ch.map((c,k)=>{const ph=x.ph[k].join('+');if(e)return (ph===g[1]||!x.ph[k].length)?'f':'';if(c===g[0]&&(ph===g[1])&&!used){used=1;return 'f';}return '';});if(!f.includes('f')&&g[0].length>1){const a=x.w.indexOf(g[0]);let p=0;x.ch.forEach((c,k)=>{if(p>=a&&p<a+g[0].length)f[k]='f';p+=c.length;});}
  const wd=tiles(x,k=>f[k]).replace('tiles en','tiles focus en');page(`${st.odd?wd:`<div class="tiles en"><div style="min-width:110px">${g[0].replace('_','<span style="position:static;font-size:inherit">＿</span>')}</div></div>`}<p style="text-align:center;margin:0"><b style="font-size:20px">「${g[2]}」に近い${st.odd?'読み方':'音'}</b></p><div class="box"><p style="margin:0">${g[4]}</p></div>
   ${st.odd?'':`<p class="sub" style="margin:0;text-align:center">この単語の中で聞いてみよう</p>${wd}`}<p style="text-align:center;margin:0 0 8px">${x.m}</p><div class="row"><button class="act alt" id="s">▶ 聞く</button><button class="act" id="nx">${i+1<st.g.length?(st.odd?'つぎの単語':'つぎの音'):st.odd?'おわる':'文字の入れかえへ'}</button></div>${i?`<p><button class="txt" id="pv">${st.odd?'前の単語':'前の音'}</button></p>`:''}`,false);
  $('#s').onclick=()=>say(x.w,.7);say(x.w,.7);$('#nx').onclick=()=>{i++;i<st.g.length?card():showSwap(l,s);};$('#pv')&&($('#pv').onclick=()=>{i--;card();});};card();}
function showSwap(l,s){const st=A[l].sets[s];if(st.odd)return finish(l,s,'card',`<h2>音カードがおわりました</h2><p>ここで見た単語は、この${st.w.length}こです。</p><div class="words">${st.w.map(x=>`<span>${x.w}</span>`).join('')}</div>`);
 const cnt=x=>{const z=swaps(x,l);return z.at.filter(a=>a.length).length+(z.e?1:0);};let x=[...st.w].sort((a,b)=>cnt(b)-cnt(a))[0];if(l===5)x=st.w[0];const seen=new Set([x.w]),turn={};
 const draw=(sp=true)=>{const z=swaps(x,l);head(`${LN(l)}　文字の入れかえ`);page(`<h2>文字を1つかえると、別の単語</h2><p class="sub" style="margin:0">▲▼のついた札をおすと、文字が入れかわります。</p>
  <div class="tiles en n${x.ch.length}" id="tl">${x.ch.map((c,i)=>z.at[i].length?`<button class="sw ${x.ph[i].length?'':'mute'}" data-i="${i}" aria-label="${c} をかえる">${c}</button>`:`<div class="${x.ph[i].length?'':'mute'}">${c}</div>`).join('')}</div><p style="text-align:center;margin:0;min-height:28px"><b>${x.m}</b></p>
  <label class="sub" for="sl">左から右へ、ゆっくり動かしながら読む</label><input type="range" id="sl" min="0" max="100" value="0" step="1">
  ${z.e?`<button class="act alt" id="e" style="margin:6px 0">おわりの e を${z.e==='off'?'はずす':'つける'}</button>`:''}<div class="row" style="margin-top:6px"><button class="act alt" id="s">▶ 聞く</button><button class="act" id="nx">おわる</button></div><p class="sub" style="margin:10px 0 0">作った単語 ${seen.size}こ</p><div class="words">${[...seen].map(w=>`<span>${w}</span>`).join('')}</div>`);
  if(sp)say(x.w);const go=y=>{x=y;seen.add(y.w);draw();};$$('#tl .sw').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,c=z.at[i],un=c.filter(y=>!seen.has(y.w));const k=x.ch.map((v,j)=>j===i?'*':v).join('-');turn[k]=(turn[k]??-1)+1;go(un[0]||c[turn[k]%c.length]);});
  $('#e')&&($('#e').onclick=()=>go(z.to));$('#s').onclick=()=>say(x.w);const sl=$('#sl'),T_=[...$('#tl').children];let sp1=false;sl.oninput=()=>{const v=+sl.value,k=v>=100?T_.length-1:Math.floor(v/100*T_.length);T_.forEach((t,i)=>t.classList.toggle('on',v>0&&i===k&&v<100));if(v>=97&&!sp1){sp1=true;say(x.w);}if(v<60)sp1=false;};
  $('#nx').onclick=()=>finish(l,s,'card',`<h2>音カードがおわりました</h2><p>${st.name} の音が出せるようになったか、つぎは耳でたしかめます。</p>`);};draw();}
// ---- 耳 ----
function showEar(l,s){const st=A[l].sets[s];const qs=l===0?shuffle(st.q).map(([a,b,v])=>({type:st.type,a,b,ans:v,pos:st.pos})):quiz(st.w,l,Math.min(10,st.w.length));
 run(`${LN(l)} ${l?st.name.length>12?'耳':st.name:st.name}`,qs,{},f=>{const n=f.filter(r=>r.ok).length;finish(l,s,'ear',`<h2>${f.length}問のうち ${n}問せいかい</h2>${l?result(f):''}<p>${n===f.length?'ぜんぶ1回でせいかいです。':'まちがえた問題も、さいごはぜんぶ答えられました。'}</p>`);});}
const result=f=>`<div class="words">${f.map(r=>`<span class="${r.ok?'good':'bad'}">${r.q.x?r.q.x.w:''}</span>`).join('')}</div>`;
// ---- 合かくチェック ----
function showExam(l){const L=A[l];head(`${LN(l)} 合かくチェック`);page(`<h2>合かくチェック</h2><p>10問のうち、8問せいかいで合かくです。${l?'練習では出ていない単語なので、音の決まりを使って読みます。':''}</p>${l===8?'<p class="sub">決まりに合わない単語だけは、練習した単語から2問出ます。</p>':''}<button class="act" id="go">始める</button><p><button class="txt" id="bk">${LN(l)}の画面にもどる</button></p>`);$('#bk').onclick=()=>showLevel(l);
 $('#go').onclick=()=>{let qs;if(!l)qs=shuffle(PREP.test);else{const kinds=['read','ear','read','ear','read'];qs=quiz(L.test,l,l===8?8:10,Math.random,kinds);if(l===8)qs=shuffle([...qs,...quiz(L.sets.filter(s=>s.odd).flatMap(s=>s.w),8,2)]);}
  run(`${LN(l)} 合かくチェック`,qs,{again:false},f=>{const n=f.filter(r=>r.ok).length,ok=n>=8;if(ok){S.pass[l]=1;if(S.start==null)S.start=l;save();}head(LN(l));
   const miss=f.filter(r=>!r.ok);page(`<h2>${ok?`${LN(l)} 合かく！`:'あと少し'}</h2><p>10問のうち <b>${n}問</b> せいかいでした。${ok?'':'8問で合かくです。'}</p>${l?result(f):''}${miss.length?`<div class="box"><b class="h">見なおす所</b>${miss.map(r=>`<p>${why(r.q,r)}</p>`).join('')}</div>`:''}
    ${l&&ok?'<div class="set"><h3>声でもためす</h3><p class="sub">はじめて見る単語を4つ、お手本を聞かずに読んでみよう。点数には入りません。</p><button class="act alt" id="vo">声で読む</button></div>':''}<button class="act" id="nx">${ok?(l<8?LN(l+1)+'へ':'ホームへ'):LN(l)+'の画面にもどる'}</button>${ok?`<p><button class="txt" id="bk">${LN(l)}の画面にもどる</button></p>`:''}`);
   $('#nx').onclick=()=>ok?(l<8?showLevel(l+1):showHome()):showLevel(l);$('#bk')&&($('#bk').onclick=()=>showLevel(l));$('#vo')&&($('#vo').onclick=()=>koe(l,-1,shuffle(f.filter(r=>L.test.includes(r.q.x)).map(r=>r.q.x)).slice(0,4)));});};}
// ---- 口 ----
let K_=null,noModel=false;const canMic=()=>!!navigator.mediaDevices?.getUserMedia;
function showKoe(l,s){const st=A[l].sets[s];koe(l,s,st.w.map(x=>aim(x,st)));}
async function koe(l,s,words){const back=()=>s<0?showLevel(l):finish(l,s,'koe','<h2>口の練習がおわりました</h2><p>つぎの練習へ進みましょう。</p>');
 if(!canMic()){head(`${LN(l)}　口`);page(`<h2>マイクが使えません</h2><p>このブラウザでは、声の練習ができません。お手本のあとにつづけて、声に出して読んでみましょう。</p><div class="opts">${words.map(x=>`<button data-w="${x.w}"><span class="s"><i class="ic"></i><span class="en">${x.w}</span></span></button>`).join('')}</div><button class="act" id="nx">おわる</button>`);$$('[data-w]').forEach(b=>b.onclick=()=>say(b.dataset.w));$('#nx').onclick=back;return;}
 if(!K_&&!noModel&&words.some(x=>voiceMode(x)==='judge')){head(`${LN(l)}　口`);const cr=mic.crashed();page(`<h2>声を調べるじゅんび</h2>${cr?'<p class="warn">前に読みこんだとき、とちゅうで止まったようです。このスマホやパソコンでは「聞きくらべ」のほうが安心です。</p>':''}<p>声を調べる部品（約85MB）を読みこみます。1回読みこめば、つぎからは早くなります。<b>Wi-Fi のある所で</b>おしてください。</p><p class="sub">声はこのスマホやパソコンの中だけで調べます。外には送らず、残しません。</p><div id="meter"><i></i></div><p id="ld" class="sub" role="status"></p><button class="act ${cr?'alt':''}" id="go">読みこむ</button><p></p><button class="act ${cr?'':'alt'}" id="no">読みこまずに、聞きくらべでやる</button>`);
  const g=gen;const r=await new Promise(res=>{$('#no').onclick=()=>res('no');$('#go').onclick=async()=>{$('#go').disabled=$('#no').disabled=true;const p=n=>{if(g!==gen)return;$('#meter i').style.width=n+'%';$('#ld').textContent=n<100?`読みこんでいます　${n}%`:'組み立てています。少し待ってください';};p(0);try{K_=await mic.loadKoe(p);res('ok');}catch(e){console.warn(e);res('err');}};});
  if(g!==gen)return;if(r!=='ok'){if(r==='err'){noModel=true;page('<h2>読みこめませんでした</h2><p>今日は「聞きくらべ」で練習しましょう。お手本と自分の声を、つづけて聞きます。</p><button class="act" id="go">聞きくらべで始める</button>');await new Promise(res=>$('#go').onclick=res);}else mic.forgive();}}
 let list=[...words],round=0;const res=new Map(),t0=Date.now(),wrong=[];
 const loop=async i=>{if(i>=list.length)return end();const x=list[i],jd=K_&&voiceMode(x)==='judge';let tries=0,last=null,working=false;head(`${LN(l)}　口`,`${i+1}/${list.length}`);
  page(`${jd?`<div class="seg"><button data-m="easy">ふつう<small>習う音が合っていれば合かく</small></button><button data-m="hard">ハード<small>3回のうち1回、ぜんぶ合えば合かく</small></button></div>`:''}<div id="tl">${tiles(x)}</div><p style="text-align:center;margin:0 0 6px" id="mean" class="sub">&nbsp;</p><div class="row"><button class="act alt" id="s">▶ お手本</button><button class="act" id="rec">言ってみる</button></div><div id="meter"><i></i></div><div class="box" id="msg" role="status"></div><div id="ex"></div><button class="act alt" id="nx">${i+1<list.length?'つぎの単語':'おわる'}</button>`,true);
  const g=gen,msg=(h,t='',c='')=>{const b=$('#msg');b.className='box '+c;b.innerHTML=`<b class="h">${h}</b>${t?`<p>${t}</p>`:''}`;};const setM=()=>$$('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.mode));setM();
  $$('.seg button').forEach(b=>b.onclick=()=>{if(working)return;S.mode=b.dataset.m;save();setM();tries=0;$('#tl').innerHTML=tiles(x);$('#ex').innerHTML='';intro();});
  const intro=()=>msg(s<0?'お手本を聞かずに読んでみよう':'「言ってみる」をおして、1回読もう',jd?'言いおわると、自動で止まります。':'この音は、機械ではまだ正しく調べられません。お手本と自分の声を、耳でくらべます。');intro();
  $('#s').onclick=()=>{if(!working)say(x.w);};$('#nx').onclick=()=>{if(!working)loop(i+1);};
  const setR=v=>{const o=res.get(x.w);if(v||o==null)res.set(x.w,v);};
  $('#rec').onclick=async()=>{if(working)return;working=true;T?.cancel();const B=$('#rec');B.classList.add('rec');B.textContent='聞いています';B.disabled=true;$('#nx').disabled=$('#s').disabled=true;$('#tl').innerHTML=tiles(x);$('#ex').innerHTML='';msg('どうぞ',`<b class="en">${x.w}</b> と言ってください。`);
   try{const {buf,x:w}=await mic.record(v=>{if(g===gen)$('#meter i').style.width=v*100+'%';});if(g!==gen)return;B.textContent='調べています';await wait(40);const y=mic.trim(w);
    if(!y)msg('声が聞き取れませんでした','もう少し大きな声で、もう一回。');
    else{last=mic.cut(buf,y.range);const gain=Math.min(8,.6/Math.max(.05,y.peak));if(jd){const r=judge(K_,await K_.logp(y),x,S.mode);if(g!==gen)return;tries++;show(r,gain);}else await compare(gain);}
   }catch(e){if(g!==gen)return;console.warn(e);const n=e.name==='NotAllowedError'||e.name==='NotFoundError';msg(n?'マイクが使えません':'うまく録音できませんでした',n?'おうちの人といっしょに、ブラウザの「せってい」で、このページのマイクを使えるようにしてください。':'もう一回おしてみてください。');}
   if(g!==gen)return;working=false;B.classList.remove('rec');B.textContent='もう一回言う';B.disabled=$('#nx').disabled=$('#s').disabled=false;vis($('#nx'));};
  const mine=()=>'<button class="txt" id="my">自分の声を聞く</button>';
  const compare=async gain=>{$('#mean').textContent=x.m;msg('お手本 → 自分の声','つづけて流します。');$('#ex').innerHTML='';await say(x.w);await wait(250);if(g!==gen)return;await mic.play(last,gain);await wait(250);if(g!==gen)return;const cd=cardOf(x,x.focus>=0?x.focus:0);
   msg('にていましたか？',cd?`<b class="en">${cd[0].replace('_e','＿e')}</b>：${cd[4]}`:'');$('#ex').innerHTML=`<div class="row" style="margin-bottom:8px"><button class="act alt" id="y">にていた</button><button class="act alt" id="n">もう少し</button></div><p style="margin:0"><button class="txt" id="ag">もう一回、続けて聞く</button></p>`;$('#ag').onclick=()=>compare(gain);$('#y').onclick=()=>{setR(true);msg('いいね','つぎの単語へ進もう。','good');$('#ex').innerHTML='';};$('#n').onclick=()=>{setR(false);msg('お手本をもう一回聞いて、まねしてみよう',cd?cd[4]:'');$('#ex').innerHTML='';};};
  const show=(r,gain)=>{$('#mean').textContent=x.m;
   if(r.far)msg('ちがう言葉に聞こえました',`<b class="en">${x.w}</b> をもう一回言ってみよう。`,'bad');
   else{$('#tl').innerHTML=tiles(x,k=>r.st[k]==='ok'?'good':r.st[k]==='ng'?'bad':r.st[k]==='own'?'own':'');const b=r.bad,own=r.st.includes('own')?'<br>グレーの札の音は、機械では調べられません。お手本と聞きくらべてください。':'';
    const tip=b?`${b.text}<br>コツ：${TIP[b.p]||''}`:'';setR(r.ok);
    if(r.perfect)msg('かんぺき！',`<b class="en">${x.w}</b> に聞こえました。${own}`,'good');else if(r.ok)msg('合かく！',tip+own,'good');else{const h=S.mode==='hard',o=h&&tries>=3;msg(h?(o?'3回おわり':`おしい！　あと${3-tries}回`):'おしい！',tip+own+(o?'<br>つぎの単語へ進んでも、もう一回ためしてもだいじょうぶです。':''),'bad');if(o)tries=0;}
    if(!r.ok&&b)wrong.push(`口（${S.mode==='hard'?'ハード':'ふつう'}）：${x.w} の ${b.ch} が ${b.short}`);}
   $('#ex').innerHTML=`<p style="margin:0 0 6px">${mine()}</p>${S.adult?`<div class="set"><p class="sub">耳で聞いた感じと、合っていましたか？（聞こえた音：${r.heard||'なし'}）</p><div class="row"><button class="st" data-f="1">合っていた</button><button class="st" data-f="0">ちがう</button></div></div>`:''}`;
   $('#my').onclick=()=>mic.play(last,gain);$$('[data-f]').forEach(b=>b.onclick=()=>{S.fb.push({w:x.w,mode:S.mode,ok:r.ok,far:!!r.far,st:(r.st||[]).join(','),heard:r.heard,m:r.log,fb:+b.dataset.f});S.fb=S.fb.slice(-300);save();b.closest('.set').innerHTML='<p class="sub" style="margin:0">記録しました。「おうちの方・先生へ」からコピーできます。</p>';});};
 };
 const end=()=>{busy=false;const ok=words.filter(x=>res.get(x.w)),ng=words.filter(x=>!res.get(x.w));LOG.done({sec:`${LN(l)} 口${s<0?'（はじめて見る単語）':'：'+A[l].sets[s].name}`,ok:ok.length,n:res.size,of:words.length,ms:Date.now()-t0,wrong});
  const h=`<h2>${words.length}この単語のうち ${ok.length}こ できた</h2><div class="words">${words.map(x=>`<span class="${res.get(x.w)?'good':''}">${x.w}</span>`).join('')}</div>`;if(s>=0)mark(l,s,'koe');
  if(ng.length){head(`${LN(l)}　口`);page(`${h}<p>機械の聞きまちがいもあります。気にしすぎなくてだいじょうぶ。</p><button class="act alt" id="ag" style="margin-bottom:10px">のこりの ${ng.length}こを、もう一回</button><button class="act" id="nx">つぎへ進む</button>`);$('#ag').onclick=()=>{list=ng;round++;loop(0);};$('#nx').onclick=back;}
  else s<0?(head(LN(l)),page(h+'<button class="act" id="nx">つぎへ進む</button>'),$('#nx').onclick=()=>l<8?showLevel(l+1):showHome()):finish(l,s,'koe',h);};loop(0);}
// ---- おうちの方・先生へ ----
function showAdult(){head('おうちの方・先生へ');page(`<h2>このアプリについて</h2><p>小学4〜6年生が、はじめて見る英単語を「文字と音の決まり」で読めるようになるためのアプリです。じゅんびとレベル1〜8で、主な決まりをひと通り練習します。1回5〜10分が目安です。</p>
 <details open><summary>声のあつかい</summary><p>声は、この端末の中だけで調べます。外には送らず、保存もしません。</p><p>お手本の声は、ブラウザの読み上げです。端末によって声がちがいます。</p>${LOG.on?'<p>先生から受け取った専用リンクで開いているので、答えの記録（問題・答え・時間）だけを先生に送ります。声と名前は送りません。</p>':'<p>答えの記録も、この端末の中だけに残ります。</p>'}</details>
 <details><summary>声の判定は、どのくらい当たるか</summary><div id="acc"></div></details>
 <details><summary>判定を耳で確かめる（先生用）</summary><p>オンにすると、声の判定のあとに「合っていた／ちがう」のボタンが出ます。</p><button class="act alt" id="ad">${S.adult?'オフにする（今はオン）':'オンにする'}</button><p></p>${S.fb.length?`<p>記録 ${S.fb.length}回のうち、合っていたのは ${S.fb.filter(f=>f.fb).length}回です。</p><button class="act alt" id="cp">記録をコピー</button>`:''}</details>
 <details><summary>記録を消して、はじめから</summary><p>この端末に残っている、進み具合と合かくの印を消します。</p><button class="act alt" id="rs">消す</button></details>
 <details><summary>使っている部品とライセンス</summary><p class="sub">聞き取りモデル：<a href="https://huggingface.co/anyspeech/zipa-small-crctc-500k">anyspeech/zipa-small-crctc-500k</a>（anyspeech・<a href="https://creativecommons.org/licenses/by/4.0/deed.ja">CC BY 4.0</a>。変えずに使っています）<br>動かす部品：<a href="https://github.com/microsoft/onnxruntime">ONNX Runtime Web</a>（Microsoft・MIT License）<br>レベルの順番：イギリス教育省「Letters and Sounds」（2007年）を土台に、日本の小学生向けに一部を入れかえました。</p></details>`);
 import('./judge.mjs').then(j=>{const a=$('#acc');if(a)a.innerHTML=j.ACC;});$('#ad').onclick=()=>{S.adult=S.adult?0:1;save();showAdult();$$('details')[2].open=true;};$('#cp')&&($('#cp').onclick=async()=>{const t=S.fb.map(f=>`${f.w}\t${f.mode==='hard'?'ハード':'ふつう'}\t${f.far?'ちがう言葉':f.ok?'合かく':'おしい'}\t${f.st}\t聞こえた:${f.heard}\t${f.m||''}\t${f.fb?'合っていた':'判定ちがい'}`).join('\n');try{await navigator.clipboard.writeText(t);$('#cp').textContent='コピーしました';}catch{$('#cp').insertAdjacentHTML('afterend',`<textarea style="width:100%;height:120px">${t}</textarea>`);}});
 $('#rs').onclick=()=>{const d=$('#dlg');d.innerHTML='<p><b>進み具合をぜんぶ消しますか？</b></p><div class="row"><button class="act alt" id="dn">やめる</button><button class="act" id="dy">消す</button></div>';d.showModal();$('#dn').onclick=()=>d.close();$('#dy').onclick=()=>{d.close();S={set:{},pass:{},start:null,intro:0,mode:'easy',adult:0,fb:[]};save();showHome();};};}
window.__t={A,showLevel,showExam,koe,byWord,voiceMode,get K(){return K_},set K(v){K_=v},S:()=>S};
showHome();if(hasVoice===null)setTimeout(()=>{pick();if(hasVoice===null&&!/Android/i.test(navigator.userAgent))hasVoice=false;if(hasVoice===false&&$('.lv'))showHome();},3000);
