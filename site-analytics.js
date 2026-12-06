(function (w, d) {
  w.dataLayer = w.dataLayer || [];

  var loaded = false;
  function loadGtm() {
    if (loaded) return;
    loaded = true;
    w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

    var script = d.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-KT8D7CBD';
    d.head.appendChild(script);
  }

  function loadWhenIdle() {
    if (typeof w.requestIdleCallback === 'function') {
      w.requestIdleCallback(loadGtm, { timeout: 3000 });
    } else {
      w.setTimeout(loadGtm, 3000);
    }
  }

  w.addEventListener('load', loadWhenIdle, { once: true });
  ['pointerdown', 'keydown', 'touchstart', 'click'].forEach(function (type) {
    w.addEventListener(type, loadGtm, { once: true, passive: true, capture: true });
  });

  d.addEventListener('click', function (event) {
    var target = event.target;
    var link = target && target.closest ? target.closest('a[href]') : null;
    if (!link) return;

    var href = link.getAttribute('href') || '';
    var eventName = /^https?:\/\/(?:www\.)?wa\.me\//i.test(href)
      ? 'whatsapp_click'
      : (/^tel:/i.test(href) ? 'phone_click' : '');
    if (eventName) w.dataLayer.push({ event: eventName, link_url: link.href });
  });
})(window, document);
