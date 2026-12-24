/* Camila Conrad · Advocacia Patrimonial — métricas de conversão (GA4 + Meta Pixel)
   COMO ATIVAR: preencha os IDs abaixo e suba este arquivo de novo.
   - GA4: analytics.google.com → Administrador → Fluxos de dados → "ID da métrica" (G-XXXXXXX)
   - Meta Pixel: business.facebook.com → Gerenciador de Eventos → ID do conjunto de dados (só números)
   Enquanto os IDs estiverem vazios, nada é carregado e o site funciona normalmente. */
(function () {
  var GA4_ID = 'G-WMVZ0VMGXD';      // ex.: 'G-AB12CD34EF'
  var PIXEL_ID = '4517101465268499';    // ex.: '123456789012345'

  /* Escolha da pessoa na política de privacidade: desliga GA4 e Pixel neste navegador. */
  function desligada() { try { return localStorage.getItem('cc_sem_medicao') === '1'; } catch (e) { return false; } }
  window.ccMedicao = {
    desligada: desligada,
    definir: function (off) {
      try {
        if (off) localStorage.setItem('cc_sem_medicao', '1'); else localStorage.removeItem('cc_sem_medicao');
        if (off) document.cookie.split(';').forEach(function (c) {
          var n = c.split('=')[0].trim();
          if (!/^(_ga|_fbp|_fbc|_gcl)/.test(n)) return;
          ['', ';domain=' + location.hostname, ';domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
            document.cookie = n + '=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT' + d;
          });
        });
        return desligada() === off;
      } catch (e) { return false; }
    }
  };
  if (desligada()) { GA4_ID = ''; PIXEL_ID = ''; }

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { dataLayer.push(arguments); };

  if (GA4_ID) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA4_ID);
  }

  if (PIXEL_ID) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
  }

  /* NOTA: a conversao (generate_lead no GA4 / Lead no Meta) e disparada em obrigado.html,
     nao no submit. No submit o navegador ja esta saindo da pagina e a requisicao costuma ser
     cancelada, o que subcontava os leads. No submit fica apenas 'form_submit'. */

  /* Dispara um evento nos dois sistemas. fbEvent = evento padrão do Meta (opcional). */
  window.ccTrack = function (nome, params, fbEvent) {
    try { gtag('event', nome, params || {}); } catch (e) {}
    try { if (window.fbq) fbq(fbEvent ? 'track' : 'trackCustom', fbEvent || nome, params || {}); } catch (e) {}
  };

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var local = a.getAttribute('data-track') || 'link';
    if (href.indexOf('wa.me') > -1) ccTrack('whatsapp_click', { local: local }, 'Contact');
    else if (href.indexOf('diagnostico-180') > -1) ccTrack('d180_cta_click', { local: local });
    else if (href.indexOf('mailto:') === 0) ccTrack('email_click', { local: local }, 'Contact');
  });

  document.addEventListener('DOMContentLoaded', function () {
    var fc = document.getElementById('form-contato');
    if (fc) fc.addEventListener('submit', function () { ccTrack('form_submit', { form: 'contato' }); });
    var d = document.getElementById('d180');
    if (d) {
      ccTrack('d180_view', {});
      d.addEventListener('submit', function () { ccTrack('form_submit', { form: 'd180' }); });
    }
  });
})();
