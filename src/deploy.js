import { mkdir, copyFile, writeFile } from 'fs/promises';
import { join } from 'path';

console.log('🚀 Deploying Away Girls static website...');

const sourceDir = 'public';
const deployDir = 'deploy';

try {
  // Create deploy directory
  await mkdir(deployDir, { recursive: true });
  
  // Copy all files from public to deploy
  const files = [
    'index.html',
    'guides.html', 
    'safety.html',
    'flights.html',
    'blog.html',
    'contact.html',
    'privacy.html',
    'terms.html',
    'rss.xml',
    'sitemap.xml',
    'robots.txt',
    'favicon.ico',
    'site.webmanifest'
  ];
  
  for (const file of files) {
    try {
      await copyFile(join(sourceDir, file), join(deployDir, file));
      console.log(`✅ Copied ${file}`);
    } catch (error) {
      console.log(`⚠️ Could not copy ${file}: ${error.message}`);
    }
  }
  
  // Copy directories
  const dirs = ['css', 'js'];
  
  for (const dir of dirs) {
    try {
      await mkdir(join(deployDir, dir), { recursive: true });
      
      // Copy CSS files
      if (dir === 'css') {
        await copyFile(join(sourceDir, dir, 'style.css'), join(deployDir, dir, 'style.css'));
        console.log(`✅ Copied ${dir}/style.css`);
      }
      
      // Copy JS files
      if (dir === 'js') {
        await copyFile(join(sourceDir, dir, 'script.js'), join(deployDir, dir, 'script.js'));
        console.log(`✅ Copied ${dir}/script.js`);
      }
    } catch (error) {
      console.log(`⚠️ Could not copy ${dir}/: ${error.message}`);
    }
  }
  
  // Create deployment info
  const deployInfo = {
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    files: files.length,
    directories: dirs.length
  };
  
  await writeFile(join(deployDir, 'deploy-info.json'), JSON.stringify(deployInfo, null, 2));
  
  console.log('✅ Deployment files ready in deploy/ directory');
  console.log('📁 You can now upload the contents of deploy/ to your web server');
  console.log('🌐 Your website is ready to go live!');
  
} catch (error) {
  console.error('❌ Deployment failed:', error.message);
  process.exit(1);
}
