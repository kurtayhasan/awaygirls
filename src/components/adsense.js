export function generateAdSenseBanner(slot, format = 'auto', responsive = true) {
  return `<!-- AdSense Banner -->
    <div class="ad-banner">
        <ins class="adsbygoogle" 
             style="display:block" 
             data-ad-client="ca-pub-5280507999154958" 
             data-ad-slot="${slot}" 
             data-ad-format="${format}" 
             data-full-width-responsive="${responsive}"
             data-ad-status="unfilled"></ins>
        <script>
            (adsbygoogle = window.adsbygoogle || []).push({});
        </script>
    </div>`;
}
