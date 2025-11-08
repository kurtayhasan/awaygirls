import { generateHeader, generateFooter } from '../components/layout.js';
import { generateAdSenseBanner } from '../components/adsense.js';
import { generateCookieBanner } from '../components/cookie-banner.js';

export async function generateFlightsPage() {
  const header = generateHeader('flights');
  const footer = generateFooter();
  
  const adBanner1 = generateAdSenseBanner('1234567890', 'auto', true);
  const adBanner2 = generateAdSenseBanner('0987654321', 'rectangle', true);
  const cookieBanner = generateCookieBanner();

  const flightDeals = [
    {
      route: 'New York → Tokyo',
      price: '$650',
      originalPrice: '$850',
      airline: 'Japan Airlines',
      duration: '14h 30m',
      stops: 'Direct',
      validUntil: 'Dec 31, 2024'
    },
    {
      route: 'London → Sydney',
      price: '$1,200',
      originalPrice: '$1,500',
      airline: 'Qatar Airways',
      duration: '22h 15m',
      stops: '1 Stop',
      validUntil: 'Jan 15, 2025'
    },
    {
      route: 'Los Angeles → Paris',
      price: '$480',
      originalPrice: '$650',
      airline: 'Air France',
      duration: '11h 45m',
      stops: 'Direct',
      validUntil: 'Dec 20, 2024'
    },
    {
      route: 'Toronto → Barcelona',
      price: '$420',
      originalPrice: '$580',
      airline: 'Lufthansa',
      duration: '9h 20m',
      stops: '1 Stop',
      validUntil: 'Jan 10, 2025'
    }
  ];

  const airlines = [
    { name: 'Singapore Airlines', rating: '4.8', safety: 'Excellent', womenFriendly: true },
    { name: 'Qatar Airways', rating: '4.7', safety: 'Excellent', womenFriendly: true },
    { name: 'Emirates', rating: '4.6', safety: 'Very Good', womenFriendly: true },
    { name: 'Lufthansa', rating: '4.5', safety: 'Very Good', womenFriendly: true },
    { name: 'Air New Zealand', rating: '4.7', safety: 'Excellent', womenFriendly: true },
    { name: 'Japan Airlines', rating: '4.6', safety: 'Excellent', womenFriendly: true }
  ];

  const flightTips = [
    {
      title: 'Best Time to Book Flights',
      tips: [
        'Book domestic flights 1-3 months in advance',
        'International flights: 2-8 months ahead',
        'Tuesday and Wednesday are often cheapest days',
        'Avoid booking on weekends',
        'Use price tracking tools and alerts'
      ]
    },
    {
      title: 'Seat Selection for Safety',
      tips: [
        'Aisle seats for easy access and quick exits',
        'Avoid middle seats when traveling alone',
        'Window seats for personal space and control',
        'Exit row seats for extra legroom and safety',
        'Consider bulkhead seats for families'
      ]
    },
    {
      title: 'Airline Safety for Women',
      tips: [
        'Research airline safety records and policies',
        'Choose airlines with good customer service',
        'Check airline policies on harassment',
        'Consider direct flights when possible',
        'Read reviews from other female travelers'
      ]
    },
    {
      title: 'Packing for Flights',
      tips: [
        'Pack essentials in carry-on only',
        'Bring comfort items for long flights',
        'Pack a change of clothes in carry-on',
        'Include safety items in personal bag',
        'Follow TSA guidelines for liquids'
      ]
    }
  ];

  const dealCards = flightDeals.map(deal => `
    <div class="deal-card">
      <div class="deal-header">
        <div class="deal-route">${deal.route}</div>
        <div class="deal-airline">${deal.airline}</div>
      </div>
      <div class="deal-price">
        <span class="current-price">${deal.price}</span>
        <span class="original-price">${deal.originalPrice}</span>
      </div>
      <div class="deal-details">
        <div class="deal-duration">⏱️ ${deal.duration}</div>
        <div class="deal-stops">✈️ ${deal.stops}</div>
      </div>
      <div class="deal-validity">Valid until ${deal.validUntil}</div>
      <button class="btn btn-primary deal-button">Book This Deal</button>
    </div>
  `).join('\n                ');

  const airlineCards = airlines.map(airline => `
    <div class="airline-card">
      <div class="airline-header">
        <div class="airline-logo">✈️</div>
        <div class="airline-rating">
          <span class="rating">⭐ ${airline.rating}</span>
          <span class="safety ${airline.safety.toLowerCase().replace(' ', '-')}">${airline.safety}</span>
        </div>
      </div>
      <h3>${airline.name}</h3>
      <div class="airline-status">
        <span>Women-Friendly</span>
        <span class="verified">✅ Verified</span>
      </div>
    </div>
  `).join('\n                ');

  const tipCards = flightTips.map(tip => `
    <div class="tip-card">
      <h3>${tip.title}</h3>
      <ul>
        ${tip.tips.map(item => `<li>${item}</li>`).join('')}
      </ul>
    </div>
  `).join('\n                ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Flight Deals & Booking Tips for Women Travelers | Away Girls</title>
    <meta name="description" content="Find the best flight deals and booking tips for women travelers. Expert advice on airline safety, seat selection, and travel hacks.">
    <meta name="keywords" content="flight deals, airline booking tips, women travel flights, flight safety tips">
    
    <!-- Open Graph -->
    <meta property="og:title" content="Flight Deals & Booking Tips | Away Girls">
    <meta property="og:description" content="Find the best flight deals and booking tips for women travelers.">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://awaygirls.com/flights.html">
    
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
    <section class="page-hero flights-hero">
        <div class="container">
            <div class="hero-content">
                <div class="hero-icon">✈️</div>
                <h1>Flight Deals & Tips</h1>
                <p>Find the best flight deals and expert booking tips designed specifically for women travelers. Fly safely, comfortably, and affordably.</p>
                <div class="hero-features">
                    <div class="feature">💰 Best Deals</div>
                    <div class="feature">🛡️ Safety First</div>
                    <div class="feature">⭐ Expert Tips</div>
                </div>
            </div>
        </div>
    </section>
    
    <!-- Flight Search -->
    <section class="flight-search-section">
        <div class="container">
            <div class="search-widget">
                <h2>Find Your Perfect Flight</h2>
                <form class="search-form">
                    <div class="form-group">
                        <label>From</label>
                        <input type="text" placeholder="City or Airport">
                    </div>
                    <div class="form-group">
                        <label>To</label>
                        <input type="text" placeholder="City or Airport">
                    </div>
                    <div class="form-group">
                        <label>Departure</label>
                        <input type="date">
                    </div>
                    <div class="form-group">
                        <button type="submit" class="btn btn-primary">Search Flights</button>
                    </div>
                </form>
            </div>
        </div>
    </section>
    
    ${adBanner1}
    
    <!-- Current Deals -->
    <section class="deals-section">
        <div class="container">
            <div class="section-header">
                <h2>Current Flight Deals</h2>
                <p>Handpicked deals from women-friendly airlines with excellent safety records.</p>
            </div>
            <div class="deals-grid">
                ${dealCards}
            </div>
        </div>
    </section>
    
    ${adBanner2}
    
    <!-- Flight Tips -->
    <section class="tips-section">
        <div class="container">
            <div class="section-header">
                <h2>Expert Flight Tips</h2>
                <p>Essential advice for booking, flying, and staying safe in the air.</p>
            </div>
            <div class="tips-grid">
                ${tipCards}
            </div>
        </div>
    </section>
    
    <!-- Women-Friendly Airlines -->
    <section class="airlines-section">
        <div class="container">
            <div class="section-header">
                <h2>Women-Friendly Airlines</h2>
                <p>Airlines with excellent safety records and policies that prioritize women travelers.</p>
            </div>
            <div class="airlines-grid">
                ${airlineCards}
            </div>
        </div>
    </section>
    
    <!-- CTA Section -->
    <section class="cta-section">
        <div class="container">
            <h2>Ready to Book Your Next Adventure?</h2>
            <p>Get personalized flight recommendations and exclusive deals for women travelers.</p>
            <div class="cta-buttons">
                <a href="#" class="btn btn-primary">Get Flight Alerts</a>
                <a href="#" class="btn btn-secondary">Download Travel App</a>
            </div>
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
