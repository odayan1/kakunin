// やまなし クリスタル クエスト：本物の 写真（2026-12-06 追加）
// すべて Wikimedia Commons の 写真（CC0・CC BY・CC BY-SA と、国土交通省の 空中写真）。幅 640px に 縮小して 使用。
// pos＝小さく 切り取る ときに 見せる 所／kind＝写真でなく 絵のとき「絵」
// cap＝写真の 説明（ボスの あとの 問題の 答えが 見えないよう、町の 名前は 書かない）／by＝撮った人・作者／lic＝ライセンス／page＝出典ページ
const PHOTOS = {
 "suisho": {
  "src": "photos/suisho.jpg",
  "cap": "水晶（すいしょう）の 結晶。とうめいで、6つの 面が ある 柱の 形に そだつ 石（写真は アメリカで とれた 水晶）",
  "by": "Rob Lavinsky, iRocks.com",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Quartz-153471.jpg"
 },
 "kinpusan": {
  "src": "photos/kinpusan.jpg",
  "cap": "金峰山（きんぷさん）。長野県との さかいに ある 山（西がわから 見たところ）",
  "by": "Σ64",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Mt.Kinpu_from_West_01.jpg"
 },
 "shosenkyo": {
  "src": "photos/shosenkyo.jpg",
  "cap": "昇仙峡（しょうせんきょう）の 覚円峰（かくえんぽう）。秋の 紅葉",
  "by": "Captain76",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Kakuenpou_in_autumn.jpg"
 },
 "kofujo": {
  "src": "photos/kofujo.jpg",
  "cap": "甲府城（舞鶴城公園）の 石垣と 広場",
  "by": "江戸村のとくぞう",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Kofu_Castle_201904q.jpg"
 },
 "sengen": {
  "src": "photos/sengen.jpg",
  "cap": "北口本宮冨士浅間神社の 大鳥居",
  "by": "江戸村のとくぞう",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Kitaguchi_Hongu_Fuji_Sengen_jinja_Torii.jpg"
 },
 "udon": {
  "src": "photos/udon.jpg",
  "cap": "吉田のうどん（キャベツが のる、こしの 強い うどん）",
  "by": "Ocdp",
  "lic": "CC0（パブリックドメイン）",
  "licUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Yoshida_udon_001.jpg"
 },
 "linear": {
  "src": "photos/linear.jpg",
  "cap": "リニア見学センターから 見た リニアモーターカー",
  "by": "くろふね",
  "lic": "CC BY 3.0",
  "licUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:%E5%B1%B1%E6%A2%A8%E3%83%AA%E3%83%8B%E3%82%A2%E8%A6%8B%E5%AD%A6%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC_-_panoramio_(1).jpg"
 },
 "nanatsugama": {
  "src": "photos/nanatsugama.jpg",
  "cap": "西沢渓谷の 七ツ釜五段の滝",
  "by": "osappy",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Nishizawa-nanatsugama2.jpg"
 },
 "fruitpark-yakei": {
  "src": "photos/fruitpark-yakei.jpg",
  "cap": "笛吹川フルーツ公園から 見た 夜景",
  "by": "Yasu",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Night_view_from_Yamanashi_Fuefukigawa_Fruit_Park.jpg"
 },
 "saruhashi": {
  "src": "photos/saruhashi.jpg",
  "cap": "猿橋（さるはし）。谷に 橋の 足を 立てず、両がわの 岸から 木を つき出して かけてある",
  "by": "Aimaimyi",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Saruhashi_-01.jpg"
 },
 "saruhashi-hiroshige": {
  "src": "photos/saruhashi-hiroshige.jpg",
  "cap": "歌川広重「甲陽猿橋之図」。江戸時代の 浮世絵に えがかれた 猿橋（メトロポリタン美術館）",
  "by": "歌川広重（メトロポリタン美術館 所蔵）",
  "lic": "CC0（パブリックドメイン）",
  "licUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:%E3%80%8C%E7%94%B2%E9%99%BD%E7%8C%BF%E6%A9%8B%E4%B9%8B%E5%9B%B3%E3%80%8D-The_Monkey_Bridge_in_Kai_Province_(K%C5%8Dy%C5%8D_Saruhashi_no_zu)_MET_DP335039.jpg",
  "kind": "絵",
  "pos": "center 30%"
 },
 "takeda-hachiman": {
  "src": "photos/takeda-hachiman.jpg",
  "cap": "武田八幡宮（たけだ はちまんぐう）",
  "by": "Shouichin",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:TAKEDAHACHIMANGU.JPG"
 },
 "kitadake": {
  "src": "photos/kitadake.jpg",
  "cap": "北岳（きただけ）。日本で 2番目に 高い 山",
  "by": "alpsdake",
  "lic": "CC0（パブリックドメイン）",
  "licUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Mount_Kita_from_Mount_Nakashirane_2001-10-03.JPG"
 },
 "yatsugatake": {
  "src": "photos/yatsugatake.jpg",
  "cap": "八ヶ岳（やつがたけ）",
  "by": "663highland",
  "lic": "CC BY 2.5",
  "licUrl": "https://creativecommons.org/licenses/by/2.5",
  "page": "https://commons.wikimedia.org/wiki/File:150720_Southern_Yatsugatake_Volcanic_Group_at_Hokuto_Yamanashi_pref_Japan03n.jpg"
 },
 "shingenzutsumi": {
  "src": "photos/shingenzutsumi.jpg",
  "cap": "信玄堤と 釜無川",
  "by": "Sakaori",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Shingen_embankment_and_Kamanashi_River.JPG"
 },
 "katsunuma-budo": {
  "src": "photos/katsunuma-budo.jpg",
  "cap": "勝沼の ぶどう",
  "by": "Douglas Perkins",
  "lic": "CC BY 4.0",
  "licUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Grapes_in_Katsunuma.jpg"
 },
 "erinji": {
  "src": "photos/erinji.jpg",
  "cap": "恵林寺（えりんじ）の 三門",
  "by": "さかおり",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Erinji_main_gate.JPG"
 },
 "fujikawa-sora": {
  "src": "photos/fujikawa-sora.jpg",
  "cap": "空から 見た 富士川の はじまり（1978年）。甲府盆地の 川が 集まって 流れ出していく",
  "by": "国土交通省",
  "lic": "国土交通省「国土画像情報（カラー空中写真）」",
  "licUrl": "",
  "page": "https://commons.wikimedia.org/wiki/File:Fuji-river_that_begins_to_flow_from_the_Kofu_basin.JPG"
 },
 "akasawa": {
  "src": "photos/akasawa.jpg",
  "cap": "赤沢宿（あかさわしゅく）の 古い 宿",
  "by": "Sakaori",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Old_accommodations_Osakaya_in_Akasawa_and_Mt.Shichimen-san.JPG"
 },
 "kuonji": {
  "src": "photos/kuonji.jpg",
  "cap": "身延山久遠寺の しだれ桜",
  "by": "Koichi Shibata",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:A_Great_Cherry_tree_at_Kuonji-Temple_-_panoramio.jpg"
 },
 "chabatake": {
  "src": "photos/chabatake.jpg",
  "cap": "茶畑（ちゃばたけ）",
  "by": "浅野ます道",
  "lic": "CC BY 3.0",
  "licUrl": "https://creativecommons.org/licenses/by/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:%E8%8C%B6%E7%95%91%EF%BC%88%E6%9C%AC%E6%9D%91%EF%BC%89_-_panoramio.jpg"
 },
 "doshi": {
  "src": "photos/doshi.jpg",
  "cap": "山あいの 田んぼと 山",
  "by": "Σ64",
  "lic": "CC BY 4.0",
  "licUrl": "https://creativecommons.org/licenses/by/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Paddy_field_in_Doshi,_Yamanashi_01.jpg"
 },
 "mitsutoge": {
  "src": "photos/mitsutoge.jpg",
  "cap": "三ツ峠山（みつとうげやま）",
  "by": "Alpsdake",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mount_Mitsutoge.JPG"
 },
 "oshino": {
  "src": "photos/oshino.jpg",
  "cap": "忍野八海（おしのはっかい）の 池",
  "by": "lumoplank",
  "lic": "CC0（パブリックドメイン）",
  "licUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Oshino_Hakkai_-_Oshino6874.jpg"
 },
 "oshino-wakuike": {
  "src": "photos/oshino-wakuike.jpg",
  "cap": "忍野八海の 湧池（わくいけ）。富士山の 地下を 長い 時間 流れてきた 水が わき出している",
  "by": "663highland",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:231028_Waku-ike_Oshino_Hakkai_springs_Oshino_Yamanashi_pref_Japan01s3.jpg"
 },
 "yamanakako": {
  "src": "photos/yamanakako.jpg",
  "cap": "山中湖と 富士山",
  "by": "Alpsdake",
  "lic": "CC0（パブリックドメイン）",
  "licUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Mount_Fuji_from_Lake_Yamanaka_1995-7-30.jpg"
 },
 "hyoketsu": {
  "src": "photos/hyoketsu.jpg",
  "cap": "鳴沢氷穴（なるさわひょうけつ）の 中の 氷",
  "by": "Osumi Akari",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Icicle_in_Narusawa_Ice_Cave.jpg"
 },
 "kawaguchiko": {
  "src": "photos/kawaguchiko.jpg",
  "cap": "河口湖と 富士山",
  "by": "Suicasmo",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mount_Fuji_from_Lake_Kawaguchi_20170206.jpg"
 },
 "aokigahara": {
  "src": "photos/aokigahara.jpg",
  "cap": "青木ヶ原樹海（あおきがはらじゅかい）の 森",
  "by": "Guilhem Vellut",
  "lic": "CC BY 2.0",
  "licUrl": "https://creativecommons.org/licenses/by/2.0",
  "page": "https://commons.wikimedia.org/wiki/File:Aokigahara_Forest_(10863169686).jpg"
 },
 "kosuge": {
  "src": "photos/kosuge.jpg",
  "cap": "山あいの 村の けしき",
  "by": "っ",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:View_of_Kosuge_Village.jpg"
 },
 "tabagawa": {
  "src": "photos/tabagawa.jpg",
  "cap": "丹波川（たばがわ）。多摩川の 上流",
  "by": "っ",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "page": "https://commons.wikimedia.org/wiki/File:Tama_River,_Tabayama,_Yamanashi,_Japan.jpg",
  "pos": "right bottom"
 },
 "kofubonchi": {
  "src": "photos/kofubonchi.jpg",
  "cap": "甲府盆地と 富士山。まわりを 山に かこまれた 盆地",
  "by": "さかおり",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:From_Fruit_park_the_view_of_Kofu_basin_and_Mt._Fuji.jpg"
 },
 "j-arakura": {
  "src": "photos/j-arakura.jpg",
  "cap": "新倉の 糸魚川―静岡構造線。がけに 大きな 断層が 見える（国の 天然記念物）",
  "by": "Sakaori",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Arakura_Fault_of_the_Itoigawa-Shizuoka_Tectonic_Line.JPG"
 },
 "j-choshizuka": {
  "src": "photos/j-choshizuka.jpg",
  "cap": "銚子塚古墳（ちょうしづか こふん）。長さ 169mの 前方後円墳",
  "by": "Saigen Jiro",
  "lic": "CC0（パブリックドメイン）",
  "licUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  "page": "https://commons.wikimedia.org/wiki/File:Kai_Choshizuka_Kofun_zenkei.JPG"
 },
 "j-tsutsuji": {
  "src": "photos/j-tsutsuji.jpg",
  "cap": "躑躅ヶ崎館（武田氏館跡）の 水堀",
  "by": "monado",
  "lic": "CC BY-SA 2.5",
  "licUrl": "https://creativecommons.org/licenses/by-sa/2.5",
  "page": "https://commons.wikimedia.org/wiki/File:Tsutsujigasaki_Castle_Mizubori.jpg"
 },
 "j-katsuyori": {
  "src": "photos/j-katsuyori.jpg",
  "cap": "景徳院に ある 武田勝頼の お墓",
  "by": "Sakaori",
  "lic": "CC BY-SA 3.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/3.0",
  "page": "https://commons.wikimedia.org/wiki/File:Grave_of_Takeda_Katsuyori.JPG"
 },
 "j-daigahara": {
  "src": "photos/j-daigahara.jpg",
  "cap": "台ヶ原宿の 町なみ（甲州街道の 宿場）",
  "by": "小石川人晃",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Daigahara-juku_(Hokuto_City,_Yamanashi_Prefecture)_April_29,_2026_08.jpg"
 },
 "j-ryuken": {
  "src": "photos/j-ryuken.jpg",
  "cap": "龍憲（りゅうけん）セラー。明治の ワインの 貯蔵庫",
  "by": "Asturio Cantabrio",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Ryuken_Cellar_ac_(1).jpg"
 },
 "j-L0": {
  "src": "photos/j-L0.jpg",
  "cap": "山梨リニア実験線を 走る L0系（エルゼロけい）",
  "by": "Hisagi",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:JR_Central_SCMaglev_L0_Series_Shinkansen_201408081006.jpg"
 },
 "j-misaka": {
  "src": "photos/mitsutoge.jpg",
  "cap": "御坂山地（みさかさんち）の 三ツ峠山",
  "by": "Alpsdake",
  "lic": "CC BY-SA 4.0",
  "licUrl": "https://creativecommons.org/licenses/by-sa/4.0",
  "page": "https://commons.wikimedia.org/wiki/File:Mount_Mitsutoge.JPG"
 }
};
// 町の 顔（TOWN_INFO の faces）→ 写真。キーは 問題の キーと 同じ「f:町コード:顔の番号」
const FACE_PHOTO = {"f:19201:1": "shosenkyo", "f:19201:2": "kofujo", "f:19202:0": "sengen", "f:19202:1": "udon", "f:19204:0": "linear", "f:19205:0": "nanatsugama", "f:19205:1": "fruitpark-yakei", "f:19206:0": "saruhashi", "f:19207:1": "takeda-hachiman", "f:19208:0": "kitadake", "f:19209:0": "yatsugatake", "f:19210:0": "shingenzutsumi", "f:19211:1": "kofubonchi", "f:19213:0": "katsunuma-budo", "f:19213:1": "erinji", "f:19346:0": "fujikawa-sora", "f:19364:1": "akasawa", "f:19365:0": "kuonji", "f:19366:0": "chabatake", "f:19368:0": "fujikawa-sora", "f:19422:0": "doshi", "f:19423:1": "mitsutoge", "f:19424:0": "oshino", "f:19425:0": "yamanakako", "f:19429:0": "hyoketsu", "f:19430:0": "kawaguchiko", "f:19430:1": "aokigahara", "f:19442:0": "kosuge", "f:19443:0": "tabagawa"};
// ボス・水晶の賢者（b:9）・時の旅（j:ステージ:問題）の 問題 → 答えたあとに 出す 写真
const Q_PHOTO = {"j:0:2": "j-arakura","j:1:2": "j-choshizuka","j:2:0": "j-tsutsuji","j:2:3": "j-katsuyori","j:2:4": "erinji","j:3:3": "akasawa","j:4:1": "saruhashi","j:4:2": "j-daigahara","j:5:1": "j-ryuken","j:6:1": "j-L0","j:6:5": "kofubonchi", "b:9:0": "kinpusan", "b:9:1": "suisho", "b:0:1": "shingenzutsumi", "b:0:2": "shingenzutsumi", "b:1:0": "katsunuma-budo", "b:1:3": "kofubonchi", "b:2:0": "fujikawa-sora", "b:2:2": "fujikawa-sora", "b:3:2": "oshino-wakuike", "b:3:3": "oshino-wakuike", "b:3:4": "yamanakako", "b:3:5": "kawaguchiko", "b:4:3": "saruhashi", "b:4:4": "saruhashi-hiroshige", "b:4:5": "saruhashi"};
// なぜの巻物（地域の番号・kofu）→ 写真
const SCROLL_PHOTO = {"0": "shingenzutsumi", "1": "kofubonchi", "2": "fujikawa-sora", "3": "oshino-wakuike", "4": "saruhashi-hiroshige", "kofu": "suisho"};
