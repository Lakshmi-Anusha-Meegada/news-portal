const puppeteer = require('puppeteer');
const chromeLauncher = require('chrome-launcher');
const fs = require('fs');

(async () => {
  console.log('🤖 Locating Chrome and starting Articles Page audit...');
  
  const lighthouseModule = await import('lighthouse');
  const lighthouse = lighthouseModule.default || lighthouseModule.lighthouse || lighthouseModule;

  const chrome = await chromeLauncher.launch({ chromeFlags: ['--headless', '--no-sandbox'] });
  
  const browser = await puppeteer.connect({
    browserURL: `http://127.0.0.1:${chrome.port}`
  });
  
  const appUrl = 'http://localhost:3000/articles';

  const { lhr } = await lighthouse(appUrl, {
    port: chrome.port,
    output: 'json',
    logLevel: 'info',
  });

  if (!fs.existsSync('performance-reports')) {
    fs.mkdirSync('performance-reports');
  }
  fs.writeFileSync('performance-reports/articles-lighthouse.json', JSON.stringify(lhr, null, 2));
  
  console.log(`\n🎯 [Articles Page] Performance Score: ${lhr.categories.performance.score * 100}`);
  console.log(`🎯 [Articles Page] Accessibility Score: ${lhr.categories.accessibility.score * 100}`);
  
  await browser.disconnect();
  
  // Safely attempt cleanup without stopping execution if Windows locks the temp folder
  try {
    await chrome.kill();
  } catch (e) {
    console.log('⚠️ Temporary profile folder cleanup skipped by system permissions.');
  }
})();