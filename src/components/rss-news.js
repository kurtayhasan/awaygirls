export function generateRSSNews() {
  const newsItems = [
    {
      title: "2024'te Kadın Seyahatçiler İçin En Güvenli 15 Ülke Açıklandı",
      excerpt: "Yeni yayınlanan güvenlik raporuna göre, İzlanda, Yeni Zelanda ve Danimarka kadın seyahatçiler için en güvenli ülkeler olarak öne çıkıyor. Uzmanlar, bu ülkelerdeki güçlü kadın hakları ve düşük suç oranlarının etkili olduğunu belirtiyor.",
      date: "Bugün",
      source: "Travel Weekly",
      href: "guides.html#safest-countries-2024"
    },
    {
      title: "Solo Kadın Seyahatçiler İçin Yeni Uygulama: 'SafeJourney'",
      excerpt: "Teknoloji şirketi SafeJourney, kadın seyahatçiler için özel olarak tasarlanmış yeni bir güvenlik uygulaması piyasaya sürdü. Uygulama, gerçek zamanlı güvenlik uyarıları ve acil durum bağlantıları sunuyor.",
      date: "1 gün önce",
      source: "Digital Nomad Daily",
      href: "safety.html#safejourney-app"
    },
    {
      title: "Japonya'da Kadın Seyahatçiler İçin Özel Konaklama Seçenekleri Artıyor",
      excerpt: "Japonya turizm bakanlığı, kadın seyahatçiler için özel olarak tasarlanmış konaklama seçeneklerini artırma kararı aldı. Bu oteller, 24 saat güvenlik ve kadın personel hizmetleri sunuyor.",
      date: "2 gün önce",
      source: "Asia Travel News",
      href: "guides.html#japan-women-friendly-hotels"
    },
    {
      title: "Avrupa'da Kadın Seyahatçiler İçin Yeni Tren Rotaları",
      excerpt: "Avrupa demiryolu ağı, kadın seyahatçiler için özel vagonlar ve güvenlik önlemleri ile yeni rotalar açtı. Paris'ten Barcelona'ya uzanan bu rotada, kadın seyahatçiler için özel alanlar bulunuyor.",
      date: "3 gün önce",
      source: "Euro Travel Guide",
      href: "flights.html#europe-train-routes"
    }
  ];

  const newsCards = newsItems.map(item => `
    <div class="news-card">
      <div class="news-source">${item.source}</div>
      <h3>${item.title}</h3>
      <p>${item.excerpt}</p>
      <div class="news-meta">
        <span class="news-date">📅 ${item.date}</span>
        <a href="${item.href}" class="news-link">Read More →</a>
      </div>
    </div>
  `).join('\n                ');

  return `<!-- RSS News -->
    <section class="rss-news">
        <div class="container">
            <div class="section-header">
                <h2 class="section-title">Latest Travel News</h2>
                <p class="section-description">
                    Stay updated with the latest travel news, safety updates, and destination insights from trusted sources.
                </p>
            </div>
            <div class="news-grid">
                ${newsCards}
            </div>
        </div>
    </section>`;
}
