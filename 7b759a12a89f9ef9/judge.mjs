// どの単語でも使える判定。1音ずつ「合っているときの点」と「似た別の音のときの点」をくらべる。
// EASE＝甘さ（その音を、似た音とまちがえたと言うために必要な差）。公開の録音で「正しく言えた声の95%前後が通る」ように決めた値（tmp/phonics-app/src）
import {EASE,OWN,ACC} from './ease.mjs';import {LEX} from './quiz.mjs';export {ACC};
export const VOW=new Set('AE AH EH IH IY AA AO UH UW EY AY OW AW OY ER'.split(' '));
export const NAME={S:'s（ス）',T:'t（ト）',P:'p（プ）',N:'n（ン）',M:'m（ム）',D:'d（ド）',G:'g（グ）',K:'k・c（ク）',B:'b（ブ）',F:'f（フ）',V:'v（ヴ）',HH:'h（ハ）',J:'y',Y:'y（ヤ行の音）',W:'w（ウ）',L:'l（ル）',R:'r（ル）',JH:'j（ジ）',Z:'z（ズ）',SH:'sh（シュ）',CH:'ch（チ）',TH:'したを歯ではさんだ息の音（th）',DH:'したを歯ではさんで声を出す音（th）',NG:'ng（ング）',
AE:'口を横に広げた「ア」',AH:'口を小さく開けた短い「ア」',EH:'「エ」',IH:'力をぬいた短い「イ」',IY:'長い「イー」',AA:'口を大きく開けた「ア」',AO:'「オー」',UH:'短い「ウ」',UW:'長い「ウー」',EY:'「エイ」',AY:'「アイ」',OW:'「オウ」',AW:'「アウ」',OY:'「オイ」',ER:'したをおくへ引いた「アー」'};
export const TIP={S:'歯のすき間から、息だけで「スーッ」。',T:'したの先を上の歯のうらにつけて、息だけで「トッ」。声は出さない。',P:'くちびるをとじて、息だけで「プッ」。声は出さない。',N:'したの先を上の歯のうらにつけたまま「ンー」。口はとじない。',M:'くちびるをとじて、鼻から「ムー」。',D:'t と同じ口で、声を出す。',G:'k と同じ口で、声を出す。',K:'のどのおくから、息だけで「クッ」。',B:'p と同じ口で、声を出す。',F:'上の歯を下くちびるに軽くのせて、息だけで「フー」。',V:'f と同じ口で、声を出す。',HH:'あたたかい息を「ハッ」とはく。',Y:'「イ」から次の音へ、すばやくうつる。',W:'くちびるをぎゅっと丸めてから開く。',L:'したの先を上の歯のうらにつける。',R:'したをどこにもつけない。くちびるを丸めて「ウ」からはじめる。',JH:'「チ」の口で、声を出す。',Z:'s と同じ口で、声を出す。',SH:'くちびるを丸くつき出して、息だけで「シューッ」。',CH:'息だけで「チッ」。声は出さない。',TH:'したの先を上下の歯で軽くはさんで、息だけを出す。',DH:'したの先を上下の歯で軽くはさんで、声を出す。',NG:'鼻から「ン」。さいごの「グ」は言わない。',
AE:'「エ」の口のまま「ア」。口を横に広げて、少し長め。',AH:'口をあまり開けずに、短く「アッ」。',EH:'「エ」より、口を少し大きめに開ける。',IH:'「イ」と「エ」の間。力をぬいて、短く。',IY:'口を横に引いて「イー」と長く。',AA:'口をたてに大きく開ける。',AO:'口をたてに開けて「オー」。',UH:'短く、力をぬいた「ウ」。',UW:'くちびるを丸めて「ウー」と長く。',EY:'「エ」から「イ」へ、つなげる。',AY:'「ア」から「イ」へ、つなげる。',OW:'「オ」から「ウ」へ、つなげる。',AW:'「ア」から「ウ」へ、つなげる。',OY:'「オ」から「イ」へ、つなげる。',ER:'口をあまり開けず、したをおくへ引いて「アー」。',
tail:'さいごの子音のあとは、声を出さずに止めよう。',ins:'2つの子音の間に、「ウ」や「オ」を入れないで、つづけて言おう。',drop:'さいごの音まで、しっかり言おう。'};
// 「合っている」とは言いきれない音（u と取りちがえても気づけない）。まちがいに気づいたときだけ言う
const WEAK=new Set(['AE']);
// 「ふつう」のときだけ足す甘さ
const SOFT=1,NOSOFT=new Set(['CH>SH','SH>CH','AE>EH']);                       // 足すと、習う音のまちがいが通りすぎる組には足さない
const seqOf=x=>x.ph.flatMap((p,c)=>p.map(q=>({p:q,c})));
// その音を機械で判定してよいか
const ownP=(s,i)=>{const p=s[i].p,pre=s[i-1]?.p,nx=s[i+1]?.p;return OWN.has(p)||p==='R'&&(pre&&VOW.has(pre));};
// 目あての音の場所を付ける（fo＝目あての音がある札。「ふつう」では、そこが1つでもちがえば合かくにしない）
// 子音のつづき（st など）は2文字ぶん。lv4＝間に母音を入れないことが目あてなので、入ったら「ふつう」でも合かくにしない
export function aim(x,st){const at=[];for(const g of st.g){const [c,p]=g;if(p.includes('+')&&c.length===2&&!/^(qu|ar|or|ew)$/.test(c)){for(let i=0;i+1<x.ch.length;i++)if(x.ch[i]+x.ch[i+1]===c)at.push({g,i:[i,i+1]});}else x.ph.forEach((q,i)=>{if((q.join('+')===p||c==='o'&&p==='AA'&&q[0]==='AO')&&(x.ch[i]===c||c===x.ch[i]+'_e'&&!x.ph.at(-1).length||c==='al'&&x.ch[i]==='a'&&x.ch[i+1]?.[0]==='l')||c==='ew'&&x.ch[i]===c)at.push({g,i:[i]});});}
// レベル4は、となりあう子音ぜんぶが目あて（音カードにない sk・gr なども）。目あてが見つからない単語は、ぜんぶの音を目あてにする
 const con=i=>x.ph[i]?.length&&!VOW.has(x.ph[i][0]),fo=new Set(at.flatMap(a=>a.i));if(x.lv===4)x.ph.forEach((_,i)=>{if(con(i)&&(con(i-1)||con(i+1)))fo.add(i);});if(!fo.size)x.ph.forEach((p,i)=>p.length&&fo.add(i));
 return {...x,focus:at[0]?at[0].i[0]:-1,fo:[...fo].sort((a,b)=>a-b),card:at[0]?.g,noins:x.lv===4,cmp:!!st.odd};}
// 単語の判定のしかた：そのレベルの目あての音が機械で調べられないときは compare（聞きくらべ）
export function mode(x){if(x.cmp)return 'compare';const s=seqOf(x);const j=s.filter((_,i)=>!ownP(s,i)).length;if(x.focus>=0&&x.ph[x.focus]?.some(p=>OWN.has(p)))return 'compare';return j>=2&&j/s.length>=.5||s.length===1&&j===1?'judge':'compare';}
function peak(lp){let s=0;for(let t=0;t<lp.T;t++){let b=-1e9;for(let j=0;j<lp.V;j++)b=Math.max(b,lp.d[t*lp.V+j]);s+=b;}return s;}
export function judge(koe,lp,x,how='easy'){const s=seqOf(x),ph=s.map(o=>o.p),sc=p=>koe.score(lp,p),pos=i=>i===0?0:i===ph.length-1?2:1;
 const ease=(p,q,i)=>{const e=EASE[p+'>'+q];return e==null?null:(typeof e==='number'?e:e[pos(i)])+(how==='hard'||NOSOFT.has(p+'>'+q)?0:SOFT);};
 // 正しい並びから始めて、いちばん近い言い方をさがす（2周）
 let top=[...ph],bs=sc(ph),pen=ph.map(()=>0);const s0=bs;
 for(let r=0;r<2;r++){let ch=false;for(let i=0;i<ph.length;i++){for(const k in EASE){const [p,q]=k.split('>');if(p!==ph[i]||q===top[i]||ph[i+1]==='R'&&VOW.has(p)&&VOW.has(q)&&RV.has(k))continue;const e=ease(p,q,i);if(e==null)continue;const z=[...top];z[i]=q;const v=sc(z);const P=pen.map((a,j)=>j===i?e:a);if(v-sum(P)>bs-sum(pen)){top=z;bs=v;pen=P;ch=true;}}}if(!ch)break;}
 const near=(bs-peak(lp))/ph.length,heard=koe.greedy(lp).replace(/▁/g,'').trim();if(near<EASE.far)return {ok:false,far:true,near,heard};
 const t0=bs,ok=ph.map((p,i)=>top[i]===p);let extra=null;
 // 子音のつづきの間・おわりに、母音が入っていないか／おわりの音がぬけていないか
 const V=['UH','UW','OW','AH'],ins=i=>Math.max(...V.map(v=>sc([...top.slice(0,i+1),v,...top.slice(i+1)])));
 for(let i=0;i<ph.length-1&&!extra;i++)if(!VOW.has(ph[i])&&!VOW.has(ph[i+1])&&s[i].c!==s[i+1].c&&ins(i)-EASE.ins>t0)extra={k:'ins',i};
 const L=ph.length-1;if(!extra&&!VOW.has(ph[L])&&ph[L]!=='R'){if(ins(L)-EASE.tail>t0)extra={k:'tail',i:L};else if(!ownP(s,L)&&ph.length>2&&sc(top.slice(0,-1))-EASE.drop>t0){ok[L]=false;extra={k:'drop',i:L};}}
 const jd=ph.map((_,i)=>!ownP(s,i)),miss=ph.map((_,i)=>i).filter(i=>jd[i]&&!ok[i]),n=jd.filter(Boolean).length;
 const st=x.ph.map((p,c)=>{const I=ph.map((_,i)=>i).filter(i=>s[i].c===c);if(!I.length)return '';const J=I.filter(i=>jd[i]);return !J.length?'own':!J.every(i=>ok[i])?'ng':J.some(i=>WEAK.has(ph[i]))?'own':'ok';});
 const m=miss.length,good=how==='hard'?!m&&!extra:n>=3?m<=1&&!miss.some(i=>x.fo?.includes(s[i].c))&&!(x.noins&&extra?.k==='ins'):!m;let bad=null;
 if(m){const i=miss[0],c=x.ch[s[i].c];bad=extra?.k==='drop'&&i===L?{ch:c,p:'drop',text:`さいごの <b class="en">${c}</b> が聞こえませんでした。`,short:'聞こえない'}:{ch:c,p:ph[i],text:`<b class="en">${c}</b> が、${NAME[top[i]]||'ちがう音'} に近い音でした。`,short:`${NAME[top[i]]||'?'} に近い`};}
 else if(extra){const a=x.ch[s[extra.i].c],b=x.ch[s[extra.i+1]?.c];bad=extra.k==='tail'?{ch:a,p:'tail',text:`さいごの <b class="en">${a}</b> のあとに、「ウ」や「オ」のような音がつきました。`,short:'あとに母音がつく'}:{ch:a+b,p:'ins',text:`<b class="en">${a}</b> と <b class="en">${b}</b> の間に、「ウ」や「オ」のような音が入りました。`,short:'間に母音が入る'};}
 // 2音以上ちがう別の単語のほうが、はっきりよく合うときは「ちがう言葉」
 if(good){const o=rival(koe,lp,ph);if(o.v-OTHER>t0)return {ok:false,far:true,other:o.w,near,heard,log:`${o.w} ${(o.v-t0).toFixed(1)}`};}
 return {ok:good,perfect:!m&&!extra,st,bad,near,heard,n,miss:m,extra:extra?.k,log:`${top.join(' ')} ${(s0-t0).toFixed(1)}`};}
// r の前では区別しない母音の組（hear・ear はどちらの言い方もある）
const RV=new Set(['IH>IY','IY>IH','AO>OW','EH>AE']);
const sum=a=>a.reduce((x,y)=>x+y,0);
const OTHER=5;let WL=null;
const ed=(a,b)=>{let p=b.map((_,j)=>j+1);p.unshift(0);for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q;}return p[b.length];};
function rival(koe,lp,ph){WL??=[...new Map(LEX.map(x=>{const p=x.ph.flat();return [p.join(' '),{w:x.w,p}];})).values()];let w='',v=-1e9;for(const x of WL){if(Math.abs(x.p.length-ph.length)<2&&ed(x.p,ph)<2)continue;const z=koe.score(lp,x.p);if(z>v){v=z;w=x.w;}}return {w,v};}
