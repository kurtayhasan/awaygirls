export async function generateRSSFeed() {
  const baseUrl = 'https://awaygirls.com';
  const currentDate = new Date().toUTCString();
  
  const travelNews = [
    {
      title: "2024'te Kadın Seyahatçiler İçin En Güvenli 15 Ülke Açıklandı",
      description: "Yeni yayınlanan güvenlik raporuna göre, İzlanda, Yeni Zelanda ve Danimarka kadın seyahatçiler için en güvenli ülkeler olarak öne çıkıyor. Uzmanlar, bu ülkelerdeki güçlü kadın hakları ve düşük suç oranlarının etkili olduğunu belirtiyor.",
      link: `${baseUrl}/guides.html#safest-countries-2024`,
      pubDate: new Date().toUTCString(),
      author: "Travel Safety Institute",
      category: "Güvenlik",
      source: "Travel Weekly"
    },
    {
      title: "Solo Seyahat Trendleri: 2024'te Kadın Seyahatçilerin Tercihleri",
      description: "Yeni araştırmaya göre, kadın seyahatçilerin %78'i güvenlik odaklı destinasyonları tercih ediyor. En popüler seyahat türleri arasında kültürel turlar, doğa yürüyüşleri ve wellness retreat'leri yer alıyor.",
      link: `${baseUrl}/blog.html#solo-travel-trends-2024`,
      pubDate: new Date(Date.now() - 86400000).toUTCString(),
      author: "Travel Research Center",
      category: "Trendler",
      source: "Travel Today"
    },
    {
      title: "Uçuş Güvenliği: Kadın Seyahatçiler İçin Önemli İpuçları",
      description: "Havayolu şirketleri, kadın seyahatçilerin güvenliği için yeni önlemler açıkladı. Check-in sırasında güvenlik danışmanlığı, özel oturma düzenlemeleri ve 24/7 destek hattı hizmetleri sunulacak.",
      link: `${baseUrl}/safety.html#flight-safety-tips`,
      pubDate: new Date(Date.now() - 172800000).toUTCString(),
      author: "Aviation Safety Board",
      category: "Güvenlik",
      source: "Aviation Weekly"
    },
    {
      title: "Yeni Destinasyonlar: 2024'te Keşfedilecek Güvenli Ülkeler",
      description: "Seyahat uzmanları, 2024 yılında kadın seyahatçiler için güvenli yeni destinasyonlar öneriyor. Bhutan, Slovenya ve Estonya, güvenlik skorları ve kadın dostu politikalarıyla öne çıkıyor.",
      link: `${baseUrl}/guides.html#new-destinations-2024`,
      pubDate: new Date(Date.now() - 259200000).toUTCString(),
      author: "Destination Experts",
      category: "Destinasyonlar",
      source: "Travel Guide"
    },
    {
      title: "Dijital Seyahat Güvenliği: Uygulamalar ve Teknolojiler",
      description: "Seyahat güvenliği için geliştirilen yeni uygulamalar ve teknolojiler tanıtıldı. Gerçek zamanlı güvenlik uyarıları, acil durum konum paylaşımı ve yerel güvenlik danışmanlığı hizmetleri sunan uygulamalar öne çıkıyor.",
      link: `${baseUrl}/safety.html#digital-safety-tools`,
      pubDate: new Date(Date.now() - 345600000).toUTCString(),
      author: "Tech Travel Solutions",
      category: "Teknoloji",
      source: "Travel Tech"
    }
  ];

  const rssItems = travelNews.map(news => `
  <item>
    <title><![CDATA[${news.title}]]></title>
    <description><![CDATA[${news.description}]]></description>
    <link>${news.link}</link>
    <guid isPermaLink="true">${news.link}</guid>
    <pubDate>${news.pubDate}</pubDate>
    <author><![CDATA[${news.author}]]></author>
    <category><![CDATA[${news.category}]]></category>
    <source><![CDATA[${news.source}]]></source>
  </item>
`).join('\n  ');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Away Girls - Travel News & Safety Updates</title>
    <description>Latest travel news, safety updates, and destination insights for women travelers</description>
    <link>${baseUrl}</link>
    <language>en-us</language>
    <lastBuildDate>${currentDate}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    <image>
      <url>${baseUrl}/images/logo.png</url>
      <title>Away Girls</title>
      <link>${baseUrl}</link>
    </image>
    ${rssItems}
  </channel>
</rss>`;
}
