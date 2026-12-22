// 空の値のボタンは「準備中」と表示して押せなくなる（site.js）。
// サイトの仮の値は、ここ1か所にまとめてある。公開前に置き換える（README.md の「公開前に差し替えるもの」）。
// ここに無い値（ドメインと価格の表記）は HTML の中にあり、README の手順で一括置換する。
window.BONSAI_SITE = {
  // デスクトップ版のダウンロードの先（例: GitHub Releases や Polar のファイル配布のページ）
  downloadMac: '',
  downloadWindows: '',
  // Web 版を開く（無料で始めるボタンの先。購入は Web 版のアプリの中から）
  openWeb: 'https://app.bonsai-mind.app',
  // デスクトップ版のライセンス（5,000円＋税の買い切り）の購入（Polar の決済リンク）
  buyDesktop: '',
  // iPhone・iPad 版（App Store のページ）
  appStore: '',
  // 問い合わせ先（mailto: に使う）。空のままなら、リンクは「よくある質問」へ飛ぶ
  supportEmail: '',
};
