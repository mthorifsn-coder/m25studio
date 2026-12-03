import { chromium } from 'playwright';

async function checkPortfolioAll() {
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
    // Go to main page first
    await page.goto('http://localhost:5189', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(2000);

    // Scroll to works section
    await page.evaluate(() => {
      const works = document.getElementById('works');
      if (works) works.scrollIntoView();
    });
    await page.waitForTimeout(1000);

    // Test category filtering
    console.log('=== TESTING ALL CATEGORY FILTERS ===');
    const categories = ['all', 'foodbeverage', 'automotive', 'productcommercial', 'uiux', 'graphic', 'web', 'video', 'motion'];

    for (const category of categories) {
      const buttonTexts = {
        'all': 'All',
        'foodbeverage': 'Food & Beverage',
        'automotive': 'Automotive',
        'productcommercial': 'Product & Commercial',
        'uiux': 'UI/UX Design',
        'graphic': 'Graphic Design',
        'web': 'Web Development',
        'video': 'Video Editing',
        'motion': 'Motion Graphics',
      };

      const buttons = await page.$$('#works button[role="tab"]');
      let button = null;
      for (const btn of buttons) {
        const text = await btn.textContent();
        if (text?.trim() === buttonTexts[category]) {
          button = btn;
          break;
        }
      }

      if (button) {
        await button.click();
        await page.waitForTimeout(500);
        const visibleCards = await page.evaluate(() => {
          const cards = document.querySelectorAll('#projects-grid > div');
          return cards.length;
        });
        console.log(`  Category "${category}" ("${buttonTexts[category]}"): ${visibleCards} projects visible`);
      } else {
        console.log(`  Category "${category}": BUTTON NOT FOUND`);
      }
    }

    // Test project detail pages
    console.log('\n=== TESTING PROJECT DETAIL PAGES ===');
    const projectIds = ['project-1', 'project-2', 'project-3', 'project-4', 'project-5', 'project-6',
                       'project-7', 'project-8', 'project-9', 'project-10', 'project-11', 'project-12'];

    for (const projectId of projectIds) {
      try {
        await page.goto(`http://localhost:5189/works/${projectId}`, { waitUntil: 'networkidle', timeout: 30000 });
        await page.waitForTimeout(1000);

        const title = await page.evaluate(() => {
          const h1 = document.querySelector('main h1');
          return h1?.textContent || 'NO TITLE';
        });

        const heroImage = await page.evaluate(() => {
          const hero = document.querySelector('.hero-image');
          if (!hero) return 'NO HERO';

          const innerDiv = hero.querySelector('div');
          if (!innerDiv) return 'NO INNER DIV';

          const computedStyle = window.getComputedStyle(innerDiv);
          const bgImage = computedStyle.backgroundImage;
          return bgImage.includes('url') ? 'LOADED' : 'MISSING';
        });

        console.log(`  ${projectId}: "${title}" - Hero: ${heroImage}`);
      } catch (e) {
        console.log(`  ${projectId}: ERROR - ${e.message}`);
      }
    }

    console.log('\nErrors:', errors.length);

  } catch (e) {
    console.error('Error:', e.message);
  }

  await browser.close();
}

checkPortfolioAll();