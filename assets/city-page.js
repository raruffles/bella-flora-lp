/* Bella Flora — Shared WhatsApp conversion & social share helpers for city pages */
(function () {
  var WA_PHONE = '5512988164931';

  window.GOOGLE_ADS_ID = window.GOOGLE_ADS_ID || '';
  window.GOOGLE_ADS_WA_SEND_TO = window.GOOGLE_ADS_WA_SEND_TO || '';
  window.dataLayer = window.dataLayer || [];

  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  if (window.GOOGLE_ADS_ID && !document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
    var gScript = document.createElement('script');
    gScript.async = true;
    gScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(window.GOOGLE_ADS_ID);
    document.head.appendChild(gScript);
    window.gtag('js', new Date());
    window.gtag('config', window.GOOGLE_ADS_ID);
  }

  function trackWhatsAppConversion(targetUrl, labelInfo) {
    try {
      var slug = document.body.getAttribute('data-city-slug') || 'regional';
      window.gtag('event', 'whatsapp_click', {
        event_category: 'conversion',
        event_label: labelInfo || ('whatsapp_' + slug)
      });
      if (window.GOOGLE_ADS_WA_SEND_TO && typeof window.gtag === 'function') {
        window.gtag('event', 'conversion', { send_to: window.GOOGLE_ADS_WA_SEND_TO });
      }
    } catch (err) {
      /* noop when analytics blocked */
    }
    return true;
  }
  window.trackWhatsAppConversion = trackWhatsAppConversion;

  window.submitCityBudget = function submitCityBudget(cityName) {
    var nameEl = document.getElementById('cityUserName');
    var serviceEl = document.getElementById('cityService');
    var areaEl = document.getElementById('cityArea');
    var formatEl = document.getElementById('cityFormat');

    var name = nameEl && nameEl.value.trim() ? nameEl.value.trim() : 'Cliente';
    var service = serviceEl ? serviceEl.value : 'Manipulação de Fórmulas';
    var area = areaEl ? areaEl.value : cityName;
    var format = formatEl ? formatEl.value : 'Foto da receita no WhatsApp';

    var msg = 'Olá! Meu nome é ' + name + '.\n'
      + 'Vim pela página de ' + cityName + ' da Bella Flora.\n\n'
      + '• Especialidade: ' + service + '\n'
      + '• Bairro / Local: ' + area + '\n'
      + '• Envio: ' + format + '\n\n'
      + 'Gostaria de receber o orçamento e consultar o valor e prazo da entrega.';

    var url = 'https://wa.me/' + WA_PHONE + '?text=' + encodeURIComponent(msg);
    trackWhatsAppConversion(url, 'simulador_' + (document.body.getAttribute('data-city-slug') || 'cidade'));
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  window.shareCityWhatsApp = function shareCityWhatsApp(cityName, canonicalUrl) {
    var text = 'Dica de manipulação, homeopatia e cuidados para animais com entrega em ' + cityName + ' e todo o Vale do Paraíba (valor a consultar): ' + canonicalUrl;
    var shareUrl = 'https://wa.me/?text=' + encodeURIComponent(text);
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href*="wa.me/5512988164931"]');
    if (link) {
      var label = (link.textContent || link.getAttribute('aria-label') || 'whatsapp_cta').trim().slice(0, 60);
      trackWhatsAppConversion(link.href, label);
    }
  });
})();
