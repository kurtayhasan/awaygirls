export function generateNewsletter() {
  return `<!-- Newsletter -->
    <section class="newsletter">
        <div class="container">
            <div class="newsletter-content">
                <div class="newsletter-icon">📧</div>
                <h2>Stay Connected</h2>
                <p>Get the latest travel safety tips, destination guides, and exclusive deals delivered straight to your inbox.</p>
                <form class="newsletter-form" id="newsletter-form">
                    <input type="email" placeholder="Enter your email address" required>
                    <button type="submit">Subscribe</button>
                </form>
                <div class="newsletter-features">
                    <div class="newsletter-feature">
                        <div class="feature-icon">📧</div>
                        <div>
                            <h4>Weekly Updates</h4>
                            <p>Fresh travel content every week</p>
                        </div>
                    </div>
                    <div class="newsletter-feature">
                        <div class="feature-icon">🛡️</div>
                        <div>
                            <h4>Safety First</h4>
                            <p>Expert safety tips and alerts</p>
                        </div>
                    </div>
                    <div class="newsletter-feature">
                        <div class="feature-icon">💰</div>
                        <div>
                            <h4>Exclusive Deals</h4>
                            <p>Member-only travel discounts</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>`;
}
