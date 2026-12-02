"use strict";
(() => {
  if (window.DOMAnalytics) return;
  const id = "G-HVNNDNJH0T", disabled = "ga-disable-" + id;
  let loaded = false, sent = false;
  window[disabled] = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  const denied = {analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"};
  window.gtag("consent", "default", denied);
  function cleanUrl(value) {
    try { const u = new URL(value); return u.protocol === "https:" || u.protocol === "http:" ? u.origin + u.pathname : ""; }
    catch (_) { return ""; }
  }
  function removeCookies() {
    const domains = location.hostname.split(".");
    for (const entry of document.cookie.split(";")) {
      const name = entry.split("=")[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      const expired = name + "=; Max-Age=0; Path=/; SameSite=Lax";
      document.cookie = expired;
      for (let i = 0; i < domains.length - 1; i++) document.cookie = expired + "; Domain=." + domains.slice(i).join(".");
    }
  }
  function sync() {
    const allowed = window.DOMPrivacy?.analyticsAllowed?.() === true;
    window[disabled] = !allowed;
    window.gtag("consent", "update", {...denied,analytics_storage:allowed ? "granted" : "denied"});
    if (!allowed) { removeCookies(); return; }
    if (!loaded) {
      loaded = true;
      window.gtag("js", new Date());
      window.gtag("config", id, {send_page_view:false,cookie_expires:15552000,allow_google_signals:false,allow_ad_personalization_signals:false,
        page_location:cleanUrl(location.href),page_referrer:cleanUrl(document.referrer)});
      const script = document.createElement("script");
      script.id = "dom-google-analytics"; script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
      document.head.appendChild(script);
    }
    if (!sent) {
      sent = true;
      window.gtag("event", "page_view", {page_title:document.title,page_location:cleanUrl(location.href),page_referrer:cleanUrl(document.referrer)});
    }
  }
  window.DOMAnalytics = {sync};
  document.addEventListener("dom-privacy-change", sync);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sync);
  else sync();
})();
