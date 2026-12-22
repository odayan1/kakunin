// レベル1〜8の中身。1行＝「文字のまとまり 音 | 意味」。文字は - で区切り、音は同じ数だけ並べる（_＝読まない文字、+＝1つの文字で2つの音）
// g＝音カード：[つづり, 音, 音の書き方, 例の単語, コツ]
const RAW=[
{id:1,name:'はじめの6文字',lead:'s・a・t・p・i・n の6つ。これだけで単語が読めるようになります。',sets:[
 {name:'s・a・t・p・i・n',g:[['s','S','ス','sat','歯のすき間から、息だけで「スーッ」。「ス」のあとの「ウ」は言わない。'],['a','AE','ア','sat','「エ」の口のまま「ア」。口を横に広げて、少し長め。'],['t','T','ト','tap','したの先を上の歯のうらにつけて、息だけで「トッ」。声は出さない。'],['p','P','プ','pin','くちびるをとじて、息だけで「プッ」。声は出さない。'],['i','IH','イ','pin','「イ」と「エ」の間。力をぬいて、短く。'],['n','N','ン','nap','したの先を上の歯のうらにつけたまま「ンー」。口はとじない。']],
  w:`s-a-t S AE T|すわった
p-i-n P IH N|ピン
t-a-p T AE P|軽くたたく
s-i-t S IH T|すわる
n-a-p N AE P|昼ね
t-i-p T IH P|先っぽ
p-a-n P AE N|フライパン
p-a-t P AE T|やさしくたたく`}],
 test:`p-i-t P IH T|あな
n-i-p N IH P|はさむ
s-a-p S AE P|木のしる
t-a-n T AE N|日焼け
t-i-n T IH N|ブリキのかん
s-i-p S IH P|ちびちび飲む
i-t IH T|それ
a-n AE N|1つの
i-n IH N|〜の中に
a-t AE T|〜で（場所）`},
{id:2,name:'1文字の音ぜんぶ',lead:'のこりのアルファベットです（q だけはレベル3）。ck・ff・ll・ss は、2文字でも音は1つ。',sets:[
 {name:'m・d・g・o・c・k',g:[['m','M','ム','mop','くちびるをとじて、鼻から「ムー」。'],['d','D','ド','dog','t と同じ口で、声を出す。'],['g','G','グ','got','のどのおくで「グッ」。「ウ」はつけない。'],['o','AA','オ','mop','口をたてに大きく開けて「ア」と「オ」の間。'],['c','K','ク','cat','のどのおくから、息だけで「クッ」。'],['k','K','ク','kid','c と同じ音。']],
  w:`d-o-g D AO G|犬
c-a-t K AE T|ねこ
m-a-p M AE P|地図
k-i-d K IH D|子ども
p-i-g P IH G|ぶた
m-o-p M AA P|モップ
d-i-g D IH G|ほる
g-o-t G AA T|手に入れた`},
 {name:'e・u・r・ck',g:[['e','EH','エ','red','日本語の「エ」に近い。口を少し大きめに。'],['u','AH','ア','sun','a とは別の音。口をあまり開けずに、短く「アッ」。'],['r','R','ル','red','したをどこにもつけない。くちびるを丸くして「ウ」からはじめる。'],['ck','K','ク','duck','2文字で1つの「クッ」。c や k と同じ音。']],
  w:`r-e-d R EH D|赤
s-u-n S AH N|太陽
d-u-ck D AH K|アヒル
r-u-n R AH N|走る
p-e-n P EH N|ペン
c-u-p K AH P|カップ
r-o-ck R AA K|岩
n-e-ck N EH K|首
k-i-ck K IH K|ける
n-e-t N EH T|あみ`},
 {name:'h・b・f・l と ff・ll・ss',g:[['h','HH','ハ','hat','あたたかい息を「ハッ」とはくだけ。'],['b','B','ブ','bus','p と同じ口で、声を出す。'],['f','F','フ','fan','上の歯を下くちびるに軽くのせて、息だけで「フー」。'],['l','L','ル','leg','したの先を上の歯のうらにつけて「ルー」。r とちがって、したをつける。'],['ff','F','フ','off','2文字で1つの「フ」。'],['ll','L','ル','bell','2文字で1つ。おわりの l は「ウ」に近く聞こえる。'],['ss','S','ス','kiss','2文字で1つの「ス」。']],
  w:`b-u-s B AH S|バス
h-a-t HH AE T|ぼうし
l-e-g L EH G|足
f-a-n F AE N|せんぷう機
b-e-ll B EH L|ベル
h-i-ll HH IH L|おか
k-i-ss K IH S|キス
b-e-d B EH D|ベッド
h-o-t HH AA T|暑い・熱い
o-ff AO F|はなれて・切れて
f-u-n F AH N|楽しいこと
l-i-p L IH P|くちびる`},
 {name:'j・v・w・x・y・z',g:[['j','JH','ジ','jam','「チ」の口で、声を出して「ヂュ」。'],['v','V','ヴ','van','f と同じ口で、声を出す。「ブ」にしない。'],['w','W','ウ','wet','くちびるをぎゅっと丸めて「ウッ」。'],['x','K+S','クス','box','k と s をつづけて「クス」。1文字で2つの音。'],['y','Y','イ','yes','「イ」から次の音へ、すばやくうつる。'],['z','Z','ズ','zip','s と同じ口で、声を出す。']],
  w:`j-a-m JH AE M|ジャム
v-a-n V AE N|バン（車）
w-e-t W EH T|ぬれた
b-o-x B AA K+S|箱
y-e-s Y EH S|はい
z-i-p Z IH P|ファスナーをしめる
s-i-x S IH K+S|6
j-e-t JH EH T|ジェット機
w-i-n W IH N|勝つ
w-e-b W EH B|クモのす・ウェブ`}],
 test:`r-u-g R AH G|しきもの
h-a-m HH AE M|ハム
v-e-t V EH T|じゅう医
h-o-p HH AA P|ぴょんととぶ
l-i-d L IH D|ふた
f-o-x F AA K+S|キツネ
b-u-g B AH G|虫
j-o-g JH AA G|ゆっくり走る
t-e-ll T EH L|話す・教える
p-a-ck P AE K|荷物をつめる
w-i-g W IH G|かつら
s-a-d S AE D|悲しい
h-e-n HH EH N|めんどり
m-e-ss M EH S|ちらかった様子
l-o-ck L AA K|かぎをかける
m-u-d M AH D|どろ`},
{id:3,name:'2文字で1つの子音',lead:'sh や ch は、2文字をまとめて1つの音で読みます。',sets:[
 {name:'sh・ch',g:[['sh','SH','シュ','ship','くちびるを丸くつき出して、息だけで「シューッ」。'],['ch','CH','チ','chip','息だけで「チッ」。声は出さない。']],
  w:`sh-i-p SH IH P|船
f-i-sh F IH SH|魚
sh-o-p SH AA P|店
ch-i-p CH IH P|かけら・ポテトチップ
r-i-ch R IH CH|お金持ちの
sh-u-t SH AH T|しめる
m-u-ch M AH CH|たくさん
c-a-sh K AE SH|お金（お札やコイン）
ch-i-n CH IH N|あご
w-i-sh W IH SH|願う`},
 {name:'th・ng',g:[['th','TH','ス','thin','したの先を上下の歯で軽くはさんで、息だけを出す。「ス」にしない。'],['th','DH','ズ','this','同じ口で、声を出す。this・that・then はこちら。'],['ng','NG','ング','ring','鼻から「ン」。さいごの「グ」は言わない。']],
  w:`th-i-n TH IH N|うすい・細い
b-a-th B AE TH|おふろ
th-i-s DH IH S|これ
th-a-t DH AE T|あれ
r-i-ng R IH NG|輪・指輪
s-i-ng S IH NG|歌う
k-i-ng K IH NG|王様
l-o-ng L AO NG|長い
th-e-n DH EH N|それから
s-o-ng S AO NG|歌`},
 {name:'qu・wh・ph',g:[['qu','K+W','クウ','quiz','k と w をつづけて「クウ」。q のあとは、ほとんどいつも u。'],['wh','W','ウ','when','w と同じ音。h は読まない。'],['ph','F','フ','dolphin','f と同じ音。「プ」ではない。']],
  w:`qu-i-ck K+W IH K|速い
qu-i-z K+W IH Z|クイズ
wh-e-n W EH N|いつ
wh-i-ch W IH CH|どちら
d-o-l-ph-i-n D AA L F IH N|イルカ
qu-i-t K+W IH T|やめる`}],
 test:`sh-e-d SH EH D|物置き
ch-a-t CH AE T|おしゃべり
th-i-ck TH IH K|分あつい
h-a-ng HH AE NG|つるす
r-u-sh R AH SH|急ぐ
wh-i-p W IH P|あわ立てる
m-a-th M AE TH|算数
ch-e-ss CH EH S|チェス
w-i-ng W IH NG|つばさ
qu-a-ck K+W AE K|ガーガー（アヒルの声）
d-i-sh D IH SH|皿・料理
m-o-th M AO TH|ガ（虫）
sh-o-ck SH AA K|ショック
ch-o-p CH AA P|切りきざむ
th-e-m DH EH M|かれらを`},
{id:4,name:'子音がつづく',lead:'stop は「ストップ」ではなく、s・t・o・p。間に「ウ」や「オ」を入れません。',sets:[
 {name:'st・sp・sn・sk・sm・sw',g:[['st','S+T','スト','stop','「ス」の息から、すぐ t へ。間に「ウ」を入れない。'],['sp','S+P','スプ','spin','「ス」の息から、すぐ p へ。'],['sn','S+N','スン','snap','「ス」の息から、すぐ n へ。'],['sw','S+W','スウ','swim','「ス」の息から、くちびるを丸める。']],
  w:`s-t-o-p S T AA P|止まる
s-p-i-n S P IH N|回る
s-n-a-p S N AE P|パチンと鳴らす
s-w-i-m S W IH M|泳ぐ
s-t-e-p S T EH P|1歩
s-k-i-n S K IH N|ひふ
s-m-e-ll S M EH L|におい
s-t-i-ck S T IH K|ぼう`},
 {name:'bl・cl・fl・pl・gl・sl',g:[['bl','B+L','ブル','black','b のあと、すぐしたを上につける。「ブラ」ではなく、つづけてひといきで。'],['cl','K+L','クル','clap','c のあと、すぐ l へ。'],['fl','F+L','フル','flag','f の息のまま、したを上へ。'],['pl','P+L','プル','plan','p のあと、すぐ l へ。']],
  w:`b-l-a-ck B L AE K|黒
c-l-a-p K L AE P|手をたたく
f-l-a-g F L AE G|旗
p-l-a-n P L AE N|計画
g-l-a-d G L AE D|うれしい
s-l-i-p S L IH P|すべる
c-l-o-ck K L AA K|時計
s-l-i-m S L IH M|ほっそりした`},
 {name:'br・cr・dr・fr・gr・pr・tr',g:[['br','B+R','ブル','brush','くちびるを丸めたまま b → r。'],['dr','D+R','ドル','drum','「ジュ」に近く聞こえる。'],['fr','F+R','フル','frog','f の息のまま、くちびるを丸める。'],['tr','T+R','トル','trip','「チュ」に近く聞こえる。']],
  w:`f-r-o-g F R AA G|カエル
d-r-u-m D R AH M|たいこ
t-r-i-p T R IH P|旅行
c-r-a-b K R AE B|カニ
b-r-u-sh B R AH SH|ブラシ
g-r-a-ss G R AE S|草
p-r-e-ss P R EH S|おす
d-r-e-ss D R EH S|ドレス
t-r-u-ck T R AH K|トラック`},
 {name:'おわりの nd・nt・mp・st・nk',g:[['nd','N+D','ンド','hand','n のあと、軽く d。「ド」の「オ」は言わない。'],['nt','N+T','ント','tent','n のあと、息だけで t。'],['mp','M+P','ンプ','jump','口をとじたまま m → p。'],['st','S+T','スト','best','「ス」の息のあと、軽く t。'],['nk','NG+K','ンク','pink','鼻から「ン」、すぐ k。']],
  w:`h-a-n-d HH AE N D|手
t-e-n-t T EH N T|テント
j-u-m-p JH AH M P|とぶ
b-e-s-t B EH S T|いちばん良い
m-i-l-k M IH L K|牛にゅう
d-e-s-k D EH S K|つくえ
p-i-n-k P IH NG K|ピンク
g-i-f-t G IH F T|おくり物
l-a-m-p L AE M P|ランプ
s-t-r-o-ng S T R AO NG|強い
s-p-r-i-ng S P R IH NG|春・ばね`}],
 test:`s-p-o-t S P AA T|点・場所
s-l-e-d S L EH D|そり
g-r-a-b G R AE B|つかむ
f-l-i-p F L IH P|ひっくり返す
p-l-u-g P L AH G|さしこみプラグ
c-r-u-sh K R AH SH|おしつぶす
m-e-l-t M EH L T|とける
s-a-n-d S AE N D|すな
d-u-s-t D AH S T|ほこり
s-w-i-ng S W IH NG|ゆれる・ブランコ
s-k-i-p S K IH P|とばす
c-a-m-p K AE M P|キャンプ
p-r-i-n-t P R IH N T|いんさつする
d-r-i-n-k D R IH NG K|飲む
b-l-o-ck B L AA K|かたまり・ブロック
s-t-r-a-p S T R AE P|ひも・ベルト`},
{id:5,name:'おわりの e',lead:'おわりの e は読みません。前の母音を「アルファベットの名前」の音に変えます。cap → cape',sets:[
 {name:'a_e',g:[['a_e','EY','エイ','cape','a が「エイ」になる。cap → cape。おわりの e は読まない。']],
  w:`c-a-p-e K EY P _|マント
n-a-m-e N EY M _|名前
c-a-k-e K EY K _|ケーキ
m-a-k-e M EY K _|作る
g-a-m-e G EY M _|ゲーム
t-a-p-e T EY P _|テープ
l-a-t-e L EY T _|おそい
p-l-a-n-e P L EY N _|飛行機`},
 {name:'i_e',g:[['i_e','AY','アイ','pine','i が「アイ」になる。pin → pine。']],
  w:`p-i-n-e P AY N _|松
l-i-k-e L AY K _|好き
t-i-m-e T AY M _|時間
b-i-k-e B AY K _|自転車
f-i-v-e F AY V _|5
k-i-t-e K AY T _|たこ（空にあげる）
r-i-d-e R AY D _|乗る
b-i-t-e B AY T _|かむ`},
 {name:'o_e',g:[['o_e','OW','オウ','hope','o が「オウ」になる。hop → hope。「オー」とのばさない。nose のおわりの s は「ズ」。']],
  w:`h-o-p-e HH OW P _|のぞむ
h-o-m-e HH OW M _|家
n-o-t-e N OW T _|メモ
r-o-p-e R OW P _|ロープ
b-o-n-e B OW N _|ほね
s-t-o-n-e S T OW N _|石
ph-o-n-e F OW N _|電話
n-o-s-e N OW Z _|鼻`},
 {name:'u_e・e_e',g:[['u_e','Y+UW','ユー','cube','u が「ユー」になる。cub → cube。'],['u_e','UW','ウー','tube','t・j・r・l などのあとでは「ウー」。tub → tube。'],['e_e','IY','イー','these','e が「イー」になる。数は少ない。']],
  w:`c-u-b-e K Y+UW B _|立方体
c-u-t-e K Y+UW T _|かわいい
t-u-b-e T UW B _|くだ・チューブ
r-u-l-e R UW L _|きまり
J-u-n-e JH UW N _|6月
th-e-s-e DH IY Z _|これら
th-e-m-e TH IY M _|テーマ`}],
 test:`l-a-k-e L EY K _|湖
g-a-t-e G EY T _|門
w-a-v-e W EY V _|波
s-a-m-e S EY M _|同じ
sh-i-n-e SH AY N _|かがやく
l-i-n-e L AY N _|線
w-i-d-e W AY D _|はばが広い
s-m-i-l-e S M AY L _|ほほえむ
j-o-k-e JH OW K _|じょうだん
s-m-o-k-e S M OW K _|けむり
v-o-t-e V OW T _|投票する
m-u-t-e M Y+UW T _|音を消す
f-l-u-t-e F L UW T _|フルート
r-u-d-e R UW D _|失礼な
P-e-t-e P IY T _|ピート（人の名前）`},
{id:6,name:'2文字で1つの母音',lead:'母音も、2文字でまとめて1つの音になります。',sets:[
 {name:'ai・ay',g:[['ai','EY','エイ','rain','「エイ」。言葉のまん中でよく使う。'],['ay','EY','エイ','day','同じ「エイ」。言葉のおわりでよく使う。']],
  w:`r-ai-n R EY N|雨
d-ay D EY|日
t-r-ai-n T R EY N|電車
p-l-ay P L EY|遊ぶ
w-ai-t W EY T|待つ
s-ay S EY|言う
t-ai-l T EY L|しっぽ
s-t-ay S T EY|とどまる`},
 {name:'ee・ea',g:[['ee','IY','イー','feet','口を横に引いて「イー」と長く。'],['ea','IY','イー','eat','同じ「イー」。']],
  w:`f-ee-t F IY T|足（両方）
ea-t IY T|食べる
t-r-ee T R IY|木
t-ea T IY|お茶
s-l-ee-p S L IY P|ねむる
t-ea-m T IY M|チーム
g-r-ee-n G R IY N|緑
l-ea-f L IY F|葉`},
 {name:'igh・oa',g:[['igh','AY','アイ','night','3文字で1つの「アイ」。gh は読まない。'],['oa','OW','オウ','boat','「オウ」。「ボート」のように「オー」とのばさない。']],
  w:`n-igh-t N AY T|夜
b-oa-t B OW T|ボート
l-igh-t L AY T|明かり
r-oa-d R OW D|道
h-igh HH AY|高い
c-oa-t K OW T|コート
r-igh-t R AY T|右・正しい
s-oa-p S OW P|石けん`},
 {name:'oo',g:[['oo','UW','ウー','moon','くちびるを丸めて「ウー」と長く。'],['oo','UH','ウ','book','短く、力をぬいた「ウ」。k の前は、たいていこちら。']],
  w:`m-oo-n M UW N|月
b-oo-k B UH K|本
f-oo-d F UW D|食べ物
l-oo-k L UH K|見る
z-oo Z UW|動物園
f-oo-t F UH T|足（かた方）
s-p-oo-n S P UW N|スプーン
g-oo-d G UH D|良い`},
 {name:'ou・ow・oi・oy',g:[['ou','AW','アウ','out','「ア」から「ウ」へ、すべるように。'],['ow','AW','アウ','cow','同じ「アウ」。'],['oi','OY','オイ','coin','「オ」から「イ」へ。言葉のまん中。'],['oy','OY','オイ','boy','同じ「オイ」。言葉のおわり。']],
  w:`ou-t AW T|外へ
c-ow K AW|牛
c-oi-n K OY N|コイン
b-oy B OY|男の子
c-l-ou-d K L AW D|雲
d-ow-n D AW N|下へ
oi-l OY L|油
t-oy T OY|おもちゃ
b-r-ow-n B R AW N|茶色
p-oi-n-t P OY N T|指さす・点`}],
 test:`n-ai-l N EY L|つめ・くぎ
p-ai-n-t P EY N T|絵の具でぬる
t-r-ay T R EY|おぼん
sh-ee-p SH IY P|羊
b-ea-ch B IY CH|はま辺
s-w-ee-t S W IY T|あまい
f-igh-t F AY T|たたかう
b-r-igh-t B R AY T|明るい
g-oa-t G OW T|ヤギ
t-oa-s-t T OW S T|トースト
r-oo-f R UW F|屋根
c-oo-k K UH K|料理する
l-ou-d L AW D|音が大きい
c-r-ow-n K R AW N|かんむり
b-oi-l B OY L|わかす・ゆでる
j-oy JH OY|よろこび`},
{id:7,name:'r がつく母音',lead:'母音のあとに r がつくと、2つまとめて新しい音になります。したは、どこにもつけません。',sets:[
 {name:'ar・or',g:[['ar','AA+R','アー','car','口を大きく開けて「アー」。さいごに、したをおくへ引く。'],['or','AO+R','オー','fork','口を丸くして「オー」。さいごに、したをおくへ引く。']],
  w:`c-ar K AA+R|車
f-or-k F AO+R K|フォーク
f-ar-m F AA+R M|農場
s-t-ar S T AA+R|星
c-or-n K AO+R N|トウモロコシ
p-ar-k P AA+R K|公園
s-p-or-t S P AO+R T|スポーツ
sh-or-t SH AO+R T|短い`},
 {name:'er・ir・ur',g:[['er','ER','アー','her','ar とは別の音。口をあまり開けずに「アー」。したは、おくへ引いてどこにもつけない。'],['ir','ER','アー','bird','er と同じ音。'],['ur','ER','アー','turn','これも同じ音。つづりだけがちがう。']],
  w:`h-er HH ER|かの女の
b-ir-d B ER D|鳥
t-ur-n T ER N|曲がる・回る
g-ir-l G ER L|女の子
b-ur-n B ER N|もえる
f-ir-s-t F ER S T|1番目の
s-i-s-t-er S IH S T ER|姉・妹
h-ur-t HH ER T|きずつける
sh-ir-t SH ER T|シャツ`},
 {name:'air・ear',g:[['air','EH+R','エア','chair','「エ」からはじめて、したをおくへ引く。'],['ear','IH+R','イア','ear','「イ」からはじめて、したをおくへ引く。']],
  w:`ch-air CH EH+R|いす
ear IH+R|耳
h-air HH EH+R|かみの毛
h-ear HH IH+R|聞こえる
p-air P EH+R|2つで1組
y-ear Y IH+R|年
air EH+R|空気
n-ear N IH+R|近い`}],
 test:`c-ar-d K AA+R D|カード
sh-ar-p SH AA+R P|するどい
y-ar-d Y AA+R D|庭
s-t-or-m S T AO+R M|あらし
b-or-n B AO+R N|生まれた
n-or-th N AO+R TH|北
f-er-n F ER N|シダ（植物）
d-ir-t D ER T|どろ・土
s-k-ir-t S K ER T|スカート
th-ir-d TH ER D|3番目の
c-ur-l K ER L|まき毛
s-ur-f S ER F|波乗りをする
f-air F EH+R|公平な
s-t-air S T EH+R|階だん（1だん）
f-ear F IH+R|こわさ
c-l-ear K L IH+R|すんだ・はっきりした`},
{id:8,name:'別の読み方と例外',lead:'のこりのつづりと、決まりに合わない単語です。ここまで来れば、主な決まりはぜんぶです。',sets:[
 {name:'aw・al・ew・ue',g:[['aw','AO','オー','saw','口をたてに開けて「オー」。'],['al','AO','オー','ball','ll の前の a は、たいてい「オー」。'],['ew','UW','ウー','new','「ウー」。few のように「ユー」になることもある。'],['ue','UW','ウー','blue','「ウー」。言葉のおわりで使う。']],
  w:`s-aw S AO|見た
b-a-ll B AO L|ボール
n-ew N UW|新しい
b-l-ue B L UW|青
d-r-aw D R AO|絵をかく
t-a-ll T AO L|せが高い
f-ew F Y+UW|少しの
t-r-ue T R UW|本当の`},
 {name:'ow・ea・y の別の音',g:[['ow','OW','オウ','snow','cow の「アウ」のほかに「オウ」もある。'],['ea','EH','エ','bread','eat の「イー」のほかに、短い「エ」もある。'],['y','AY','アイ','my','短い単語のおわりの y は「アイ」。'],['y','IY','イー','happy','長い単語のおわりの y は「イー」。pp・nn は、2文字でも音は1つ。'],['e','IY','イー','me','短い単語のおわりの e は「イー」。o なら「オウ」（go）。']],
  w:`s-n-ow S N OW|雪
b-r-ea-d B R EH D|パン
m-y M AY|わたしの
h-a-pp-y HH AE P IY|うれしい
sh-ow SH OW|見せる
h-ea-d HH EH D|頭
s-k-y S K AY|空
m-e M IY|わたしを
g-o G OW|行く
f-u-nn-y F AH N IY|おかしい`},
 {name:'c・g の別の音と tch・dge',g:[['c','S','ス','city','e・i・y の前の c は「ス」。'],['g','JH','ジ','page','e・i・y の前の g は「ジ」になることが多い。get のような例外もある。'],['tch','CH','チ','catch','3文字で1つの「チ」。ch と同じ音。'],['dge','JH','ジ','bridge','3文字で1つの「ジ」。']],
  w:`c-i-t-y S IH T IY|市・町
f-a-c-e F EY S _|顔
i-c-e AY S _|氷
p-a-g-e P EY JH _|ページ
c-a-tch K AE CH|つかまえる
b-r-i-dge B R IH JH|橋
r-i-c-e R AY S _|米
c-a-g-e K EY JH _|鳥かご
m-a-tch M AE CH|試合・マッチ`},
 {name:'読まない文字',g:[['kn','N','ン','knee','はじめの k は読まない。'],['wr','R','ル','write','はじめの w は読まない。'],['mb','M','ム','lamb','おわりの b は読まない。']],
  w:`kn-ee N IY|ひざ
wr-i-t-e R AY T _|書く
l-a-mb L AE M|子羊
kn-i-f-e N AY F _|ナイフ
wr-o-ng R AO NG|まちがった
th-u-mb TH AH M|親指
kn-o-ck N AA K|ノックする`},
 {name:'決まりに合わない単語 1',odd:true,g:[['the','DH+AH','ザ','the','「ダ」と「ザ」の間の音。したを歯で軽くはさんで、短く言う。'],['said','S+EH+D','セッド','said','ai なのに「エイ」ではなく「エ」。「セッド」。'],['was','W+AH+Z','ワズ','was','a なのに、短い「ア」。s は「ズ」。'],['one','W+AH+N','ワン','one','「ワン」。つづりに w はないのに、w の音で始まる。'],['two','T+UW','トゥー','two','w は読まない。「トゥー」。'],['you','Y+UW','ユー','you','ou なのに「アウ」ではなく「ウー」。y と合わせて「ユー」。']],
  w:`the DH+AH|その
said S+EH+D|言った
was W+AH+Z|〜だった
one W+AH+N|1
two T+UW|2
you Y+UW|あなた`},
 {name:'決まりに合わない単語 2',odd:true,g:[['what','W+AH+T','ワット','what','wh は「ウ」。a なのに、短い「ア」に近い。'],['who','HH+UW','フー','who','wh なのに h の音。w を読まずに「フー」。'],['have','HH+AE+V','ハヴ','have','おわりに e があるのに、a は「エイ」にならない。cat の a と同じ。'],['come','K+AH+M','カム','come','おわりに e があるのに、o は「オウ」にならない。短い「ア」。'],['does','D+AH+Z','ダズ','does','oe なのに、短い「ア」。s は「ズ」。'],['they','DH+EY','ゼイ','they','ey で「エイ」。th は、声を出すほう。']],
  w:`what W+AH+T|何
who HH+UW|だれ
have HH+AE+V|持っている
come K+AH+M|来る
does D+AH+Z|〜する
they DH+EY|かれら`}],
 test:`c-l-aw K L AO|（動物の）つめ
h-a-ll HH AO L|ホール・ろう下
c-r-ew K R UW|乗組員
c-l-ue K L UW|手がかり
s-l-ow S L OW|おそい
s-p-r-ea-d S P R EH D|広げる
d-r-y D R AY|かわいた
l-u-ck-y L AH K IY|運が良い
s-p-a-c-e S P EY S _|うちゅう・すき間
n-i-c-e N AY S _|すてきな
s-t-a-g-e S T EY JH _|ぶ台
h-e-dge HH EH JH|生けがき
p-a-tch P AE CH|つぎ当て
kn-i-t N IH T|あむ
wr-a-p R AE P|包む
c-r-u-mb K R AH M|パンくず`}];
const parse=(t,lv,set)=>t.trim().split('\n').map(l=>{const [a,m]=l.split('|');const [c,...p]=a.split(' ');const ch=c.split('-');if(ch.length!==p.length)throw Error('数が合わない '+l);
 return {w:ch.join(''),ch,ph:p.map(x=>x==='_'?[]:x.split('+')),m,lv,set};});
export const LEVELS=RAW.map(L=>({...L,sets:L.sets.map((s,i)=>({...s,w:parse(s.w,L.id,i)})),test:parse(L.test,L.id,-1)}));
export const ALL=LEVELS.flatMap(L=>[...L.sets.flatMap(s=>s.w),...L.test]);
export const phones=x=>x.ph.flat();
// 決まりに合わない単語の、1語ずつのコツ
export const ODD=Object.fromEntries(LEVELS[7].sets.filter(s=>s.odd).flatMap(s=>s.g.map(g=>[g[0],g[4]])));
