import { generateHeader, generateFooter } from '../components/layout.js';
import { generateCookieBanner } from '../components/cookie-banner.js';

export async function generatePrivacyPage() {
  const header = generateHeader('privacy');
  const footer = generateFooter();
  const cookieBanner = generateCookieBanner();

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Privacy Policy | Away Girls - Safe Travel for Women</title>
    <meta name="description" content="Privacy Policy for Away Girls. Learn how we collect, use, and protect your personal information when you use our travel safety services.">
    <meta name="keywords" content="privacy policy, data protection, away girls privacy">
    
    <!-- Favicon -->
    <link rel="icon" href="favicon.ico">
    <link rel="manifest" href="site.webmanifest">
    
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- CSS -->
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    ${header}
    
    <!-- Hero Section -->
    <section class="page-hero legal-hero">
        <div class="container">
            <div class="hero-content">
                <h1>Privacy Policy</h1>
                <p>Last updated: January 1, 2024</p>
            </div>
        </div>
    </section>
    
    <!-- Privacy Policy Content -->
    <section class="legal-content">
        <div class="container">
            <div class="legal-text">
                <h2>1. Information We Collect</h2>
                <p>We collect information you provide directly to us, such as when you:</p>
                <ul>
                    <li>Create an account or profile</li>
                    <li>Subscribe to our newsletter</li>
                    <li>Contact us for support or consultations</li>
                    <li>Participate in surveys or feedback forms</li>
                    <li>Use our travel planning services</li>
                </ul>
                
                <h2>2. How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul>
                    <li>Provide, maintain, and improve our services</li>
                    <li>Send you travel safety tips and updates</li>
                    <li>Respond to your inquiries and provide customer support</li>
                    <li>Personalize your experience on our website</li>
                    <li>Send you marketing communications (with your consent)</li>
                    <li>Analyze usage patterns to improve our content</li>
                </ul>
                
                <h2>3. Information Sharing</h2>
                <p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except:</p>
                <ul>
                    <li>To trusted service providers who assist us in operating our website</li>
                    <li>When required by law or to protect our rights</li>
                    <li>In connection with a business transfer or acquisition</li>
                </ul>
                
                <h2>4. Data Security</h2>
                <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.</p>
                
                <h2>5. Cookies and Tracking</h2>
                <p>We use cookies and similar technologies to enhance your experience on our website. You can control cookie settings through your browser preferences.</p>
                
                <h2>6. Third-Party Services</h2>
                <p>Our website may contain links to third-party websites or services. We are not responsible for the privacy practices of these external sites.</p>
                
                <h2>7. Your Rights</h2>
                <p>You have the right to:</p>
                <ul>
                    <li>Access your personal information</li>
                    <li>Correct inaccurate information</li>
                    <li>Delete your personal information</li>
                    <li>Opt-out of marketing communications</li>
                    <li>Data portability</li>
                </ul>
                
                <h2>8. Children's Privacy</h2>
                <p>Our services are not intended for children under 13. We do not knowingly collect personal information from children under 13.</p>
                
                <h2>9. Changes to This Policy</h2>
                <p>We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.</p>
                
                <h2>10. Contact Us</h2>
                <p>If you have any questions about this privacy policy, please contact us at:</p>
                <ul>
                    <li>Email: privacy@awaygirls.com</li>
                    <li>Phone: +1 (555) 123-4567</li>
                    <li>Address: New York, NY</li>
                </ul>
            </div>
        </div>
    </section>
    
    ${footer}
    
    <!-- Cookie Banner -->
    ${cookieBanner}
    
    <!-- JavaScript -->
    <script src="js/script.js"></script>
</body>
</html>`;
}
