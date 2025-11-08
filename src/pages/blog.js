import { generateHeader, generateFooter } from '../components/layout.js';
import { generateAdSenseBanner } from '../components/adsense.js';
import { generateCookieBanner } from '../components/cookie-banner.js';

export async function generateBlogPage() {
  const header = generateHeader('blog');
  const footer = generateFooter();
  
  const adBanner1 = generateAdSenseBanner('1234567890', 'auto', true);
  const adBanner2 = generateAdSenseBanner('0987654321', 'rectangle', true);
  const cookieBanner = generateCookieBanner();

  const blogPosts = [
    {
      title: "Solo in Tokyo: A Week of Safe Adventures in Japan's Capital",
      excerpt: "Discover how I spent an incredible week exploring Tokyo alone, from the bustling streets of Shibuya to the peaceful temples of Asakusa. Learn essential safety tips and cultural insights for women traveling solo in Japan.",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Sarah Chen",
      date: "2024-01-15",
      readTime: "8 min read",
      category: "Asia",
      tags: ["Japan", "Solo Travel", "Safety", "Culture"],
      featured: true
    },
    {
      title: "Iceland's Ring Road: A Solo Female's 10-Day Adventure",
      excerpt: "Follow my journey around Iceland's famous Ring Road, from the dramatic waterfalls of the south to the geothermal wonders of the north. Essential tips for driving solo in Iceland and staying safe in remote areas.",
      image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73c6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Emma Rodriguez",
      date: "2024-01-10",
      readTime: "12 min read",
      category: "Europe",
      tags: ["Iceland", "Road Trip", "Nature", "Adventure"],
      featured: true
    },
    {
      title: "Southeast Asia Backpacking: 30 Days of Solo Female Travel",
      excerpt: "My complete guide to backpacking through Thailand, Vietnam, and Cambodia as a solo female traveler. From safety concerns to budget tips, everything you need to know for an unforgettable adventure.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Maya Patel",
      date: "2024-01-05",
      readTime: "15 min read",
      category: "Southeast Asia",
      tags: ["Backpacking", "Budget Travel", "Safety", "Culture"],
      featured: false
    },
    {
      title: "New Zealand's Great Walks: Hiking Solo as a Woman",
      excerpt: "Experience New Zealand's most famous hiking trails through the eyes of a solo female hiker. Safety tips, gear recommendations, and the incredible beauty of Milford Track and Routeburn Track.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Jessica Thompson",
      date: "2024-01-01",
      readTime: "10 min read",
      category: "Oceania",
      tags: ["Hiking", "Nature", "Adventure", "Safety"],
      featured: false
    },
    {
      title: "Costa Rica Solo: Pura Vida and Personal Safety",
      excerpt: "Discover Costa Rica's natural wonders while staying safe as a solo female traveler. From the beaches of Manuel Antonio to the cloud forests of Monteverde, learn how to enjoy this beautiful country safely.",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Alexandra Kim",
      date: "2023-12-28",
      readTime: "11 min read",
      category: "Central America",
      tags: ["Nature", "Beaches", "Wildlife", "Safety"],
      featured: false
    },
    {
      title: "Portugal's Coastal Route: A Solo Road Trip Adventure",
      excerpt: "Explore Portugal's stunning coastline from Porto to Lagos, discovering hidden beaches, charming towns, and delicious cuisine. Essential tips for solo female road tripping in Portugal.",
      image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Isabella Santos",
      date: "2023-12-20",
      readTime: "9 min read",
      category: "Europe",
      tags: ["Road Trip", "Coast", "Culture", "Food"],
      featured: false
    }
  ];

  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  const featuredCards = featuredPosts.map(post => `
    <article class="blog-card featured">
      <div class="blog-image">
        <img src="${post.image}" alt="${post.title}" loading="lazy">
        <div class="blog-category">${post.category}</div>
        <div class="blog-featured">Featured</div>
      </div>
      <div class="blog-content">
        <div class="blog-meta">
          <span class="author">👤 ${post.author}</span>
          <span class="date">📅 ${new Date(post.date).toLocaleDateString()}</span>
          <span class="read-time">⏱️ ${post.readTime}</span>
        </div>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <div class="blog-tags">
          ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <a href="blog.html#story-${post.id}" class="blog-link">Hikayenin Devamını Oku →</a>
      </div>
    </article>
  `).join('\n                ');

  const regularCards = regularPosts.map(post => `
    <article class="blog-card">
      <div class="blog-image">
        <img src="${post.image}" alt="${post.title}" loading="lazy">
        <div class="blog-category">${post.category}</div>
      </div>
      <div class="blog-content">
        <div class="blog-meta">
          <span class="author">👤 ${post.author}</span>
          <span class="date">📅 ${new Date(post.date).toLocaleDateString()}</span>
          <span class="read-time">⏱️ ${post.readTime}</span>
        </div>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <div class="blog-tags">
          ${post.tags.slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <a href="blog.html#story-${post.id}" class="blog-link">Devamını Oku →</a>
      </div>
    </article>
  `).join('\n                ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Travel Blog for Women | Solo Travel Stories & Tips</title>
    <meta name="description" content="Read inspiring travel stories, safety tips, and destination guides written by and for women travelers. Real experiences, practical advice.">
    <meta name="keywords" content="women travel blog, solo travel stories, travel tips women, female travel experiences">
    
    <!-- Open Graph -->
    <meta property="og:title" content="Travel Blog for Women | Away Girls">
    <meta property="og:description" content="Read inspiring travel stories, safety tips, and destination guides written by and for women travelers.">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://awaygirls.com/blog.html">
    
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
    <section class="page-hero blog-hero">
        <div class="container">
            <div class="hero-content">
                <h1>Travel Blog</h1>
                <p>Real stories, practical tips, and inspiring adventures from women travelers around the world. Learn from our experiences and plan your next safe adventure.</p>
                <div class="hero-features">
                    <div class="feature">👤 Real Stories</div>
                    <div class="feature">🏷️ Expert Tips</div>
                    <div class="feature">🚀 Inspiring Adventures</div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Filter Section -->
    <section class="filter-section">
        <div class="container">
            <div class="filter-buttons">
                <button class="filter-btn active">All</button>
                <button class="filter-btn">Asia</button>
                <button class="filter-btn">Europe</button>
                <button class="filter-btn">Southeast Asia</button>
                <button class="filter-btn">Oceania</button>
                <button class="filter-btn">Central America</button>
            </div>
        </div>
    </section>
    
    ${adBanner1}
    
    <!-- Featured Posts -->
    <section class="featured-posts-section">
        <div class="container">
            <h2>Featured Stories</h2>
            <div class="featured-grid">
                ${featuredCards}
            </div>
        </div>
    </section>
    
    ${adBanner2}
    
    <!-- Regular Posts -->
    <section class="regular-posts-section">
        <div class="container">
            <h2>More Stories</h2>
            <div class="posts-grid">
                ${regularCards}
            </div>
        </div>
    </section>
    
    <!-- Newsletter CTA -->
    <section class="newsletter-cta">
        <div class="container">
            <h2>Never Miss a Story</h2>
            <p>Subscribe to our newsletter and get the latest travel stories, safety tips, and exclusive content delivered to your inbox.</p>
            <form class="newsletter-form">
                <input type="email" placeholder="Enter your email" required>
                <button type="submit" class="btn btn-primary">Subscribe</button>
            </form>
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
