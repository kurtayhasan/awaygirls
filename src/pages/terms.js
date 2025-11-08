import { generateHeader, generateFooter } from '../components/layout.js';
import { generateCookieBanner } from '../components/cookie-banner.js';

export async function generateTermsPage() {
  const header = generateHeader('terms');
  const footer = generateFooter();
  const cookieBanner = generateCookieBanner();

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Terms of Service | Away Girls - Safe Travel for Women</title>
    <meta name="description" content="Terms of Service for Away Girls. Read our terms and conditions for using our travel safety services and website.">
    <meta name="keywords" content="terms of service, terms and conditions, away girls terms">
    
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
                <h1>Terms of Service</h1>
                <p>Last updated: January 1, 2024</p>
            </div>
        </div>
    </section>
    
    <!-- Terms Content -->
    <section class="legal-content">
        <div class="container">
            <div class="legal-text">
                <h2>1. Acceptance of Terms</h2>
                <p>By accessing and using Away Girls ("the Service"), you accept and agree to be bound by the terms and provision of this agreement.</p>
                
                <h2>2. Description of Service</h2>
                <p>Away Girls provides travel safety information, guides, and consultation services specifically designed for women travelers. Our services include:</p>
                <ul>
                    <li>Travel safety guides and tips</li>
                    <li>Destination safety assessments</li>
                    <li>Personalized travel consultations</li>
                    <li>Custom travel guides</li>
                    <li>Community support and resources</li>
                </ul>
                
                <h2>3. User Responsibilities</h2>
                <p>As a user of our Service, you agree to:</p>
                <ul>
                    <li>Provide accurate and truthful information</li>
                    <li>Use the Service for lawful purposes only</li>
                    <li>Respect the rights and privacy of other users</li>
                    <li>Not attempt to gain unauthorized access to our systems</li>
                    <li>Not use the Service to transmit harmful or malicious content</li>
                </ul>
                
                <h2>4. Safety Disclaimer</h2>
                <p>While we strive to provide accurate and up-to-date safety information, travel conditions can change rapidly. Users are responsible for:</p>
                <ul>
                    <li>Verifying current safety conditions before traveling</li>
                    <li>Making their own informed decisions about travel</li>
                    <li>Following local laws and regulations</li>
                    <li>Taking appropriate safety precautions</li>
                </ul>
                
                <h2>5. Limitation of Liability</h2>
                <p>Away Girls shall not be liable for any direct, indirect, incidental, special, or consequential damages resulting from:</p>
                <ul>
                    <li>Use or inability to use the Service</li>
                    <li>Travel decisions based on our information</li>
                    <li>Any errors or omissions in our content</li>
                    <li>Any interruption or termination of the Service</li>
                </ul>
                
                <h2>6. Intellectual Property</h2>
                <p>All content on Away Girls, including text, graphics, logos, and software, is the property of Away Girls and is protected by copyright and other intellectual property laws.</p>
                
                <h2>7. User-Generated Content</h2>
                <p>By submitting content to our Service, you grant Away Girls a non-exclusive, royalty-free license to use, modify, and distribute such content for the purpose of providing our services.</p>
                
                <h2>8. Privacy</h2>
                <p>Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the Service, to understand our practices.</p>
                
                <h2>9. Prohibited Uses</h2>
                <p>You may not use our Service:</p>
                <ul>
                    <li>For any unlawful purpose or to solicit others to perform unlawful acts</li>
                    <li>To violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances</li>
                    <li>To infringe upon or violate our intellectual property rights or the intellectual property rights of others</li>
                    <li>To harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate</li>
                    <li>To submit false or misleading information</li>
                </ul>
                
                <h2>10. Termination</h2>
                <p>We may terminate or suspend your access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
                
                <h2>11. Changes to Terms</h2>
                <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect.</p>
                
                <h2>12. Governing Law</h2>
                <p>These Terms shall be interpreted and governed by the laws of the State of New York, without regard to its conflict of law provisions.</p>
                
                <h2>13. Contact Information</h2>
                <p>If you have any questions about these Terms of Service, please contact us at:</p>
                <ul>
                    <li>Email: legal@awaygirls.com</li>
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
