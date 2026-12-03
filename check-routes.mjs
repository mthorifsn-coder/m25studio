import { chromium } from 'playwright';

async function checkRoutes() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const routes = ['/', '/works/project-1', '/about', '/expertise', '/contact'];

  for (const route of routes) {
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    page.on('pageerror', error => {
      errors.push(error.message);
    });

    try {
      await page.goto(`http://localhost:5180${route}`, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(1000);

      const rootContent = await page.evaluate(() => {
        const root = document.getElementById('root');
        return root ? root.innerHTML.length : 0;
      });

      console.log(`Route: ${route}`);
      console.log(`  Root content length: ${rootContent}`);
      console.log(`  Errors: ${errors.length}`);
      if (errors.length > 0) {
        errors.forEach(e => console.log(`    - ${e}`));
      }
    } catch (e) {
      console.log(`Route: ${route} - ERROR: ${e.message}`);
    }
  }

  await browser.close();
}

checkRoutes();