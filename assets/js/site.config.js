// 空の値のボタンは「準備中」と表示して押せなくなる（site.js）。
// サイトの仮の値は、ここ1か所にまとめてある。公開前に置き換える（README.md の「置き換える値」）。
// ここに無い値（ドメインと価格の表記）は HTML の中にあり、README の手順で一括置換する。
window.BONSAI_SITE = {
  // ダウンロードの先（例: GitHub Releases や Polar のファイル配布のページ）
  downloadMac: '',
  downloadWindows: '',
  // Pro の購入（Polar の決済リンク）
  buyPro: '',
  // Pro の2週間無料体験（Polar の0円の体験用商品の決済リンク）
  trialPro: '',
  // 問い合わせ先（mailto: に使う）。空のままなら、リンクは「よくある質問」へ飛ぶ
  supportEmail: '',
};
