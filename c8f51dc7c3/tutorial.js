// ===== はじめに：エリー先生の伴走チュートリアル =====
// 2026-12-02 まっさん「使い方という形ではなく、単語の覚え方と、リスニングも同時にできるメリットの強調。伴走という形で使い方も教えて」
// ・操作説明の画面は作らない。例の語 delivery（単語リストにない語）を①〜⑤で1回いっしょに覚えながら、覚え方と画面の使い方を伝える。
// ・⑤の音は、セット1の会話1の2つ目の発言（audio/w0_1_s2.mp3：I'm very sorry. Our delivery trucks have had some problems this week.）だけを使う。
//   この文には、セット1の書き取りの語（ordered・promised）も、4択の答えの決め手（最後の発言）も入っていない。
// ・クイズは答えないと先へ進めない。途中で閉じたら、次に開いたときはその手から。初めて開いたときに自動で出す。
// ・本物の記録（DB の done・weak・tests）には触らない（速さの切りかえ DB.rate だけは本物と同じ設定を使う）。
(function(){
const TKEY='eikenPre2Tango_tut';let tmem=null;
function tload(){try{const s=localStorage.getItem(TKEY);if(s)return JSON.parse(s)}catch(e){}return tmem||{}}
function tsave(o){tmem=o;try{localStorage.setItem(TKEY,JSON.stringify(o))}catch(e){}}

const css=`
#tut{position:fixed;inset:0;z-index:30;display:flex;flex-direction:column;background:var(--bg)}
#tut.real{background:transparent}
#tut .ttop{background:#5b3596;color:#fff;display:flex;align-items:center;gap:8px;padding:9px 12px;flex:0 0 auto;position:relative;z-index:3}
#tut .ttop b{flex:1;font-size:15px;line-height:1.3}
#tut .ttop .tp{font-size:12px;opacity:.9;white-space:nowrap}
#tut .tbtn{background:#fff;color:#5b3596;border:none;border-radius:8px;padding:6px 10px;font-weight:bold;font-size:13px;font-family:inherit;cursor:pointer;white-space:nowrap}
#tut .tbar{display:flex;gap:2px;padding:0 12px 6px;background:#5b3596;position:relative;z-index:3}
#tut .tbar i{flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.3)}#tut .tbar i.on{background:#ffcc33}
#tut .tstage{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;position:relative}
#tut.real .tstage{visibility:hidden}
#tut .tstage .wrap{padding-bottom:var(--cb,280px)}
#tut .tcoach{position:fixed;left:0;right:0;bottom:0;z-index:4;display:flex;justify-content:center;padding:0 8px 8px;pointer-events:none}
#tut .tbox{pointer-events:auto;max-width:620px;width:100%;background:#fff;border-radius:14px;box-shadow:0 -2px 18px rgba(36,51,61,.28);border:2px solid #5b3596;padding:10px 12px;max-height:calc(48vh / var(--z,1));overflow-y:auto;-webkit-overflow-scrolling:touch}
#tut .thead{display:flex;gap:8px;align-items:center}
#tut .thead img{width:42px;height:42px;border-radius:50%;object-fit:cover;flex:0 0 auto;border:2px solid #efe6fb}
#tut .thead .nm{font-size:11px;color:#5b3596;font-weight:bold}
#tut .thead h3{font-size:15px;line-height:1.35;word-break:break-word}
#tut .tmsg{font-size:14px;line-height:1.7;margin-top:6px;word-break:break-word}
#tut .tmsg b,#tut .tfb b{color:#5b3596}
#tut .tq{margin-top:8px;background:#f6f1fd;border-radius:10px;padding:8px}
#tut .tq .qq{font-weight:bold;font-size:14px;margin-bottom:6px;line-height:1.5}
#tut .tq .choices{gap:6px}
#tut .ch{font-size:15px;padding:10px 11px}
#tut .tfb{margin-top:6px;font-size:13.5px;line-height:1.65;border-radius:8px;padding:7px 9px}
#tut .tfb.good{background:#e8f6ec;border:1px solid var(--ok)}#tut .tfb.bad{background:#fcebe9;border:1px solid var(--ng)}
#tut .tnav{display:flex;gap:8px;margin-top:8px}
#tut .tnav .btn{margin-top:0;padding:11px 6px}
#tut .tnav .bk{flex:0 0 30%}
#tut .tnav .nx{flex:1}
#tut .mock-dis{opacity:.55;pointer-events:none}
#tut .tgoal{background:#fff8e6;border-radius:10px;padding:10px 12px;margin-top:10px;line-height:1.7;font-size:15px}
#tut .tgoal ul{padding-left:1.2em}
#tut .tflow div{display:flex;gap:8px;align-items:flex-start;padding:7px 0;border-bottom:1px solid #edf2f6;line-height:1.5;font-size:14.5px}
#tut .tflow .stg{flex:0 0 74px;font-size:12px}
#tut .tflow .stg.lis{background:#5b3596;color:#fff}
#tut .tvs{display:grid;gap:8px;margin-top:8px}
#tut .tvs div{border-radius:10px;padding:10px 12px;line-height:1.65;font-size:14.5px}
#tut .tvs .ng{background:#fcebe9}#tut .tvs .ok{background:#e8f6ec}
#tut .hide{color:transparent;background:#e3e9ee;border-radius:4px}
#tut .inst ol{padding-left:1.3em;line-height:1.8}
#tut .himg{display:block;width:100%;max-width:300px;aspect-ratio:408/384;object-fit:cover;margin:0 auto 6px;border-radius:12px}
#tut .ainote{font-size:11px;color:var(--sub);text-align:center;margin-top:2px}
.tring{position:fixed;z-index:2;border-radius:12px;pointer-events:none;display:none;box-shadow:0 0 0 4px #ffcc33,0 0 0 9999px rgba(20,28,40,.42);animation:tpulse 1.4s ease-in-out infinite}
@keyframes tpulse{50%{box-shadow:0 0 0 7px #ffcc33,0 0 0 9999px rgba(20,28,40,.42)}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

// ---- 小道具（アプリ本体の関数・クラスを使う） ----
const STG5=['であう','意味','つづり','本番の形','聞きとり'];
function bar(on){return `<div class="stages">${STG5.map((s,k)=>`<div class="stg${k===on?' on':k<on?' done':''}">${k+1} ${s}</div>`).join('')}</div>`}
function cnt(l){return `<div class="count"><span>${l}</span><span>例の語</span></div>`}
const SENT='w0_1_s2'; // I'm very sorry. Our delivery trucks have had some problems this week.
let T={i:0,passed:{},open:false,tries:0,played:false};
const FACE='img/ellie-face.jpg';

// ---- 手順（t＝見出し・m＝エリー先生のことば・s＝画面・ring＝光らせる所・q＝クイズ・act＝画面の上で答える） ----
const STEPS=[
{t:'こんにちは、エリーです！',
 m:'このアプリは、ただの単語帳ではありません。<b>覚えた単語が、英検の会話の中で聞きとれる</b>ところまで、いっしょに練習します。まずは例の語を1つ、いっしょに覚えてみよう。',
 s:()=>`<div class="card"><img class="himg" src="img/ellie-hi.jpg" alt="エリー先生"><div class="tgoal" id="tg">🎯 <b>この「はじめに」のゴール</b><ul><li>単語が<b>長く残る覚え方</b>を知る</li><li>単語の練習が、<b>そのままリスニングの練習になる</b>しくみを体験する</li></ul></div><p class="note">例の語 <b>delivery</b> を1つ、①〜⑤でいっしょに覚えながら進みます（5分くらい）。</p><div class="ainote">※エリー先生はAIで作ったキャラクターです</div></div>`,
 ring:'#tg'},
{t:'覚え方のコツ：何回も「思い出す」',
 m:'単語は、1回で覚えるものではありません。<b>ちがう形で何回も思い出す</b>ほど、忘れにくくなります。このアプリでは、1つの語に①〜⑤の<b>5回</b>出会います。',
 s:()=>`<div class="card"><h2>1つの語に、5回ちがう形で出会う</h2><div class="tflow" id="tf">
 <div><span class="stg on">① であう</span><span>見て・聞いて、意味と例文を知る</span></div>
 <div><span class="stg on">② 意味</span><span>英語を見て、意味を思い出す</span></div>
 <div><span class="stg on">③ つづり</span><span>日本語を見て、英語を書く</span></div>
 <div><span class="stg on">④ 本番の形</span><span>例文の（　）に入る語をえらぶ（大問1の形）</span></div>
 <div><span class="stg lis">⑤ 聞きとり</span><span>会話の中で聞きとって、書き取る（リスニング第2部の形）</span></div></div></div>`,
 ring:'#tf',
 q:{q:'記憶に残りやすいのは、どっち？',o:['単語帳を5回ながめる','5回、自分で思い出してみる（答える）'],a:1,
  ok:'そのとおり！ 見るだけより、<b>思い出そうとする</b>ほうが残ります。だから②〜⑤は、ぜんぶ自分で答える形になっています。',
  ng:['ながめるだけだと「見たことある」止まりになりがち。もう一度えらんでみよう。']}},
{t:'①であう：目と耳で知る',
 m:'🔊 を押して<b>音を聞き、まねして声に出そう</b>。目だけで覚えた語は、会話で聞いても気づけません。例文で、どんな場面で使う語かもつかみます。<br><span class="muted">（セットの①では、カードを開くと音が自動で流れます）</span>',
 s:()=>`${bar(0)}${cnt('例の語')}<div class="card" id="tc1"><div class="word">delivery<button class="spk" id="tspk" onclick="say('delivery')">🔊</button></div><div class="pos">名詞</div><div class="ja">配達</div><div class="ex">Free <b>delivery</b> is available for orders over 3,000 yen.<div class="exj">3,000円以上の注文は、配達が無料です。</div></div><div class="tip">💡 deliver（配達する）の名詞の形</div><div class="row mock-dis"><button class="btn b-sub">知ってた</button><button class="btn b-main">覚える</button></div></div>`,
 ring:'#tc1'},
{t:'②意味：英語 → 意味を思い出す',
 m:'英語を見て、意味を<b>思い出す</b>練習。「見たことある」を「分かる」に変える段階です。上の4つからえらんでみよう。',
 s:()=>`${bar(1)}${cnt('例の語')}<div class="card"><div class="center muted">意味をえらぼう</div><div class="word">delivery<button class="spk" onclick="say('delivery')">🔊</button></div><div class="choices" id="tch">${['出発','料金','配達','天気'].map((o,k)=>`<button class="ch" data-k="${k}" onclick="tutAct(${k})">${o}</button>`).join('')}</div><div id="tfb"></div></div>`,
 ring:'#tch',act:{a:2,ok:'⭕ 正解！ delivery＝配達。',ng:'❌ ①の例文 Free <b>delivery</b> is available… を思い出そう。もう一度！'}},
{t:'③つづり：意味 → 英語を書く',
 m:'日本語を見て、英語を自分で打つ。<b>いちばん頭を使う段階なので、いちばん深く残ります</b>。まちがえても大丈夫。打ってみよう。',
 s:()=>`${bar(2)}${cnt('例の語')}<div class="card"><div class="center muted">日本語を見て英語を打とう</div><div class="ja">配達</div><div class="pos">名詞</div><div class="boxes" id="tbx">${'＿ '.repeat(8).trim()}</div><div class="center muted">（8文字）</div><input class="sp" id="tsp" type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" placeholder="ここに英語で" onkeydown="if(event.key==='Enter'){event.preventDefault();event.stopPropagation();tutSpell()}"><div class="row"><button class="btn b-sub" onclick="tutHint()">ヒント</button><button class="btn b-main" onclick="tutSpell()">こたえる</button></div><div id="tfb"></div></div>`,
 ring:'#tsp',act:{spell:'delivery'}},
{t:'④本番の形：文の中で使う',
 m:'英検の大問1と同じ、例文の（　）に入る語をえらぶ形。①で見た例文が、今度は（　）になって出ます。意味が分かるだけでなく、<b>文の中で使えるか</b>を確かめます。',
 s:()=>`${bar(3)}${cnt('例の語')}<div class="card"><div class="center muted">（　）に入るものをえらぼう</div><div class="qtext">Free <span class="blank">　　</span> is available for orders over 3,000 yen.</div><div class="choices" id="tch">${['weather','history','furniture','delivery'].map((o,k)=>`<button class="ch" data-k="${k}" onclick="tutAct(${k})">${o}</button>`).join('')}</div><div id="tfb"></div></div>`,
 ring:'#tch',act:{a:3,ok:'⭕ 正解！ 3,000円以上の注文は、<b>配達</b>が無料です。',ng:'❌ 「注文が3,000円以上なら無料になる（　）」。お店が無料にするものは？ もう一度！'}},
{t:'⑤聞きとり：ここがいちばんの強み',
 m:'⑤では、その日に覚えた語のうち4〜6語が、<b>英検の本番リスニング第2部と同じ形の会話</b>（2人のやりとり→質問→4択）の中で流れます。<b>単語の練習が、そのままリスニングの練習</b>になります。',
 s:()=>`${bar(4)}<div class="card" id="tlis"><div class="center muted">🎧 会話（本番の第2部の形）</div><div class="scr">${[['W','女性'],['M','男性'],['W','女性'],['M','男性']].map((w,k)=>`<div class="ln${k===1?' cur':''}"><span class="who ${w[0]}">${w[1]}</span><div class="tx">${k===1?'<span class="hide">I\'m very sorry. Our</span> <b>delivery</b> <span class="hide">trucks have had some problems.</span>':'<span class="hide">'+'xxxx '.repeat(5)+'</span>'}</div></div>`).join('')}</div><div class="qbox">❓ 質問 → 4つの答えからえらぶ</div><p class="note">会話は2問。1問ごとに、会話の中の「その日の語」を書き取ります。</p></div>`,
 ring:'#tlis',
 q:{q:'⑤の会話には、どんな語が出てくる？',o:['その日に①〜④で覚えた語','まだ習っていない、むずかしい語','日本語の単語'],a:0,
  ok:'そう！ 覚えたての語が会話で聞こえると「あ、分かる！」となります。<b>覚えた日に、耳でもつかまえる</b>。これがリスニングの自信になります。',
  ng:['⑤は、その日の練習の仕上げ。出てくるのは…？ もう一度えらんでみよう。','⑤は英語の会話です。もう一度えらんでみよう。']}},
{t:'やってみよう：聞きとれるかな？',
 m:'▶ を押して、会話の中の1文を聞こう。さっき覚えた語が入っています。聞こえた語をえらんでね。',
 s:()=>`${bar(4)}${rateBar()}<div class="card"><button class="play" id="tpl" onclick="tutPlay()">▶ 会話の1文を聞く</button><div class="lmsg" id="tlm"></div><div class="center muted" style="margin-bottom:6px">今の文で聞こえた語は？</div><div class="choices" id="tch">${['discovery','delivery','library','dinner'].map((o,k)=>`<button class="ch" data-k="${k}" onclick="tutAct(${k})">${o}</button>`).join('')}</div><div id="tfb"></div></div>`,
 ring:'#tpl',act:{a:1,listen:true,ok:'⭕ 正解！ 覚えたばかりの <b>delivery</b> が、会話の中で聞きとれました 🎉',ng:'❌ もう一度 ▶ で聞いてみよう。さっき覚えた語は…？'}},
{t:'書き取り：耳 → つづり',
 m:'聞きとれたら、その語を書き取ります。<b>耳で聞いた音を、つづりに結びつける</b>練習。聞きとれないときは ▶ で、<b>その文だけ何回でも</b>聞き直せます。',
 s:()=>`${bar(4)}${rateBar()}<div class="card"><div class="center muted">✍ 書き取り：（1）に入る語を聞きとって打とう</div><div class="ja" style="font-size:16px">ヒント：配達</div><button class="play" onclick="playA('${SENT}')">▶ （1）のある文を聞く</button><div class="scr"><div class="ln cur"><span class="who M">男性</span><div class="tx">I'm very sorry. Our <span class="dk" id="tdk">（1 ✍）</span> trucks have had some problems this week.</div></div></div><input class="sp" id="tsp" type="text" style="margin-top:12px" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" placeholder="（1）に入る英語" onkeydown="if(event.key==='Enter'){event.preventDefault();event.stopPropagation();tutSpell()}"><div class="note center">※ 1語。聞こえた形のまま（過去形・-s などもそのまま）</div><div class="row"><button class="btn b-main" onclick="tutSpell()">こたえる</button></div><div id="tfb"></div></div>`,
 ring:'#tsp',act:{spell:'delivery',dict:true}},
{t:'速さを変えて、何回でも',
 m:'最後に、会話の文と訳を見ながら、<b>1文ずつ</b>聞き直せます。速さは <b>🐢ゆっくり／本番くらい／はやい</b> の3つ。最初は「本番くらい」から。',
 s:()=>`${bar(4)}${rateBar()}<div class="card"><div class="center muted">📖 解説：一文ずつ ▶ で聞き直せる</div><div class="scr"><div class="ln cur"><span class="who M">男性</span><div class="tx">I'm very sorry. Our <b>delivery</b> trucks have had some problems this week.<div class="jj">大変申し訳ございません。今週は配達のトラックにいくつか問題がありまして。</div></div><button class="lp" onclick="playA('${SENT}')">▶</button></div></div></div>`,
 ring:'.rates',
 q:{q:'速くて聞きとれなかった。どうする？',o:['⑤はとばして、単語だけやる','🐢ゆっくりで聞いて、聞けたら「本番くらい」にもどす','答えの文を先に読んでから聞く'],a:1,
  ok:'それでOK！ ゆっくりで<b>音と文字を結びつけてから</b>本番の速さにもどすと、耳が少しずつ慣れていきます。',
  ng:['⑤をとばすと、覚えた語が耳で分からないままになってしまう…。もう一度！','先に文を読むと、耳で聞きとる練習にならないよ。まず聞いて、そのあと文を見よう。もう一度！']}},
{t:'🎧 の印＝本番のリスニングにも出た語',
 m:'語のカードやセットの語一覧に <b>🎧リスニングにも出た</b> の印がある語は、英検の本番のリスニングでも実際に流れた語です（単語78語・熟語14個）。',
 s:()=>`<div class="card"><h2>語のカードの印</h2><div class="list"><div class="it"><span class="badge bd-ans">★本番で正解</span><span class="j">本番の大問1で正解だった語</span></div><div class="it"><span class="badge bd-ch">◆本番の選択肢</span><span class="j">本番の大問1の選択肢に出た語</span></div><div class="it"><span class="badge bd-sup">＋よく出る語</span><span class="j">準2級でよく出る語</span></div><div class="it" id="tlb"><span class="badge bd-lis">🎧リスニングにも出た</span><span class="j">本番のリスニングでも流れた語</span></div></div></div>`,
 ring:'#tlb',
 q:{q:'🎧 の印がある語は、どう覚える？',o:['意味だけ覚えればいい','🔊で音を聞いて声に出し、耳でも覚える','リスニングには関係ないので後回し'],a:1,
  ok:'そのとおり！ 🎧 の語は、<b>目と耳の両方</b>で覚えておくと、本番で取りこぼしません。',
  ng:['意味だけだと、会話で流れたときに気づけないかも。もう一度！','🎧 は「リスニングにも出た」の印。もう一度えらんでみよう。']}},
{t:'よくあるまちがい①：目だけで「覚えた」にする',
 m:'④まで正解すると、覚えた気になります。でも会話では、語は<b>速く、形も変わって</b>流れます。だから<b>⑤で聞きとれて、はじめて「覚えた」</b>です。',
 s:()=>`<div class="card"><h2>よくあるまちがい①</h2><div class="tvs" id="tvs"><div class="ng">❌ 意味もつづりも分かる＝覚えた<br><span class="muted">→ 会話で速く流れると、気づかないまま通りすぎる</span></div><div class="ok">✅ ⑤の会話で聞きとれた＝覚えた<br><span class="muted">→ leave が left、take が took のように形が変わっても気づける</span></div></div></div>`,
 ring:'#tvs',
 q:{q:'会話で “The bus has already left.” と聞こえた。left のもとの語は？',o:['lift','leave','let','live'],a:1,
  ok:'正解！ leave（出発する）の形が変わったもの。だから⑤の書き取りは、<b>聞こえた形のまま</b>打ちます。',
  ng:['lift は「持ち上げる」。音は似ているけど…もう一度！','','let は「〜させる」。もう一度！','live は「住む」。もう一度！']}},
{t:'よくあるまちがい②：まちがえた語をそのままにする',
 m:'まちがえた語は、いちばん伸びる語です。セットの最後のふりかえりで <b>🔁 まちがえた所だけもう一度</b> を押すと、まちがえた所だけが出ます。②〜④の1回目でまちがえた語と、テストでまちがえた語は <b>😣苦手な語</b>に入り、ホームからまとめて練習できます。',
 s:()=>`<div class="card"><div class="center muted">セットのふりかえり（例）</div><div class="score">28 / 30</div><table class="res"><tr><th>単語</th><th>意味</th><th>つづり</th><th>本番</th></tr><tr><td class="l">delivery<small>配達</small></td><td>⭕</td><td>⭕</td><td>⭕</td></tr><tr><td class="l">（例）語B</td><td>⭕</td><td>❌</td><td>⭕</td></tr><tr><td class="l">（例）語C</td><td>⭕</td><td>❌</td><td>⭕</td></tr></table><button class="btn b-warn mock-dis" id="trt" style="opacity:1">🔁 まちがえた所だけもう一度（2語）</button><p class="note">❌ のある語は 😣苦手な語 にも入ります。</p></div>`,
 ring:'#trt',
 q:{q:'③つづりで2語まちがえて、🔁 まちがえた所だけもう一度 を押した。何が出る？',o:['セットの10語が、最初から全部出る','まちがえた2語の、③つづりだけが出る','何も出ない'],a:1,
  ok:'そう！ できた所はくり返さず、<b>まちがえた所だけ</b>。短い時間で、弱い所をつぶせます。',
  ng:['できた所までくり返すと時間がかかるよね。もう一度！','','まちがえた所が、ちゃんと出てきます。もう一度！']}},
{t:'毎日はここから',real:true,
 m:'ホームの<b>はじめる</b>で、その日のセット（10語・約8分）が始まります。①〜⑤を<b>1日1セット</b>。',
 ring:'#app .card .b-main'},
{t:'確かめる・まとめて練習・好きなセットから',real:true,
 m:'<b>📝 テスト</b>は、覚えたかを確かめる小テスト（10問・約5分）と、しっかり30問。<b>次の日の最初</b>にやると、忘れかけた語を思い出せて、さらに残ります。<b>😣 苦手な語</b>は、まちがえた語だけを集めて練習。<b>📚 セット一覧</b>では、好きなセットから始められます。',
 ring:['#app button[onclick="setList()"]','#app button[onclick="weakScreen()"]']},
{t:'このはじめには、いつでも',real:true,
 m:'覚え方を忘れたら、ここから<b>いつでも</b>この「はじめに」を開けます。',
 ring:'#tutBtn'},
{t:'最後に：ホーム画面に追加しよう',last:true,
 m:'ホーム画面に追加すると、<b>アプリのように1タップ</b>で開けて、毎日続けやすくなります。さあ、今日のセットを始めよう！',
 s:()=>`<div class="card"><img class="himg" src="img/ellie-hi.jpg" alt="エリー先生" style="max-width:200px"><h2 class="center">📲 ホーム画面に追加</h2><div id="tins">${installHTML()}</div></div>`,
 ring:'#tins'}
];

// ---- ホーム画面に追加 ----
let deferredInstall=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;const b=document.getElementById('tins');if(b)b.innerHTML=installHTML()});
const isIOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const isStandalone=()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}};
function installHTML(){
 if(isStandalone())return '<p class="center">✅ もうホーム画面から開いています。</p>';
 if(isIOS())return `<div class="inst">iPhone（Safari）では：<ol><li>画面の下（または上）の <b>共有</b>ボタン（□に↑）を押す</li><li>メニューの「<b>ホーム画面に追加</b>」を押す（見えなければ下へスクロール）</li><li>右上の「<b>追加</b>」を押す</li></ol></div>`;
 if(deferredInstall)return '<p>下のボタン1つで、ホーム画面にアイコンができます。</p><button class="btn b-green" onclick="tutInstall()">📲 ホーム画面に追加</button>';
 return '<div class="inst">Android（Chrome）では：右上のメニュー（︙）から「<b>ホーム画面に追加</b>」または「<b>アプリをインストール</b>」を選びます。</div>';
}
window.tutInstall=async()=>{if(!deferredInstall)return;const e=deferredInstall;deferredInstall=null;try{e.prompt();await e.userChoice}catch(err){}const b=document.getElementById('tins');if(b)b.innerHTML=installHTML()};

// ---- 画面 ----
let L,STAGE,BOX,RING;
function build(){
 L=document.createElement('div');L.id='tut';
 L.innerHTML=`<div class="ttop"><b>🎓 はじめに</b><span class="tp" id="tpn"></span><button class="tbtn" id="trs" onclick="tutGo(-99)">↺ 最初から</button><button class="tbtn" onclick="tutClose()">✕ とじる</button></div><div class="tbar" id="tpb">${STEPS.map(()=>'<i></i>').join('')}</div><div class="tstage" id="tst"></div><div class="tring" id="trg"></div><div class="tcoach"><div class="tbox" id="tbox"></div></div>`;
 document.body.appendChild(L);STAGE=L.querySelector('#tst');BOX=L.querySelector('#tbox');RING=L.querySelector('#trg');
}
function targets(){const r=STEPS[T.i].ring;if(!r)return [];return (Array.isArray(r)?r:[r]).map(s=>STEPS[T.i].real?document.querySelector(s):STAGE.querySelector(s)).filter(Boolean)}
function unionRect(els){let a={l:1e9,t:1e9,r:-1e9,b:-1e9};els.forEach(e=>{const r=e.getBoundingClientRect();a.l=Math.min(a.l,r.left);a.t=Math.min(a.t,r.top);a.r=Math.max(a.r,r.right);a.b=Math.max(a.b,r.bottom)});return a}
function visArea(){const top=L.querySelector('.tbar').getBoundingClientRect().bottom;const bot=BOX.getBoundingClientRect().top;return {top,bot}}
function placeRing(){if(!T.open)return;const els=targets();if(!els.length){RING.style.display='none'}else{const u=unionRect(els),p=6;const v=visArea();
  // 吹き出しの下にかくれた分は光らせない（見えている所だけ）
  const t=Math.max(u.t-p,v.top+2),b=Math.min(u.b+p,v.bot-4);
  // rect は画面の px、style は倍率の前の px（PC版サイトのときの倍率 APPZ で割る）
  const Z=window.APPZ||1;
  if(b-t<12){RING.style.display='none'}else{RING.style.display='block';RING.style.left=(u.l-p)/Z+'px';RING.style.top=t/Z+'px';RING.style.width=(u.r-u.l+p*2)/Z+'px';RING.style.height=(b-t)/Z+'px'}}
 requestAnimationFrame(placeRing)}
function scrollToTarget(){const els=targets();if(!els.length)return;const u=unionRect(els);const v=visArea();const h=v.bot-v.top;
 let d=(u.b-u.t)>h-24?u.t-v.top-12:u.t-v.top-(h-(u.b-u.t))/2;
 if(STEPS[T.i].real)window.scrollBy(0,d);else STAGE.scrollTop+=d/(window.APPZ||1)}  // scrollTop は倍率の前の px
let RN=0; // 画面を描いた回数（再生の終わりが前の画面に効かないように）
function render(){const S=STEPS[T.i];stopA();RN++;T.tries=0;T.played=false;
 L.classList.toggle('real',!!S.real);
 if(S.real&&!document.querySelector('#tutBtn')&&!(typeof inSession==='function'&&inSession()))home();
 STAGE.innerHTML=S.real?'':`<div class="wrap">${S.s()}</div>`;STAGE.scrollTop=0;
 L.querySelector('#tpn').textContent=(T.i+1)+' / '+STEPS.length;L.querySelector('#trs').style.display=T.i>0?'':'none';
 L.querySelectorAll('#tpb i').forEach((x,k)=>x.classList.toggle('on',k<=T.i));
 const passed=!!T.passed[T.i];const need=!!(S.q||S.act);
 BOX.innerHTML=`<div class="thead"><img src="${FACE}" alt=""><div><div class="nm">エリー先生</div><h3>${S.t}</h3></div></div><div class="tmsg">${S.m}</div>
 ${S.q?`<div class="tq"><div class="qq">❓ ${S.q.q}</div><div class="choices">${S.q.o.map((o,k)=>`<button class="ch" data-q="${k}" onclick="tutQ(${k})">${o}</button>`).join('')}</div></div>`:''}
 <div id="tcf"></div>
 <div class="tnav">${T.i>0?'<button class="btn b-sub bk" onclick="tutGo(-1)">◀ もどる</button>':''}<button class="btn b-main nx" id="tnx" onclick="tutGo(1)" ${need&&!passed?'disabled':''}>${S.last?'ホームへ ▶ はじめよう':'つぎへ ▶'}</button></div>
 ${need&&!passed?`<div class="note center" id="tlock">${S.q?'❓ に答えると、つぎへ進めます':'上の問題に答えると、つぎへ進めます'}</div>`:''}`;
 if(passed&&S.q){const b=BOX.querySelector(`[data-q="${S.q.a}"]`);b&&b.classList.add('ok');tfb('#tcf',true,S.q.ok)}
 BOX.scrollTop=0;
 requestAnimationFrame(()=>{const cb=(BOX.offsetHeight+24)+'px';L.style.setProperty('--cb',cb);document.body.style.paddingBottom=S.real?cb:'';requestAnimationFrame(scrollToTarget)});
 const st=tload();st.i=T.i;st.seen=true;tsave(st);
}
function tfb(sel,ok,html){const el=(sel==='#tcf'?BOX:STAGE).querySelector(sel);if(el)el.innerHTML=`<div class="tfb ${ok?'good':'bad'}">${html}</div>`}
function pass(){T.passed[T.i]=true;const n=BOX.querySelector('#tnx');if(n)n.disabled=false;const l=BOX.querySelector('#tlock');if(l)l.remove();
 setTimeout(()=>{const n=BOX.querySelector('#tnx');if(n)n.scrollIntoView({block:'nearest'})},60)}
window.tutQ=k=>{const S=STEPS[T.i];if(!S.q||T.passed[T.i])return;const b=BOX.querySelector(`[data-q="${k}"]`);
 if(k===S.q.a){b.classList.add('ok');BOX.querySelectorAll('[data-q]').forEach(x=>{if(x!==b)x.classList.remove('ng')});stamp('⭕');tfb('#tcf',true,S.q.ok);pass()}
 else{b.classList.add('ng');const ng=S.q.ng||[];tfb('#tcf',false,ng[k]||ng[0]||'もう一度えらんでみよう。')}};
window.tutAct=k=>{const S=STEPS[T.i],A=S.act;if(!A||T.passed[T.i])return;
 if(A.listen&&!T.played){const m=STAGE.querySelector('#tlm');if(m)m.textContent='先に ▶ を押して聞いてみよう';return}
 const b=STAGE.querySelector(`#tch [data-k="${k}"]`);
 if(k===A.a){b.classList.add('ok');stamp('⭕');tfb('#tfb',true,A.ok);tfb('#tcf',true,'よくできました！ <b>つぎへ ▶</b> で進もう。');pass()}
 else{b.classList.add('ng');tfb('#tfb',false,A.ng)}};
window.tutPlay=async()=>{const b=STAGE.querySelector('#tpl');if(!b)return;const myT=T,myI=T.i,myR=RN;b.disabled=true;b.textContent='🎧 再生中…';const ok=await playA(SENT);
 if(T!==myT||T.i!==myI||RN!==myR||!T.open)return;const nb=STAGE&&STAGE.querySelector('#tpl');if(!nb)return;nb.disabled=false;nb.textContent='▶ もう一度聞く';T.played=true;
 const m=STAGE.querySelector('#tlm');if(m)m.textContent=ok?'':'音が出ませんでした。音量・マナーモードを確かめて、もう一度 ▶ を押そう（このままえらんでも進めます）'};
window.tutHint=()=>{const bx=STAGE.querySelector('#tbx');if(bx)bx.textContent='d e l ＿ ＿ ＿ ＿ ＿'};
window.tutSpell=()=>{const S=STEPS[T.i],A=S.act;if(!A||!A.spell||T.passed[T.i])return;const i=STAGE.querySelector('#tsp');const v=norm(i?i.value:'');
 if(!v){tfb('#tfb',false,'英語を打ってから「こたえる」を押そう。');return}
 if(v===A.spell){stamp('⭕');if(i)i.disabled=true;const dk=STAGE.querySelector('#tdk');if(dk){dk.textContent=A.spell;dk.classList.add('ok')}
  tfb('#tfb',true,A.dict?'⭕ 正解！ 耳で聞いた音を、自分でつづれました。':'⭕ 正解！ delivery。自分で書けた語は、忘れにくくなります。');tfb('#tcf',true,'よくできました！ <b>つぎへ ▶</b> で進もう。');pass();return}
 T.tries++;
 tfb('#tfb',false,T.tries>=2?`❌ 正解は <b>${A.spell}</b>。見ながらでいいので、打ってみよう。`:(A.dict?'❌ おしい！ ▶ でもう一度聞いてみよう。ヒント：配達＝deliver（配達する）＋ y':'❌ おしい！ ヒント：deliver（配達する）＋ y。もう一度！'));
 if(i){i.select()}};
window.tutGo=d=>{const S=STEPS[T.i];if(d>0&&(S.q||S.act)&&!T.passed[T.i])return;
 if(d>0&&S.last){const st=tload();st.done=true;st.i=0;tsave(st);tutClose(true);return}
 T.i=Math.max(0,Math.min(STEPS.length-1,T.i+d));render()};
window.tutClose=fin=>{stopA();T.open=false;if(L){L.remove();L=null}document.body.style.paddingBottom='';
 const st=tload();st.seen=true;if(!fin&&!st.done)st.i=T.i;tsave(st);
 if(typeof inSession==='function'&&!inSession())home();window.scrollTo(0,0)};
window.tutOpen=(from)=>{if(T.open)return;const st=tload();T={i:(from!=null?from:(!st.done&&st.i>0&&st.i<STEPS.length?st.i:0)),passed:{},open:true,tries:0,played:false};
 build();render();requestAnimationFrame(placeRing)};
window.__tutSteps=STEPS; // 通しテスト用

// 初めて開いたときだけ自動で出す（通しテストのブラウザでは出さない。?tut=1 のときは出す）
const st0=tload();
if(!st0.seen&&!(navigator.webdriver&&!/[?&]tut=1/.test(location.search)))tutOpen();
})();
