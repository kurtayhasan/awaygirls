import { generateHeader, generateFooter } from '../components/layout.js';
import { generateAdSenseBanner } from '../components/adsense.js';
import { generateCookieBanner } from '../components/cookie-banner.js';

export async function generateSafetyPage() {
  const header = generateHeader('safety');
  const footer = generateFooter();
  
  const adBanner1 = generateAdSenseBanner('1234567890', 'auto', true);
  const adBanner2 = generateAdSenseBanner('0987654321', 'rectangle', true);
  const cookieBanner = generateCookieBanner();

  const safetyTips = [
    {
      category: 'Before You Go',
      icon: '🛡️',
      tips: [
        'Research your destination thoroughly - check travel advisories and local customs',
        'Share your itinerary with trusted friends and family',
        'Make copies of important documents and store them separately',
        'Download safety apps and emergency contact numbers',
        'Purchase comprehensive travel insurance'
      ]
    },
    {
      category: 'Accommodation Safety',
      icon: '🔒',
      tips: [
        'Choose accommodations in safe, well-lit areas',
        'Read reviews from other female travelers',
        'Check that doors and windows lock properly',
        'Avoid ground floor rooms when possible',
        'Keep your room key secure and don\'t share your room number'
      ]
    },
    {
      category: 'Transportation Safety',
      icon: '🚗',
      tips: [
        'Use reputable transportation services and apps',
        'Share your ride details with someone you trust',
        'Sit in the back seat and keep doors locked',
        'Avoid traveling alone at night when possible',
        'Keep emergency cash and a charged phone handy'
      ]
    },
    {
      category: 'Personal Safety',
      icon: '👁️',
      tips: [
        'Trust your instincts - if something feels wrong, leave',
        'Dress appropriately for the local culture',
        'Avoid displaying expensive jewelry or electronics',
        'Stay aware of your surroundings at all times',
        'Learn basic self-defense techniques'
      ]
    },
    {
      category: 'Emergency Preparedness',
      icon: '📞',
      tips: [
        'Know the local emergency numbers (police, medical, fire)',
        'Keep emergency contacts easily accessible',
        'Have a plan for different emergency scenarios',
        'Know the location of your country\'s embassy or consulate',
        'Carry a personal alarm or whistle'
      ]
    },
    {
      category: 'Social Safety',
      icon: '👥',
      tips: [
        'Be cautious about sharing personal information with strangers',
        'Meet new people in public places initially',
        'Don\'t feel obligated to be polite if you feel uncomfortable',
        'Use social media wisely - don\'t broadcast your location',
        'Join women-only travel groups for support'
      ]
    }
  ];

  const emergencyContacts = [
    { country: 'United States', police: '911', medical: '911', embassy: '+1-202-501-4444' },
    { country: 'United Kingdom', police: '999', medical: '999', embassy: '+44-20-7499-9000' },
    { country: 'Australia', police: '000', medical: '000', embassy: '+61-2-6214-0000' },
    { country: 'Canada', police: '911', medical: '911', embassy: '+1-613-996-8885' },
    { country: 'Germany', police: '110', medical: '112', embassy: '+49-30-8305-0' },
    { country: 'France', police: '17', medical: '15', embassy: '+33-1-42-12-97-00' }
  ];

  const safetyTipCards = safetyTips.map(section => `
    <div class="safety-card">
      <div class="safety-header">
        <div class="safety-icon">${section.icon}</div>
        <h3>${section.category}</h3>
      </div>
      <ul class="safety-tips">
        ${section.tips.map(tip => `<li>${tip}</li>`).join('')}
      </ul>
    </div>
  `).join('\n                ');

  const emergencyCards = emergencyContacts.map(contact => `
    <div class="emergency-card">
      <h3>${contact.country}</h3>
      <div class="emergency-numbers">
        <div class="emergency-item">
          <span>Police:</span>
          <span class="number">${contact.police}</span>
        </div>
        <div class="emergency-item">
          <span>Medical:</span>
          <span class="number">${contact.medical}</span>
        </div>
        <div class="emergency-item">
          <span>Embassy:</span>
          <span class="number">${contact.embassy}</span>
        </div>
      </div>
    </div>
  `).join('\n                ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Women Travel Safety Tips | Solo Travel Safety Guide</title>
    <meta name="description" content="Essential safety tips for women travelers. Learn how to stay safe while exploring the world solo with our comprehensive safety guide.">
    <meta name="keywords" content="women travel safety, solo travel safety, travel safety tips, women safety abroad">
    
    <!-- Open Graph -->
    <meta property="og:title" content="Women Travel Safety Tips | Away Girls">
    <meta property="og:description" content="Essential safety tips for women travelers. Learn how to stay safe while exploring the world solo.">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://awaygirls.com/safety.html">
    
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
    <section class="page-hero safety-hero">
        <div class="container">
            <div class="hero-content">
                <div class="hero-icon">🛡️</div>
                <h1>Travel Safety Guide</h1>
                <p>Your comprehensive guide to staying safe while exploring the world. Essential tips, resources, and strategies for women travelers.</p>
                <div class="safety-alert">
                    <span class="alert-icon">⚠️</span>
                    <span>Remember: Your safety is always the top priority</span>
                </div>
            </div>
        </div>
    </section>
    
    ${adBanner1}
    
    <!-- Safety Tips -->
    <section class="safety-tips-section">
        <div class="container">
            <div class="section-header">
                <h2>Essential Safety Tips</h2>
                <p>Comprehensive safety advice organized by category to help you prepare for any situation.</p>
            </div>
            <div class="safety-grid">
                ${safetyTipCards}
            </div>
        </div>
    </section>
    
    ${adBanner2}
    
    <!-- Emergency Contacts -->
    <section class="emergency-contacts-section">
        <div class="container">
            <div class="section-header">
                <h2>Emergency Contacts</h2>
                <p>Important emergency numbers for major countries. Save these before you travel.</p>
            </div>
            <div class="emergency-grid">
                ${emergencyCards}
            </div>
        </div>
    </section>
    
    <!-- Safety Apps -->
    <section class="safety-apps-section">
        <div class="container">
            <div class="section-header">
                <h2>Recommended Safety Apps</h2>
                <p>Essential apps to help you stay safe while traveling.</p>
            </div>
            <div class="apps-grid">
                <div class="app-card">
                    <div class="app-icon">📱</div>
                    <h3>bSafe</h3>
                    <p>Personal safety app with SOS features</p>
                </div>
                <div class="app-card">
                    <div class="app-icon">🚨</div>
                    <h3>Noonlight</h3>
                    <p>Emergency response and location sharing</p>
                </div>
                <div class="app-card">
                    <div class="app-icon">📞</div>
                    <h3>TripWhistle</h3>
                    <p>Emergency numbers and safety info</p>
                </div>
                <div class="app-card">
                    <div class="app-icon">🗺️</div>
                    <h3>RedZone Map</h3>
                    <p>Real-time safety alerts and warnings</p>
                </div>
            </div>
        </div>
    </section>
    
    <!-- CTA Section -->
    <section class="cta-section">
        <div class="container">
            <h2>Need Personalized Safety Advice?</h2>
            <p>Get customized safety recommendations for your specific destination and travel style.</p>
            <div class="cta-buttons">
                <a href="contact.html" class="btn btn-primary">Get Safety Consultation</a>
                <a href="#" class="btn btn-secondary">Download Safety Checklist</a>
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
