const puppeteer = require('puppeteer');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

async function scrapeNahledovky() {
  const browser = await puppeteer.launch({ headless: true });

  const url = 'https://www.nahledovky.cz/pm/425078/94686512/?display=all';

  try {
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: 'networkidle2' });

    // Extract image data
    const images = await page.evaluate(() => {
      const imgElements = Array.from(document.querySelectorAll('img'));
      const imgData = imgElements.map((img, index) => ({
        index,
        src: img.src,
        alt: img.alt || '',
        title: img.title || '',
        width: img.width,
        height: img.height,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        className: img.className,
        id: img.id || ''
      }));

      // Also look for links that might contain image URLs
      const links = Array.from(document.querySelectorAll('a')).map(a => a.href).filter(href => href && (href.includes('.jpg') || href.includes('.jpeg') || href.includes('.png')));

      // Look for any elements with background images
      const bgImages = [];
      document.querySelectorAll('*').forEach(el => {
        const style = window.getComputedStyle(el);
        const bg = style.backgroundImage;
        if (bg && bg !== 'none' && bg.includes('url(')) {
          const url = bg.match(/url\(["']?(.*?)["']?\)/)?.[1];
          if (url && (url.includes('.jpg') || url.includes('.jpeg') || url.includes('.png'))) {
            bgImages.push(url);
          }
        }
      });

      return { imgData, links, bgImages };
    });

    console.log(`Found ${images.imgData.length} img elements, ${images.links.length} image links, ${images.bgImages.length} background images`);

    // Save image info
    fs.writeFileSync('../data/nahledovky_images.json', JSON.stringify(images, null, 2));

    // Create directory for images
    const imagesDir = 'nahledovky_full_quality_images';
    if (!fs.existsSync(imagesDir)) {
      fs.mkdirSync(imagesDir);
    }

    // Collect all unique image URLs
    const allImageUrls = new Set();

    // Add img src (skip UI images)
    images.imgData.forEach(img => {
      if (img.src && (img.src.includes('.jpg') || img.src.includes('.jpeg') || img.src.includes('.png')) &&
          !img.src.includes('/js/') && !img.src.includes('/img/')) {
        allImageUrls.add(img.src);
      }
    });

    // Add links
    images.links.forEach(link => allImageUrls.add(link));

    // Add background images (property images) - optimize for quality
    images.bgImages.forEach(bg => {
      if (bg.includes('/min/')) {
        // Remove /min/ to get full quality images
        const fullQualityUrl = bg.replace('/min/', '/');
        allImageUrls.add(fullQualityUrl);
      } else {
        allImageUrls.add(bg);
      }
    });

    console.log(`Found ${allImageUrls.size} unique image URLs`);

    // Download images
    const downloadPromises = Array.from(allImageUrls).map(async (url, index) => {
      try {
        // Try to get higher quality by modifying URL if possible
        let downloadUrl = url;

        // For nahledovky.cz, images might have parameters for size
        // Remove or modify size parameters to get full resolution
        if (downloadUrl.includes('width=') || downloadUrl.includes('height=')) {
          // Remove width/height params to get original size
          downloadUrl = downloadUrl.replace(/&width=\d+/g, '').replace(/&height=\d+/g, '');
        }

        console.log(`Downloading ${downloadUrl}`);

        const response = await axios.get(downloadUrl, {
          responseType: 'stream',
          timeout: 30000,
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
          }
        });

        const urlPath = new URL(downloadUrl).pathname;
        const ext = path.extname(urlPath) || '.jpg';
        const filename = `nahledovky_image_${index}${ext}`;
        const filepath = path.join(imagesDir, filename);

        const writer = fs.createWriteStream(filepath);
        response.data.pipe(writer);

        return new Promise((resolve, reject) => {
          writer.on('finish', () => resolve(filepath));
          writer.on('error', reject);
        });

      } catch (error) {
        console.error(`Failed to download image ${index}: ${url} - ${error.message}`);
        return null;
      }
    });

    const results = await Promise.allSettled(downloadPromises);
    const successful = results.filter(r => r.status === 'fulfilled' && r.value).length;

    console.log(`Downloaded ${successful} out of ${allImageUrls.size} images to ${imagesDir}/`);

  } catch (error) {
    console.error('Scraping failed:', error);
  } finally {
    await browser.close();
  }
}

scrapeNahledovky();