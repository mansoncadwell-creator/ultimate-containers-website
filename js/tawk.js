(() => {
  'use strict';
  const KEY = 'uci_cookie_preferences_v1';
  const PROPERTY_ID = '6b06aa73398c563cb2397876';
  let loaded = false;
  function allowed() { try { return JSON.parse(localStorage.getItem(KEY) || 'null')?.chat === true; } catch (_) { return false; } }
  function loadWidget() {
    if (loaded || !allowed()) return;
    loaded = true;
    window.Tawk_API = window.Tawk_API || {};
    const hideWidget = () => {
      if (typeof window.Tawk_API.hideWidget === 'function') window.Tawk_API.hideWidget();
    };
    window.Tawk_API.onBeforeLoad = hideWidget;
    window.Tawk_API.onLoad = hideWidget;
    window.Tawk_LoadStart = new Date();
    const script = document.createElement('script');
    script.async = true; script.src = 'https://embed.tawk.to/' + PROPERTY_ID + '/default';
    script.charset = 'UTF-8'; script.setAttribute('crossorigin', '*');
    document.head.appendChild(script);
  }
  function clearWidgetStorage() {
    const expiry = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    for (const part of document.cookie.split(';')) {
      const name = part.split('=')[0].trim();
      if (/^(twk_|TawkConnectionTime|Tawk_)/i.test(name)) {
        document.cookie = name + '=; ' + expiry;
        if (location.hostname) document.cookie = name + '=; ' + expiry + '; domain=.' + location.hostname;
      }
    }
    for (const storage of [localStorage, sessionStorage]) {
      for (const key of Object.keys(storage)) if (/^(twk_|Tawk_|\$navigator\.)/i.test(key) || /^(previousNav|tawk_sv|tawk_has_register_visitor)$/i.test(key)) storage.removeItem(key);
    }
  }
  window.addEventListener('uci:cookie-preferences-updated', event => {
    if (event.detail?.chat === true) loadWidget();
    else if (loaded) { clearWidgetStorage(); location.reload(); }
  });
  if (allowed()) loadWidget(); else clearWidgetStorage();
})();
