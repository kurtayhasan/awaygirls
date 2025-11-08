export function generateHeader(activePage = 'Home') {
  
  const navigation = [
    { name: 'Home', href: 'index.html', key: 'home' },
    { name: 'Guides', href: 'guides.html', key: 'guides' },
    { name: 'Safety', href: 'safety.html', key: 'safety' },
    { name: 'Flights', href: 'flights.html', key: 'flights' },
    { name: 'Blog', href: 'blog.html', key: 'blog' },
    { name: 'Contact', href: 'contact.html', key: 'contact' }
  ];

  const navItems = navigation.map(item => 
    `<a href="${item.href}" class="nav-link ${activePage === item.key ? 'active' : ''}">${item.name}</a>`
  ).join('\n                    ');

  return `<!-- Header -->
    <header class="header">
        <nav class="nav">
            <div class="nav-container">
                <div class="nav-logo">
                    <div class="logo-icon">✈️</div>
                    <span class="logo-text">Away Girls</span>
                </div>
                <div class="nav-menu" id="nav-menu">
                    ${navItems}
                </div>
                <div class="nav-toggle" id="nav-toggle">
                    <span class="bar"></span>
                    <span class="bar"></span>
                    <span class="bar"></span>
                </div>
            </div>
        </nav>
    </header>`;
}

export function generateFooter() {
  return `<!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <div class="footer-logo">
                        <div class="logo-icon">✈️</div>
                        <span class="logo-text">Away Girls</span>
                    </div>
                    <p>Empowering women to explore the world safely. Your trusted companion for solo travel adventures.</p>
                    <div class="social-links">
                        <a href="#" class="social-link" aria-label="Facebook">📘</a>
                        <a href="#" class="social-link" aria-label="Twitter">🐦</a>
                        <a href="#" class="social-link" aria-label="Instagram">📷</a>
                        <a href="#" class="social-link" aria-label="YouTube">📺</a>
                    </div>
                </div>
                <div class="footer-section">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="guides.html">Travel Guides</a></li>
                        <li><a href="safety.html">Safety Tips</a></li>
                        <li><a href="flights.html">Flight Deals</a></li>
                        <li><a href="blog.html">Travel Blog</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h3>Travel Resources</h3>
                    <ul>
                        <li><a href="https://www.lonelyplanet.com/" target="_blank" rel="nofollow">Lonely Planet</a></li>
                        <li><a href="https://www.tripadvisor.com/" target="_blank" rel="nofollow">TripAdvisor</a></li>
                        <li><a href="https://www.booking.com/" target="_blank" rel="nofollow">Booking.com</a></li>
                        <li><a href="https://www.skyscanner.com/" target="_blank" rel="nofollow">Skyscanner</a></li>
                        <li><a href="https://www.nomadicmatt.com/" target="_blank" rel="nofollow">Nomadic Matt</a></li>
                        <li><a href="https://www.ricksteves.com/" target="_blank" rel="nofollow">Rick Steves</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h3>Resources</h3>
                    <ul>
                        <li><a href="privacy.html">Privacy Policy</a></li>
                        <li><a href="terms.html">Terms of Service</a></li>
                        <li><a href="contact.html">Contact Us</a></li>
                        <li><a href="sitemap.xml">Sitemap</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h3>Get in Touch</h3>
                    <div class="contact-info">
                        <div class="contact-item">
                            <span class="contact-icon">📧</span>
                            <span>hello@awaygirls.com</span>
                        </div>
                        <div class="contact-item">
                            <span class="contact-icon">📞</span>
                            <span>+1 (555) 123-4567</span>
                        </div>
                        <div class="contact-item">
                            <span class="contact-icon">📍</span>
                            <span>New York, NY</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 Away Girls. All rights reserved.</p>
                <p>Made with ❤️ for women travelers</p>
            </div>
        </div>
    </footer>`;
}
