// 耳の問題づくり：単語 → まちがえやすい選択肢。じゅんび（文字なし）の問題もここ
import {LEVELS,ALL,phones} from './levels.mjs';
// 選択肢と「文字の入れかえ」だけに使う単語（lv＝そのレベルから出してよい）
const EXTRA=`1 a-n-t AE N T|アリ
2 c-u-t K AH T|切る
2 c-a-p K AE P|ぼうし
2 c-u-b K AH B|クマなどの子
2 t-u-b T AH B|おけ
2 h-i-t HH IH T|打つ
2 h-u-t HH AH T|小屋
2 b-a-t B AE T|バット
2 b-e-t B EH T|かける
2 b-i-t B IH T|少し
2 b-i-g B IH G|大きい
2 b-a-g B AE G|かばん
2 b-a-d B AE D|悪い
2 m-a-d M AE D|おこった
2 l-o-g L AO G|丸太
2 l-o-t L AA T|たくさん
2 g-e-t G EH T|手に入れる
2 s-e-t S EH T|置く
2 t-e-n T EH N|10
2 m-e-n M EH N|男の人たち
2 m-a-n M AE N|男の人
2 f-i-n F IH N|魚のひれ
2 w-i-ll W IH L|〜だろう
2 s-i-ck S IH K|病気の
2 s-o-ck S AA K|くつ下
2 r-a-m R AE M|おすの羊
2 y-e-t Y EH T|まだ
2 l-e-t L EH T|〜させる
2 r-i-b R IH B|あばらぼね
2 b-u-d B AH D|つぼみ
2 b-u-n B AH N|丸いパン
2 j-u-g JH AH G|水さし
2 k-i-t K IH T|道具一式
2 r-o-b R AA B|うばう
2 m-i-ss M IH S|のがす
2 b-o-ss B AO S|ボス
2 l-a-p L AE P|ひざの上
2 z-a-p Z AE P|さっとやっつける
2 f-a-t F AE T|太った
2 c-a-n K AE N|かん・できる
2 h-u-g HH AH G|だきしめる
2 s-i-n S IH N|つみ
2 m-u-g M AH G|マグカップ
2 b-a-ck B AE K|後ろ
2 c-o-t K AA T|折りたたみベッド
2 r-a-g R AE G|ぼろきれ
2 p-o-t P AA T|なべ
2 t-o-p T AA P|てっぺん
2 p-e-t P EH T|ペット
2 m-a-t M AE T|しきもの
2 c-o-p K AA P|おまわりさん
2 l-a-g L AE G|おくれ
4 f-l-a-t F L AE T|平らな
5 wh-i-t-e W AY T _|白
6 p-ai-n P EY N|いたみ
3 sh-o-t SH AA T|シュート
3 w-i-th W IH TH|〜といっしょに
3 m-a-sh M AE SH|すりつぶす
3 l-u-n-ch L AH N CH|昼食
4 c-r-o-ss K R AO S|わたる
4 c-l-i-p K L IH P|クリップ
4 c-r-a-ck K R AE K|ひび
4 t-r-a-ck T R AE K|走路
4 b-e-n-d B EH N D|曲げる
4 l-e-n-d L EH N D|かす
4 b-l-u-sh B L AH SH|顔を赤くする
4 f-l-a-sh F L AE SH|ぴかっと光る
4 t-r-a-p T R AE P|わな
4 s-l-a-p S L AE P|ぴしゃりと打つ
4 s-w-i-m-s S W IH M Z|泳ぐ
4 l-e-f-t L EH F T|左
4 r-e-s-t R EH S T|休む
4 s-e-n-d S EH N D|送る
4 s-p-i-ll S P IH L|こぼす
4 w-i-n-d W IH N D|風
4 s-i-n-k S IH NG K|しずむ
4 th-i-n-k TH IH NG K|考える
4 m-i-n-t M IH N T|ミント
5 h-a-t-e HH EY T _|きらう
5 m-a-d-e M EY D _|作った
5 m-i-n-e M AY N _|わたしの物
5 n-i-n-e N AY N _|9
5 t-a-k-e T EY K _|取る
5 h-i-d-e HH AY D _|かくす
5 l-i-f-e L AY F _|命・生活
5 w-o-k-e W OW K _|目が覚めた
5 s-l-i-d-e S L AY D _|すべる
5 f-l-a-m-e F L EY M _|ほのお
5 p-o-l-e P OW L _|ぼう
5 h-o-l-e HH OW L _|あな
5 r-o-s-e R OW Z _|バラ
5 d-i-v-e D AY V _|飛びこむ
6 r-oo-t R UW T|根
6 b-oo-t B UW T|長ぐつ
6 m-ea-t M IY T|肉
6 sh-ee-t SH IY T|紙1まい
6 t-oo-l T UW L|道具
6 c-oo-l K UW L|すずしい
6 h-ea-t HH IY T|熱
6 t-ow-n T AW N|町
6 r-ea-d R IY D|読む
6 t-oo-k T UH K|取った
6 s-oi-l S OY L|土
8 r-ow R OW|列
6 l-oa-d L OW D|荷物
6 p-l-ea-se P L IY Z|どうぞ
8 l-ow L OW|低い
6 n-ow N AW|今
6 b-ee B IY|ミツバチ
9 k-ey K IY|かぎ
7 b-ar B AA+R|ぼう
7 h-or-n HH AO+R N|つの
7 t-or-n T AO+R N|やぶれた
7 f-ar F AA+R|遠い
9 b-ear B EH+R|クマ
9 b-eer B IH+R|ビール
7 f-or-t F AO+R T|とりで
7 s-h-ir-ts SH ER T+S|シャツ
7 f-ir-m F ER M|かたい
7 d-ear D IH+R|親しい
7 h-ar-d HH AA+R D|かたい
9 b-oar-d B AO+R D|板
9 w-or-d W ER D|単語
7 p-or-k P AO+R K|ぶた肉
7 c-ur-b K ER B|歩道のふち
7 f-ur F ER|毛皮
7 s-t-ir S T ER|かきまぜる
8 l-aw L AO|法りつ
8 c-a-ll K AO L|よぶ
8 g-r-ew G R UW|育った
8 g-r-ow G R OW|育つ
8 t-r-y T R AY|やってみる
8 c-r-y K R AY|泣く
8 l-ie L AY|うそ
8 r-a-c-e R EY S _|競走
8 b-a-dge B AE JH|バッジ
8 m-i-c-e M AY S _|ネズミたち
8 e-dge EH JH|ふち
8 d-ea-d D EH D|死んだ
8 n-o-t N AA T|〜でない
8 s-l-ew S L UW|すべった
8 h-ow HH AW|どうやって
6 m-ai-n M EY N|主な
6 g-ai-n G EY N|手に入れる
6 p-ay P EY|はらう
6 w-ay W EY|道・やり方
6 m-ay M EY|〜かもしれない
6 s-igh-t S AY T|見ること
6 m-igh-t M AY T|〜かもしれない
6 j-oi-n JH OY N|くわわる
6 s-ea-t S IY T|席
6 b-ea-t B IY T|たたく
6 f-ee-d F IY D|食べ物をあたえる
6 n-ee-d N IY D|必要とする
6 s-ee-d S IY D|たね
8 w-a-ll W AO L|かべ
8 f-a-ll F AO L|落ちる
8 p-aw P AO|動物の足
8 kn-o-t N AA T|むすび目
8 kn-o-b N AA B|取っ手
8 wr-o-t-e R OW T _|書いた
7 b-ir-th B ER TH|生まれること
8 w-ea-ther W EH DH+ER|天気`.trim().split('\n').map(l=>{const lv=+l[0],[a,m]=l.slice(2).split('|'),[c,...p]=a.split(' '),ch=c.split('-');return {w:ch.join(''),ch,ph:p.map(x=>x==='_'?[]:x.split('+')),m,lv,ex:1};}).filter(x=>!['swims','shirts','slew','weather','please'].includes(x.w));
export const LEX=(()=>{const s=new Map();for(const x of [...ALL,...EXTRA])if(!s.has(x.w))s.set(x.w,x);return [...s.values()];})();
export const byWord=Object.fromEntries(LEX.map(x=>[x.w,x]));
const same=(a,b)=>a===b||(a==='AO'||a==='AA')&&(b==='AO'||b==='AA');           // 人によって同じに聞こえる
export const sound=x=>phones(x).map(p=>p==='AO'?'AA':p).join(' ');
export function dist(a,b){const A=phones(a),B=phones(b),D=[...Array(A.length+1)].map((_,i)=>[i]);for(let j=0;j<=B.length;j++)D[0][j]=j;
 for(let i=1;i<=A.length;i++)for(let j=1;j<=B.length;j++)D[i][j]=Math.min(D[i-1][j]+1,D[i][j-1]+1,D[i-1][j-1]+(same(A[i-1],B[j-1])?0:1));return D[A.length][B.length];}
export const shuffle=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
// その組までに習った「つづり＋音」だけでできた単語か（選択肢・文字の入れかえに、まだ習っていない文字を出さないため）
const units=x=>{const u=x.ch.map((c,i)=>c+':'+x.ph[i].join('+'));for(let i=0;i+1<x.ch.length;i++)if(CON(x,i)&&CON(x,i+1))u.push(x.ch[i]+x.ch[i+1]);return u;};
const CON=(x,i)=>x.ph[i].length>0&&!/^(A[AEHOWY]|E[HRY]|I[HY]|O[WY]|U[HW]|Y\+UW)/.test(x.ph[i][0]+(x.ph[i][1]?'+'+x.ph[i][1]:''));
const memo={};export function known(lv,s=99){return memo[lv+'-'+s]??=new Set([...LEVELS.filter(L=>L.id<lv).flatMap(L=>[...L.sets.flatMap(t=>t.w),...L.test]),...(LEVELS[lv-1]?.sets.slice(0,s+1).flatMap(t=>t.w)||[]),...(s>=99?LEVELS[lv-1]?.test||[]:[])].flatMap(units));}
// 練習（s＜99）では、そのレベルの合かくチェックに出る単語を出さない（先に見せないため）
export const learned=(x,lv,s)=>{const k=known(lv,s);return x.lv<=lv&&!(s<99&&LEVELS[lv-1].test.some(t=>t.w===x.w))&&units(x).every(u=>k.has(u));};
// 決まりに合わない単語は、選択肢も決まりに合わない単語から
const ODD=new Set(LEVELS[7].sets.filter(s=>s.odd).flatMap(s=>s.w.map(x=>x.w)));
export function options(x,lv,n=3,r=Math.random,s=99){const odd=ODD.has(x.w);
 const c=LEX.filter(y=>(odd?y.lv<=lv:learned(y,lv,s))&&y.w!==x.w&&ODD.has(y.w)===odd&&sound(y)!==sound(x)).map(y=>({y,d:dist(x,y)+Math.abs(y.ch.length-x.ch.length)*.2+(y.ch[0]===x.ch[0]?0:.15)+(y.lv<lv-3?.2:0)+r()*.75})).sort((a,b)=>a.d-b.d);
 const out=[];for(const {y} of c){if(out.some(o=>sound(o)===sound(y)))continue;out.push(y);if(out.length===n-1)break;}return shuffle([x,...out],r);}
// 1か所だけ入れかえられる単語（位置ごと）。おわりの e を付ける・外すも1か所あつかい
// その組の「習う文字」を、習った音で読む単語か（g＝音カード1枚）
const teach=(y,g)=>{const [c,p]=g,me=!y.ph.at(-1).length;if(c.includes('_e'))return me&&y.ch.at(-1)==='e'&&y.ph.some(q=>q.join('+')===p);if(p.includes('+')&&c.length===2&&!/^(qu|ar|or|ew)$/.test(c))return y.ch.some((v,i)=>v+y.ch[i+1]===c);
 return y.ch.some((v,i)=>v===c&&y.ph[i].join('+')===p&&!(me&&c.length===1&&/^[aiueo]$/.test(c))||c==='al'&&v==='a'&&y.ch[i+1]?.[0]==='l'&&y.ph[i][0]==='AO');};
// 入れかえに使う単語。習う文字のある単語だけ（おわりの e のレベルは、e を外した単語も）
const pm={};const pool=(lv,s)=>pm[lv+'-'+s]??=(()=>{const ok=LEX.filter(y=>learned(y,lv,s)&&!ODD.has(y.w));if(s>=99)return ok;const g=LEVELS[lv-1].sets[s].g,t=ok.filter(y=>g.some(c=>teach(y,c)));return lv===5?ok.filter(y=>t.includes(y)||t.some(z=>z.ch.slice(0,-1).join('-')===y.ch.join('-'))):t;})();
export function swaps(x,lv,s=99){const ok=ODD.has(x.w)?[]:pool(lv,s).filter(y=>y.w!==x.w),out=x.ch.map((_,i)=>ok.filter(y=>y.ch.length===x.ch.length&&y.ch.every((c,j)=>j===i?c!==x.ch[i]:c===x.ch[j])));
 const e=x.ch.at(-1)==='e'&&!x.ph.at(-1).length;const add=e?ok.find(y=>y.ch.join('-')===x.ch.slice(0,-1).join('-')):ok.find(y=>y.ch.join('-')===[...x.ch,'e'].join('-')&&!y.ph.at(-1).length);return {at:out,e:add?(e?'off':'on'):null,to:add};}
// 次に出す単語をえらぶ。seen＝もう作った単語、from＝1つ前の単語
export function nextWord(x,c,seen,lv,s,from){const v=y=>{const q=swaps(y,lv,s),n=[...q.at.flat(),q.to].filter(w=>w&&!seen.has(w.w)&&w.w!==y.w).length;return (seen.has(y.w)?0:100)+Math.min(n,20)-(y.w===from?50:0);};return [...c].sort((a,b)=>v(b)-v(a))[0];}
// 入れかえの組み合わせ。1文字ちがいでつながる単語のまとまりを、大きい順に。先頭は、その組で練習する単語
export function chains(lv,s){const W=LEVELS[lv-1].sets[s].w,seen=new Set(),out=[],near=y=>{const q=swaps(y,lv,s);return [...q.at.flat(),q.to].filter(Boolean);};for(const x of pool(lv,s)){if(seen.has(x.w))continue;const c=[x],st=[x];seen.add(x.w);while(st.length)for(const y of near(st.pop()))if(!seen.has(y.w)){seen.add(y.w);c.push(y);st.push(y);}if(c.length>1)out.push(c);}
 const inW=c=>c.filter(x=>W.includes(x));return out.filter(c=>inW(c).length).sort((a,b)=>(lv===5?b.includes(W[0])-a.includes(W[0]):0)||Math.min(b.length,8)-Math.min(a.length,8)||inW(b).length-inW(a).length).map(c=>{const z=lv===5&&c.includes(W[0])?W[0]:inW(c).sort((a,b)=>near(b).length-near(a).length)[0];return [z,...c.filter(x=>x!==z)];});}
// 1回分の問題。kind：ear＝音を聞いて文字を選ぶ／read＝文字を見て音を選ぶ
export function quiz(words,lv,n,r=Math.random,kinds=['ear','read'],s=99){const w=shuffle(words,r).slice(0,n);return w.map((x,i)=>({x,kind:kinds[i%kinds.length],opt:options(x,lv,3,r,s)}));}
// ---- じゅんび（文字なし） ----
// 単語は音だけで出す。pos：0＝はじめ 1＝まんなか 2＝おわり
export const PREP={id:0,name:'じゅんび：耳ならし',lead:'文字は出ません。音だけを聞いて、同じか、ちがうかを当てます。',sets:[
 {name:'はじめの音',type:'same',pos:0,q:[['sun','sock',1],['pen','pig',1],['map','cap',0],['fish','fan',1],['ten','hen',0],['bus','bag',1],['dog','log',0],['net','wet',0],['top','ten',1],['king','ring',0]]},
 {name:'おわりの音',type:'same',pos:2,q:[['cat','net',1],['cup','map',1],['cat','cap',0],['bus','kiss',1],['pen','pet',0],['bug','bus',0],['dog','leg',1],['red','bed',1],['hat','ham',0],['sun','ten',1]]},
 {name:'どこがちがう？',type:'where',q:[['cat','cap',2],['pin','pan',1],['sun','run',0],['bed','bad',1],['map','mat',2],['hen','pen',0],['cup','cap',1],['hot','pot',0],['bug','bus',2],['ship','shop',1]]}],
 test:[['where','cat','bat',0],['where','hit','hot',1],['where','ten','tell',2],['where','lip','lid',2],['where','red','bed',0],['where','fun','fan',1],['same','jam','jet',1,0],['same','win','fin',0,0],['same','rock','duck',1,2],['same','web','wet',0,2]].map(q=>q[0]==='where'?{type:'where',a:q[1],b:q[2],ans:q[3]}:{type:'same',a:q[1],b:q[2],ans:q[3],pos:q[4]})};
// ---- はじめの10問チェック ----
export const CHECK=[{lv:0,type:'where',a:'hat',b:'ham',ans:2},{lv:1,k:'read',w:'nap',o:['nap','nip','map','tap']},{lv:2,k:'ear',w:'jet',o:['jet','get','yet','net']},{lv:2,k:'read',w:'cup',o:['cup','cap','cut','cop']},{lv:3,k:'ear',w:'chin',o:['chin','thin','tin','fin']},{lv:4,k:'read',w:'flag',o:['flag','flat','lag','frog']},{lv:5,k:'read',w:'pine',o:['pine','pin','pain','pan']},{lv:6,k:'read',w:'boat',o:['boat','boot','bat','bite']},{lv:7,k:'read',w:'bird',o:['bird','bed','bad','board']},{lv:8,k:'read',w:'write',o:['write','wait','wet','white']}];
