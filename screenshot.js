// === スクリーンショット撮影スクリプト ===
// ローカルのHTMLファイルを開いてスクリーンショットを撮影する
// 使い方: node screenshot.js [ファイル名] [ビューポート幅]

const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  // コマンドライン引数からファイル名とビューポート幅を取得
  const fileName = process.argv[2] || 'index.html';
  const viewportWidth = parseInt(process.argv[3]) || 1280;

  const filePath = path.resolve(__dirname, fileName);
  const fileUrl = `file:///${filePath.replace(/\\/g, '/')}`;

  console.log(`撮影対象: ${fileName}`);
  console.log(`ビューポート幅: ${viewportWidth}px`);

  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  // ビューポート設定
  await page.setViewport({ width: viewportWidth, height: 800 });

  // ページ読み込み（ネットワークが安定するまで待機）
  await page.goto(fileUrl, { waitUntil: 'networkidle0', timeout: 30000 });

  // アニメーション完了を待つ
  await new Promise(resolve => setTimeout(resolve, 2000));

  // フルページスクリーンショットを撮影
  const outputName = `screenshot_${viewportWidth}w.png`;
  await page.screenshot({ path: outputName, fullPage: true });

  console.log(`保存完了: ${outputName}`);

  await browser.close();
})();
