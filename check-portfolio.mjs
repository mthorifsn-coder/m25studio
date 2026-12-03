import { chromium } from 'playwright';

async function checkPortfolio() {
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
    await page.goto('http://localhost:5182', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(2000);

    // Scroll to works section
    await page.evaluate(() => {
      const works = document.getElementById('works');
      if (works) works.scrollIntoView();
    });
    await page.waitForTimeout(1000);

    // Check for all 12 project images
    const projectImages = await page.evaluate(() => {
      const images = document.querySelectorAll('#works img, #works [style*="background-image"]');
      return Array.from(images).map(el => {
        if (el.tagName === 'IMG') {
          return el.src;
        } else {
          const style = window.getComputedStyle(el);
          return style.backgroundImage;
        }
      });
    });

    console.log('=== PORTFOLIO IMAGES CHECK ===');
    console.log(`Found ${projectImages.length} images in Works section`);
    projectImages.forEach((src, i) => console.log(`  ${i + 1}. ${src}`));

    // Check category filter buttons
    const filterButtons = await page.evaluate(() => {
      const buttons = document.querySelectorAll('#works button[role="tab"]');
      return Array.from(buttons).map(b => b.textContent?.trim());
    });
    console.log('\n=== CATEGORY FILTER BUTTONS ===');
    filterButtons.forEach(btn => console.log(`  - ${btn}`));

    // Test category filtering
    console.log('\n=== TESTING CATEGORY FILTERS ===');
    for (const category of ['all', 'foodbeverage', 'automotive', 'productcommercial']) {
      const button = await page.$(`#works button[role="tab"]:has-text("${category}")`) ||
                       await page.$(`#works button[role="tab"]:has-text("${category.charAt(0).toUpperCase() + category.slice(1)}")`);
      if (button) {
        await button.click();
        await page.waitForTimeout(500);
        const visibleCards = await page.evaluate(() => {
          const cards = document.querySelectorAll('#projects-grid > div');
          return cards.length;
        });
        console.log(`  Category "${category}": ${visibleCards} projects visible`);
      }
    }

    console.log('\nErrors:', errors.length);

  } catch (e) {
    console.error('Error:', e.message);
  }

  await browser.close();
}

checkPortfolio();