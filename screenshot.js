const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const filePath = path.resolve(__dirname, 'index.html');
  const fileUrl = 'file://' + filePath;

  const browser = await chromium.launch({ headless: true });

  // Desktop screenshot (1440px)
  const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const desktopPage = await desktopContext.newPage();
  await desktopPage.goto(fileUrl, { waitUntil: 'networkidle' });
  await desktopPage.evaluate(() => window.scrollTo(0, 0));
  await desktopPage.waitForTimeout(500);
  await desktopPage.screenshot({ path: path.resolve(__dirname, 'screenshot-desktop.png'), fullPage: true });
  console.log('Desktop screenshot saved: screenshot-desktop.png');
  await desktopContext.close();

  // Mobile screenshot (375px)
  const mobileContext = await browser.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2 });
  const mobilePage = await mobileContext.newPage();
  await mobilePage.goto(fileUrl, { waitUntil: 'networkidle' });
  await mobilePage.evaluate(() => window.scrollTo(0, 0));
  await mobilePage.waitForTimeout(500);
  await mobilePage.screenshot({ path: path.resolve(__dirname, 'screenshot-mobile.png'), fullPage: true });
  console.log('Mobile screenshot saved: screenshot-mobile.png');
  await mobileContext.close();

  await browser.close();
  console.log('Done!');
})();
