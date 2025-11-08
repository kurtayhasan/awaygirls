export function generateFeaturedGuides() {
  const guides = [
    {
      title: "Solo Travel in Japan: Complete Safety Guide",
      excerpt: "Discover the safest cities and essential tips for women traveling alone in Japan. From Tokyo's bustling streets to Kyoto's serene temples.",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Asia",
      rating: "4.9",
      readTime: "8 min read",
      difficulty: "Easy",
      href: "guides.html"
    },
    {
      title: "Iceland Road Trip: Women's Safety Tips",
      excerpt: "Everything you need to know about safe solo travel in Iceland. From Reykjavik to the Northern Lights, travel with confidence.",
      image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73c6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Europe",
      rating: "4.8",
      readTime: "12 min read",
      difficulty: "Medium",
      href: "guides.html"
    },
    {
      title: "Southeast Asia Backpacking: Safety First",
      excerpt: "Navigate Thailand, Vietnam, and Cambodia safely as a solo female traveler. Essential safety tips and cultural insights.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Southeast Asia",
      rating: "4.7",
      readTime: "15 min read",
      difficulty: "Medium",
      href: "guides.html"
    },
    {
      title: "New Zealand Adventure: Solo Hiking Guide",
      excerpt: "Explore New Zealand's stunning landscapes safely. From Milford Sound to Queenstown, your complete hiking safety guide.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Oceania",
      rating: "4.9",
      readTime: "10 min read",
      difficulty: "Hard",
      href: "guides.html"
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
        </div>
         <a href="guides.html#guide-${guide.id || 1}" class="guide-link">Read Guide →</a>
      </div>
    </div>
  `).join('\n                ');

  return `<!-- Featured Guides -->
    <section class="featured-guides">
        <div class="container">
            <div class="section-header">
                 <h2 class="section-title">Featured Travel Guides</h2>
                 <p class="section-description">
                     Discover our most popular travel guides, carefully curated for women travelers seeking safe and memorable adventures.
                 </p>
            </div>
            <div class="guides-grid">
                ${guideCards}
            </div>
            <div class="section-cta">
                 <a href="guides.html" class="btn btn-primary">View All Guides</a>
            </div>
        </div>
    </section>`;
}
