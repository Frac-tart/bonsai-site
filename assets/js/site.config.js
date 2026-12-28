// 空の値のボタンは「準備中」と表示して押せなくなる（site.js）。
// サイトの仮の値は、ここ1か所にまとめてある。公開前に置き換える（README.md の「公開前に差し替えるもの」）。
// ここに無い値（ドメインと価格の表記）は HTML の中にあり、README の手順で一括置換する。
window.BONSAI_SITE = {
  // デスクトップ版のダウンロードの先（例: GitHub Releases や Polar のファイル配布のページ）
  downloadMac: 'https://github.com/Frac-tart/bonsai-site/releases/download/v0.9.0/Bonsai-mind-0.9.0-mac.dmg',
  downloadWindows: '',
  // デスクトップ版のライセンスキーの申し込み先（Polar。ベータの間は0円）
  buyDesktop: 'https://buy.polar.sh/polar_cl_MxHWYSMxujrVKrLjOuYtFdmhKJKxL2MverLuF3DeDpC',
  // iPhone・iPad 版（App Store のページ）
  appStore: '',
  // 開発の応援（Ko-fi のページ）。空の間は、フッターのリンクを出さない
  tip: 'https://ko-fi.com/frac_tart',
  // 問い合わせ先（mailto: に使う）
  supportEmail: 'support@bonsai-mind.app',
};
