import { chromium } from 'playwright';

async function checkHero() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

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
    // Check a few project detail pages
    const projectIds = ['project-1', 'project-7', 'project-10'];

    for (const projectId of projectIds) {
      await page.goto(`http://localhost:5186/works/${projectId}`, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(1000);

      // Check the hero image element directly
      const heroCheck = await page.evaluate(() => {
        const hero = document.querySelector('.hero-image');
        if (!hero) return { found: false, reason: 'No .hero-image element' };

        const style = hero.getAttribute('style') || '';
        const hasBgImage = style.includes('background-image');

        // Also check the inner div
        const innerDiv = hero.querySelector('div');
        const innerStyle = innerDiv ? innerDiv.getAttribute('style') || '' : '';
        const innerHasBgImage = innerStyle.includes('background-image');

        return {
          found: true,
          heroStyle: style.substring(0, 200),
          innerStyle: innerStyle.substring(0, 200),
          heroHasBgImage: hasBgImage,
          innerHasBgImage: innerHasBgImage
        };
      });

      console.log(`Project: ${projectId}`);
      console.log(`  Hero found: ${heroCheck.found}`);
      if (heroCheck.found) {
        console.log(`  Hero has background-image in style: ${heroCheck.heroHasBgImage}`);
        console.log(`  Inner div has background-image: ${heroCheck.innerHasBgImage}`);
        console.log(`  Hero style preview: ${heroCheck.heroStyle}`);
        console.log(`  Inner style preview: ${heroCheck.innerStyle}`);
      }
    }

  } catch (e) {
    console.error('Error:', e.message);
  }

  await browser.close();
}

checkHero();