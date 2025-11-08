import { generateHeader, generateFooter } from '../components/layout.js';
import { generateAdSenseBanner } from '../components/adsense.js';
import { generateCookieBanner } from '../components/cookie-banner.js';

export async function generateContactPage() {
  const header = generateHeader('contact');
  const footer = generateFooter();
  
  const adBanner1 = generateAdSenseBanner('1234567890', 'auto', true);
  const cookieBanner = generateCookieBanner();

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Us | Away Girls - Safe Travel for Women</title>
    <meta name="description" content="Get in touch with Away Girls for travel advice, safety consultations, or custom travel guides. We're here to help you travel safely and confidently.">
    <meta name="keywords" content="contact away girls, travel consultation, safety advice, custom travel guides">
    
    <!-- Open Graph -->
    <meta property="og:title" content="Contact Us | Away Girls">
    <meta property="og:description" content="Get in touch with Away Girls for travel advice, safety consultations, or custom travel guides.">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://awaygirls.com/contact.html">
    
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
    <section class="page-hero contact-hero">
        <div class="container">
            <div class="hero-content">
                <h1>Get in Touch</h1>
                <p>We're here to help you travel safely and confidently. Reach out for personalized advice, safety consultations, or custom travel guides.</p>
            </div>
        </div>
    </section>
    
    <!-- Contact Form & Info -->
    <section class="contact-section">
        <div class="container">
            <div class="contact-content">
                <div class="contact-form-container">
                    <h2>Send us a Message</h2>
                    <form class="contact-form" id="contact-form">
                        <div class="form-group">
                            <label for="name">Full Name *</label>
                            <input type="text" id="name" name="name" required>
                        </div>
                        <div class="form-group">
                            <label for="email">Email Address *</label>
                            <input type="email" id="email" name="email" required>
                        </div>
                        <div class="form-group">
                            <label for="subject">Subject *</label>
                            <select id="subject" name="subject" required>
                                <option value="">Select a subject</option>
                                <option value="safety-consultation">Safety Consultation</option>
                                <option value="custom-guide">Custom Travel Guide</option>
                                <option value="general-inquiry">General Inquiry</option>
                                <option value="partnership">Partnership Opportunity</option>
                                <option value="feedback">Feedback</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="destination">Destination (if applicable)</label>
                            <input type="text" id="destination" name="destination" placeholder="e.g., Japan, Iceland, Thailand">
                        </div>
                        <div class="form-group">
                            <label for="message">Message *</label>
                            <textarea id="message" name="message" rows="6" required placeholder="Tell us about your travel plans, safety concerns, or how we can help you..."></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary">Send Message</button>
                    </form>
                </div>
                
                <div class="contact-info-container">
                    <h2>Contact Information</h2>
                    <div class="contact-info">
                        <div class="contact-item">
                            <div class="contact-icon">📧</div>
                            <div class="contact-details">
                                <h3>Email</h3>
                                <p>hello@awaygirls.com</p>
                                <span>We respond within 24 hours</span>
                            </div>
                        </div>
                        
                        <div class="contact-item">
                            <div class="contact-icon">📞</div>
                            <div class="contact-details">
                                <h3>Phone</h3>
                                <p>+1 (555) 123-4567</p>
                                <span>Mon-Fri, 9AM-6PM EST</span>
                            </div>
                        </div>
                        
                        <div class="contact-item">
                            <div class="contact-icon">📍</div>
                            <div class="contact-details">
                                <h3>Office</h3>
                                <p>New York, NY</p>
                                <span>Remote consultations available</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="contact-services">
                        <h3>Our Services</h3>
                        <ul>
                            <li>✅ Personalized safety consultations</li>
                            <li>✅ Custom travel guides</li>
                            <li>✅ Destination safety assessments</li>
                            <li>✅ Travel planning assistance</li>
                            <li>✅ Emergency support</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>
    
    ${adBanner1}
    
    <!-- FAQ Section -->
    <section class="faq-section">
        <div class="container">
            <h2>Frequently Asked Questions</h2>
            <div class="faq-grid">
                <div class="faq-item">
                    <h3>How quickly do you respond to inquiries?</h3>
                    <p>We typically respond to all inquiries within 24 hours during business days. For urgent safety concerns, we prioritize these requests and respond as quickly as possible.</p>
                </div>
                
                <div class="faq-item">
                    <h3>Do you offer personalized travel consultations?</h3>
                    <p>Yes! We offer one-on-one consultations to help you plan safe and enjoyable trips. Our experts can provide destination-specific advice, safety tips, and customized recommendations.</p>
                </div>
                
                <div class="faq-item">
                    <h3>Can you create custom travel guides?</h3>
                    <p>Absolutely! We create detailed, personalized travel guides based on your specific destination, interests, and safety requirements. These guides include safety tips, must-see places, and practical advice.</p>
                </div>
                
                <div class="faq-item">
                    <h3>Is there a cost for your services?</h3>
                    <p>Basic inquiries and general advice are always free. For detailed consultations and custom guides, we offer reasonable rates. Contact us to discuss your specific needs and pricing.</p>
                </div>
                
                <div class="faq-item">
                    <h3>Do you provide emergency support?</h3>
                    <p>While we're not a 24/7 emergency service, we do provide guidance on emergency preparedness and can help connect you with local resources in your destination.</p>
                </div>
                
                <div class="faq-item">
                    <h3>Can I share my travel experiences with you?</h3>
                    <p>We'd love to hear about your experiences! Your stories help other women travelers and contribute to our community knowledge. Feel free to share your adventures with us.</p>
                </div>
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
