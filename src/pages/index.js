import { generateHead } from '../components/head.js';
import { generateHeader, generateFooter } from '../components/layout.js';
import { generateHeroSection } from '../components/hero.js';
import { generateFeaturedGuides } from '../components/featured-guides.js';
import { generateRSSNews } from '../components/rss-news.js';
import { generateNewsletter } from '../components/newsletter.js';
import { generateAdSenseBanner } from '../components/adsense.js';
import { generateCookieBanner } from '../components/cookie-banner.js';

export async function generateIndexPage() {
  const header = generateHeader('home');
  const footer = generateFooter();
  const hero = generateHeroSection();
  const featuredGuides = generateFeaturedGuides();
  const rssNews = generateRSSNews();
  const newsletter = generateNewsletter();
  
  const adBanner1 = generateAdSenseBanner('1234567890', 'auto', true);
  const adBanner2 = generateAdSenseBanner('0987654321', 'rectangle', true);
  const adBanner3 = generateAdSenseBanner('1122334455', 'auto', true);
  const cookieBanner = generateCookieBanner();

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Away Girls - Safe Travel for Women | Solo Travel Guides & Tips</title>
    <meta name="description" content="Discover safe travel destinations and expert tips for women travelers. Solo travel guides, safety tips, flight deals, and inspiring stories from around the world.">
    <meta name="keywords" content="women travel, solo travel, safe travel, travel guides, women safety, travel tips, female travel">
    
    <!-- Open Graph -->
    <meta property="og:title" content="Away Girls - Safe Travel for Women">
    <meta property="og:description" content="Discover safe travel destinations and expert tips for women travelers.">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://awaygirls.com">
    <meta property="og:image" content="https://awaygirls.com/images/og-image.jpg">
    
    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Away Girls - Safe Travel for Women">
    <meta name="twitter:description" content="Discover safe travel destinations and expert tips for women travelers.">
    <meta name="twitter:image" content="https://awaygirls.com/images/og-image.jpg">
    
    <!-- Favicon -->
    <link rel="icon" href="favicon.ico">
    <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
    <link rel="icon" type="image/png" sizes="32x32" href="favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="16x16" href="favicon-16x16.png">
    <link rel="manifest" href="site.webmanifest">
    
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- CSS -->
    <link rel="stylesheet" href="css/style.css">
    
    <!-- Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-T9WVJ43NG7"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-T9WVJ43NG7');
    </script>
    
    <!-- AdSense -->
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5280507999154958" crossorigin="anonymous"></script>
    <meta name="google-adsense-account" content="ca-pub-5280507999154958">
    <meta name="google-adsense-platform-account" content="ca-host-pub-2644536267352236">
    
    <!-- Structured Data -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      "name": "Away Girls",
      "description": "Safe travel guides and tips for women travelers",
      "url": "https://awaygirls.com",
      "logo": "https://awaygirls.com/images/logo.png",
      "sameAs": [
        "https://facebook.com/awaygirls",
        "https://twitter.com/awaygirls",
        "https://instagram.com/awaygirls"
      ],
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "New York",
        "addressRegion": "NY",
        "addressCountry": "US"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+1-555-123-4567",
        "contactType": "customer service",
        "email": "hello@awaygirls.com"
      }
    }
    </script>
</head>
<body>
    ${header}
    
    ${hero}
    
    ${adBanner1}
    
    ${featuredGuides}
    
    ${adBanner2}
    
    ${rssNews}
    
    ${newsletter}
    
    ${adBanner3}
    
    ${footer}
    
    <!-- Cookie Banner -->
    ${cookieBanner}
    
    <!-- JavaScript -->
    <script src="js/script.js"></script>
    <script>
        (adsbygoogle = window.adsbygoogle || []).push({});
    </script>
</body>
</html>`;
}
