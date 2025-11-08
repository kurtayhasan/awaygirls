import { mkdir, writeFile, rm } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputDir = join(__dirname, '../public');

// Ensure output directory exists
await mkdir(outputDir, { recursive: true });

// Import page generators
import { generateIndexPage } from './pages/index.js';
import { generateGuidesPage } from './pages/guides.js';
import { generateSafetyPage } from './pages/safety.js';
import { generateFlightsPage } from './pages/flights.js';
import { generateBlogPage } from './pages/blog.js';
import { generateContactPage } from './pages/contact.js';
import { generatePrivacyPage } from './pages/privacy.js';
import { generateTermsPage } from './pages/terms.js';
import { generateRSSFeed } from './feeds/rss.js';
import { generateSitemap } from './seo/sitemap.js';
import { generateRobotsTxt } from './seo/robots.js';

console.log('🚀 Building Away Girls static website...');

// Generate all pages
const pages = [
  { name: 'index', generator: generateIndexPage, path: 'index.html' },
  { name: 'guides', generator: generateGuidesPage, path: 'guides.html' },
  { name: 'safety', generator: generateSafetyPage, path: 'safety.html' },
  { name: 'flights', generator: generateFlightsPage, path: 'flights.html' },
  { name: 'blog', generator: generateBlogPage, path: 'blog.html' },
  { name: 'contact', generator: generateContactPage, path: 'contact.html' },
  { name: 'privacy', generator: generatePrivacyPage, path: 'privacy.html' },
  { name: 'terms', generator: generateTermsPage, path: 'terms.html' }
];

// Generate English pages only
console.log(`🌍 Generating pages for EN...`);

for (const page of pages) {
  console.log(`📄 Generating ${page.name} page...`);
  const content = await page.generator();
  await writeFile(join(outputDir, page.path), content);
}

// Generate RSS feed
console.log('📡 Generating RSS feed...');
const rssContent = await generateRSSFeed();
await writeFile(join(outputDir, 'rss.xml'), rssContent);

// Generate sitemap
console.log('🗺️ Generating sitemap...');
const sitemapContent = await generateSitemap();
await writeFile(join(outputDir, 'sitemap.xml'), sitemapContent);

// Generate robots.txt
console.log('🤖 Generating robots.txt...');
const robotsContent = await generateRobotsTxt();
await writeFile(join(outputDir, 'robots.txt'), robotsContent);

// Copy static assets
console.log('📁 Copying static assets...');
await copyStaticAssets();

console.log('✅ Build complete! Static files generated in public/ directory');
console.log('🌐 Ready for deployment!');

async function copyStaticAssets() {
  const assets = [
    'css/style.css',
    'js/script.js',
    'favicon.ico',
    'site.webmanifest',
    'public/file.svg',
    'public/globe.svg',
    'public/next.svg',
    'public/vercel.svg',
    'public/window.svg'
  ];

  for (const asset of assets) {
    try {
      const sourcePath = join(__dirname, '..', asset);
      const targetPath = join(outputDir, asset.replace('public/', ''));
      
      // Create target directory if it doesn't exist
      await mkdir(dirname(targetPath), { recursive: true });
      
      // Copy file
      const content = await Bun.file(sourcePath).text();
      await writeFile(targetPath, content);
    } catch (error) {
      console.warn(`⚠️ Could not copy ${asset}: ${error.message}`);
    }
  }
}
