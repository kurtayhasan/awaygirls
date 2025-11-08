export function generateCookieBanner() {
  return `<!-- Cookie Consent Banner -->
    <div id="cookie-banner" class="cookie-banner" style="display: none;">
        <div class="cookie-content">
            <div class="cookie-text">
                <h3>🍪 We use cookies</h3>
                <p>We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.</p>
            </div>
            <div class="cookie-buttons">
                <button id="cookie-accept-all" class="btn btn-primary">Accept All</button>
                <button id="cookie-accept-necessary" class="btn btn-secondary">Necessary Only</button>
                <button id="cookie-settings" class="btn btn-outline">Settings</button>
            </div>
        </div>
    </div>

    <!-- Cookie Settings Modal -->
    <div id="cookie-settings-modal" class="cookie-modal" style="display: none;">
        <div class="cookie-modal-content">
            <div class="cookie-modal-header">
                <h3>Cookie Settings</h3>
                <button id="cookie-modal-close" class="cookie-modal-close">&times;</button>
            </div>
            <div class="cookie-modal-body">
                <div class="cookie-category">
                    <div class="cookie-category-header">
                        <h4>Necessary Cookies</h4>
                        <label class="cookie-toggle">
                            <input type="checkbox" id="necessary-cookies" checked disabled>
                            <span class="cookie-slider"></span>
                        </label>
                    </div>
                    <p>These cookies are essential for the website to function properly. They cannot be disabled.</p>
                </div>
                
                <div class="cookie-category">
                    <div class="cookie-category-header">
                        <h4>Analytics Cookies</h4>
                        <label class="cookie-toggle">
                            <input type="checkbox" id="analytics-cookies">
                            <span class="cookie-slider"></span>
                        </label>
                    </div>
                    <p>These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.</p>
                </div>
                
                <div class="cookie-category">
                    <div class="cookie-category-header">
                        <h4>Advertising Cookies</h4>
                        <label class="cookie-toggle">
                            <input type="checkbox" id="advertising-cookies">
                            <span class="cookie-slider"></span>
                        </label>
                    </div>
                    <p>These cookies are used to make advertising messages more relevant to you and your interests.</p>
                </div>
            </div>
            <div class="cookie-modal-footer">
                <button id="cookie-save-settings" class="btn btn-primary">Save Settings</button>
                <button id="cookie-accept-all-modal" class="btn btn-secondary">Accept All</button>
            </div>
        </div>
    </div>

    <script>
        // Cookie Banner JavaScript
        document.addEventListener('DOMContentLoaded', function() {
            const cookieBanner = document.getElementById('cookie-banner');
            const cookieModal = document.getElementById('cookie-settings-modal');
            const acceptAllBtn = document.getElementById('cookie-accept-all');
            const acceptNecessaryBtn = document.getElementById('cookie-accept-necessary');
            const settingsBtn = document.getElementById('cookie-settings');
            const modalCloseBtn = document.getElementById('cookie-modal-close');
            const saveSettingsBtn = document.getElementById('cookie-save-settings');
            const acceptAllModalBtn = document.getElementById('cookie-accept-all-modal');
            
            // Check if user has already made a choice
            if (!localStorage.getItem('cookieConsent')) {
                cookieBanner.style.display = 'block';
            }
            
            // Accept all cookies
            function acceptAllCookies() {
                localStorage.setItem('cookieConsent', 'all');
                localStorage.setItem('analyticsConsent', 'true');
                localStorage.setItem('advertisingConsent', 'true');
                cookieBanner.style.display = 'none';
                cookieModal.style.display = 'none';
                
                // Enable Google Analytics
                if (typeof gtag !== 'undefined') {
                    gtag('consent', 'update', {
                        'analytics_storage': 'granted',
                        'ad_storage': 'granted'
                    });
                }
            }
            
            // Accept necessary cookies only
            function acceptNecessaryOnly() {
                localStorage.setItem('cookieConsent', 'necessary');
                localStorage.setItem('analyticsConsent', 'false');
                localStorage.setItem('advertisingConsent', 'false');
                cookieBanner.style.display = 'none';
                cookieModal.style.display = 'none';
                
                // Disable Google Analytics
                if (typeof gtag !== 'undefined') {
                    gtag('consent', 'update', {
                        'analytics_storage': 'denied',
                        'ad_storage': 'denied'
                    });
                }
            }
            
            // Event listeners
            acceptAllBtn.addEventListener('click', acceptAllCookies);
            acceptNecessaryBtn.addEventListener('click', acceptNecessaryOnly);
            settingsBtn.addEventListener('click', () => {
                cookieModal.style.display = 'block';
            });
            
            modalCloseBtn.addEventListener('click', () => {
                cookieModal.style.display = 'none';
            });
            
            acceptAllModalBtn.addEventListener('click', acceptAllCookies);
            
            saveSettingsBtn.addEventListener('click', () => {
                const analyticsConsent = document.getElementById('analytics-cookies').checked;
                const advertisingConsent = document.getElementById('advertising-cookies').checked;
                
                localStorage.setItem('cookieConsent', 'custom');
                localStorage.setItem('analyticsConsent', analyticsConsent.toString());
                localStorage.setItem('advertisingConsent', advertisingConsent.toString());
                
                cookieBanner.style.display = 'none';
                cookieModal.style.display = 'none';
                
                // Update Google Analytics consent
                if (typeof gtag !== 'undefined') {
                    gtag('consent', 'update', {
                        'analytics_storage': analyticsConsent ? 'granted' : 'denied',
                        'ad_storage': advertisingConsent ? 'granted' : 'denied'
                    });
                }
            });
            
            // Close modal when clicking outside
            cookieModal.addEventListener('click', (e) => {
                if (e.target === cookieModal) {
                    cookieModal.style.display = 'none';
                }
            });
        });
    </script>`;
}
