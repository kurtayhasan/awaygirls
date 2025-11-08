import { generateHeader, generateFooter } from '../components/layout.js';
import { generateAdSenseBanner } from '../components/adsense.js';
import { generateCookieBanner } from '../components/cookie-banner.js';

export async function generateGuidesPage() {
  const header = generateHeader('guides');
  const footer = generateFooter();
  
  const adBanner1 = generateAdSenseBanner('1234567890', 'auto', true);
  const adBanner2 = generateAdSenseBanner('0987654321', 'rectangle', true);
  const cookieBanner = generateCookieBanner();

  const guides = [
    {
      title: "Solo Travel in Japan: Complete Safety Guide",
      excerpt: "Discover the safest cities and essential tips for women traveling alone in Japan. From Tokyo's bustling streets to Kyoto's serene temples.",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Asia",
      rating: "4.9",
      readTime: "8 min read",
      difficulty: "Easy",
      safety: "Very Safe"
    },
    {
      title: "Iceland Road Trip: Women's Safety Tips",
      excerpt: "Everything you need to know about safe solo travel in Iceland. From Reykjavik to the Northern Lights, travel with confidence.",
      image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73c6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Europe",
      rating: "4.8",
      readTime: "12 min read",
      difficulty: "Medium",
      safety: "Very Safe"
    },
    {
      title: "Southeast Asia Backpacking: Safety First",
      excerpt: "Navigate Thailand, Vietnam, and Cambodia safely as a solo female traveler. Essential safety tips and cultural insights.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Southeast Asia",
      rating: "4.7",
      readTime: "15 min read",
      difficulty: "Medium",
      safety: "Safe"
    },
    {
      title: "New Zealand Adventure: Solo Hiking Guide",
      excerpt: "Explore New Zealand's stunning landscapes safely. From Milford Sound to Queenstown, your complete hiking safety guide.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Oceania",
      rating: "4.9",
      readTime: "10 min read",
      difficulty: "Hard",
      safety: "Very Safe"
    },
    {
      title: "Costa Rica Solo Travel: Pura Vida Experience",
      excerpt: "Experience Costa Rica's natural beauty safely. From beaches to rainforests, your guide to solo female travel in Central America.",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Central America",
      rating: "4.6",
      readTime: "11 min read",
      difficulty: "Easy",
      safety: "Safe"
    },
    {
      title: "Portugal Road Trip: Safe Solo Adventures",
      excerpt: "Discover Portugal's coastal beauty and historic cities safely. Complete guide to solo female travel in Portugal.",
      image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Europe",
      rating: "4.8",
      readTime: "9 min read",
      difficulty: "Easy",
      safety: "Very Safe"
    }
  ];

  const guideCards = guides.map(guide => `
    <div class="guide-card">
      <div class="guide-image">
        <img src="${guide.image}" alt="${guide.title}" loading="lazy">
        <div class="guide-category">${guide.category}</div>
        <div class="guide-rating">⭐ ${guide.rating}</div>
      </div>
      <div class="guide-content">
        <h3>${guide.title}</h3>
        <p>${guide.excerpt}</p>
        <div class="guide-meta">
          <span class="read-time">📖 ${guide.readTime}</span>
          <span class="difficulty">${guide.difficulty}</span>
          <span class="safety ${guide.safety.toLowerCase().replace(' ', '-')}">${guide.safety}</span>
        </div>
        <a href="guides.html#guide-${guide.id}" class="guide-link">Rehberi Oku →</a>
      </div>
    </div>
  `).join('\n                ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Travel Guides for Women | Safe Destinations & Solo Travel Tips</title>
    <meta name="description" content="Comprehensive travel guides for women travelers. Discover safe destinations, solo travel tips, and expert advice for your next adventure.">
    <meta name="keywords" content="travel guides women, solo travel destinations, safe travel tips, women travel safety">
    
    <!-- Open Graph -->
    <meta property="og:title" content="Travel Guides for Women | Away Girls">
    <meta property="og:description" content="Comprehensive travel guides for women travelers. Discover safe destinations and expert advice.">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://awaygirls.com/guides.html">
    
    <!-- Favicon -->
    <link rel="icon" href="favicon.ico">
    <link rel="manifest" href="site.webmanifest">
    
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- CSS -->
    <link rel="stylesheet" href="css/style.css">
    
    <!-- AdSense -->
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5280507999154958" crossorigin="anonymous"></script>
</head>
<body>
    ${header}
    
    <!-- Hero Section -->
    <section class="page-hero">
        <div class="container">
            <h1>Travel Guides for Women</h1>
            <p>Discover safe destinations, expert tips, and comprehensive guides designed specifically for women travelers.</p>
        </div>
    </section>
    
    ${adBanner1}
    
    <!-- Guides Grid -->
    <section class="guides-section">
        <div class="container">
            <div class="guides-grid">
                ${guideCards}
            </div>
        </div>
    </section>
    
    ${adBanner2}
    
    <!-- CTA Section -->
    <section class="cta-section">
        <div class="container">
            <h2>Can't Find What You're Looking For?</h2>
            <p>Request a custom travel guide for your destination or get personalized safety advice.</p>
            <a href="contact.html" class="btn btn-primary">Request Custom Guide</a>
        </div>
    </section>
    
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
