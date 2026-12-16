// 段2（AIの深掘り）のサーバー（Apps Script のウェブアプリの URL）。空のときは「見本の動き」（AI を使わず、決まった文で聞く）。
// まっさんが Apps Script を公開したら、その URL（https://script.google.com/macros/s/…/exec）をここに入れる。
window.KMC3_CFG = {
  gasUrl: "",
  deepQids: ["shibou"]   // 段2が使える質問（12/21 の見せる版は「志望理由」だけ。サーバーの DEEP_QIDS と合わせる）
};
