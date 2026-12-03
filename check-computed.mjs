import { chromium } from 'playwright';

async function checkComputed() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    await page.goto('http://localhost:5187/works/project-1', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(2000);

    // Check computed styles
    const check = await page.evaluate(() => {
      const hero = document.querySelector('.hero-image');
      if (!hero) return { error: 'No .hero-image element' };

      const innerDiv = hero.querySelector('div');
      if (!innerDiv) return { error: 'No inner div' };

      // Get computed style
      const computedStyle = window.getComputedStyle(innerDiv);
      const bgImage = computedStyle.backgroundImage;
      const bgSize = computedStyle.backgroundSize;
      const bgPosition = computedStyle.backgroundPosition;

      // Also check inline style
      const inlineStyle = innerDiv.getAttribute('style') || '';

      return {
        computedBgImage: bgImage,
        computedBgSize: bgSize,
        computedBgPosition: bgPosition,
        inlineStyle: inlineStyle,
        className: innerDiv.className
      };
    });

    console.log('=== COMPUTED STYLE CHECK ===');
    console.log('Background Image:', check.computedBgImage);
    console.log('Background Size:', check.computedBgSize);
    console.log('Background Position:', check.computedBgPosition);
    console.log('Inline Style:', check.inlineStyle);
    console.log('Class Name:', check.className);

    // Also check if image loads
    const imgCheck = await page.evaluate(() => {
      const hero = document.querySelector('.hero-image');
      const innerDiv = hero?.querySelector('div');
      if (!innerDiv) return { error: 'No elements' };

      // Try to create an image with the same src to test loading
      const bgImage = window.getComputedStyle(innerDiv).backgroundImage;
      const match = bgImage.match(/url\(["']?([^"')]+)["']?\)/);
      if (match) {
        const url = match[1];
        const img = new Image();
        img.src = url;
        return new Promise(resolve => {
          img.onload = () => resolve({ loaded: true, url, width: img.width, height: img.height });
          img.onerror = () => resolve({ loaded: false, url });
          setTimeout(() => resolve({ loaded: false, url, error: 'timeout' }), 5000);
        });
      }
      return { error: 'No background image found in computed style' };
    });

    console.log('\n=== IMAGE LOAD TEST ===');
    console.log(imgCheck);

  } catch (e) {
    console.error('Error:', e.message);
  }

  await browser.close();
}

checkComputed();