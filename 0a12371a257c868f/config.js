// サーバー（Apps Script のウェブアプリの URL）。空のときは「見本の動き」（AI を使わず、決まった文で動く・回数はこの端末の中で数える）。
// まっさんが Apps Script を公開したら、その URL（https://script.google.com/macros/s/…/exec）をここに入れる。
window.KMC3_CFG = {
  gasUrl: "",
  total: 10,        // 売る単位：面接練習10回分（サーバーがあるときは、サーバーの数を出す）
  kouhyou: 2,       // 先生の講評は2回まで（追加はなし）
  vendors: "OpenAI（米国）"   // 考える側を Claude にしたら「OpenAI・Anthropic（どちらも米国）」に（同意書と合わせる）
};
