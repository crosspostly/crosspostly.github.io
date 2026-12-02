"use strict";
(() => {
  const key = "dom-cookie-choice", version = "dom-2026-10-23-ga4-v1";
  const text = {
  "en": [
    "Privacy choices",
    "Language storage and Google Analytics are optional and off until you choose them. Your choice is remembered for six months. Advertising consent stays off. All site features work if you reject optional cookies.",
    "Save selected",
    "Reject optional",
    "Cookie details",
    "Cookie settings",
    "Remember language",
    "Allow Google Analytics"
  ],
  "ru": [
    "Настройки конфиденциальности",
    "Сохранение языка и Google Analytics необязательны и выключены до вашего выбора. Решение сохраняется на шесть месяцев. Рекламное отслеживание выключено. При отказе все функции сайта работают.",
    "Сохранить выбранное",
    "Отклонить необязательное",
    "Подробнее о cookies",
    "Настройки cookies",
    "Запоминать язык",
    "Разрешить Google Analytics"
  ],
  "th": [
    "การตั้งค่าความเป็นส่วนตัว",
    "การบันทึกภาษาและ Google Analytics เป็นทางเลือกและจะปิดไว้จนกว่าคุณจะยินยอม เราจำตัวเลือกของคุณไว้หกเดือน การติดตามโฆษณายังคงปิดอยู่ คุณใช้เว็บไซต์ได้แม้ปฏิเสธคุกกี้ที่ไม่จำเป็น",
    "บันทึกตัวเลือก",
    "ปฏิเสธส่วนเสริม",
    "รายละเอียดคุกกี้",
    "ตั้งค่าคุกกี้",
    "จดจำภาษา",
    "อนุญาต Google Analytics"
  ],
  "hi": [
    "गोपनीयता विकल्प",
    "भाषा सहेजना और Google Analytics वैकल्पिक हैं और आपकी अनुमति तक बंद रहते हैं। आपका निर्णय छह महीने याद रखा जाता है। विज्ञापन ट्रैकिंग बंद रहती है। वैकल्पिक कुकी अस्वीकार करने पर भी सभी सुविधाएँ काम करती हैं।",
    "चुने विकल्प सहेजें",
    "वैकल्पिक अस्वीकार करें",
    "कुकी विवरण",
    "कुकी सेटिंग",
    "भाषा याद रखें",
    "Google Analytics की अनुमति दें"
  ],
  "bn": [
    "গোপনীয়তার পছন্দ",
    "ভাষা সংরক্ষণ এবং Google Analytics ঐচ্ছিক এবং আপনার সম্মতি না দেওয়া পর্যন্ত বন্ধ থাকে। আপনার সিদ্ধান্ত ছয় মাস মনে রাখা হয়। বিজ্ঞাপন ট্র্যাকিং বন্ধ থাকে। ঐচ্ছিক কুকি প্রত্যাখ্যান করলেও সব সুবিধা কাজ করে।",
    "নির্বাচিত পছন্দ সংরক্ষণ",
    "ঐচ্ছিক প্রত্যাখ্যান",
    "কুকির বিবরণ",
    "কুকি সেটিংস",
    "ভাষা মনে রাখুন",
    "Google Analytics অনুমোদন"
  ],
  "mr": [
    "गोपनीयता पर्याय",
    "भाषा जतन करणे आणि Google Analytics ऐच्छिक आहेत आणि तुमची परवानगी मिळेपर्यंत बंद असतात. तुमचा निर्णय सहा महिने लक्षात ठेवला जातो. जाहिरात ट्रॅकिंग बंद राहते. ऐच्छिक कुकी नाकारल्या तरी सर्व सुविधा चालतात.",
    "निवडलेले पर्याय जतन करा",
    "ऐच्छिक नाकारा",
    "कुकी तपशील",
    "कुकी सेटिंग्ज",
    "भाषा लक्षात ठेवा",
    "Google Analytics ला परवानगी द्या"
  ],
  "ta": [
    "தனியுரிமை விருப்பங்கள்",
    "மொழியைச் சேமிப்பதும் Google Analytics பயன்பாடும் விருப்பமானவை; உங்கள் அனுமதி வரை முடக்கப்பட்டிருக்கும். உங்கள் தேர்வு ஆறு மாதங்கள் நினைவில் வைக்கப்படும். விளம்பரக் கண்காணிப்பு முடக்கப்பட்டிருக்கும். விருப்பக் குக்கீகளை மறுத்தாலும் அனைத்து வசதிகளும் செயல்படும்.",
    "தேர்வுகளைச் சேமிக்கவும்",
    "விருப்பமானவற்றை மறுக்கவும்",
    "குக்கீ விவரங்கள்",
    "குக்கீ அமைப்புகள்",
    "மொழியை நினைவில் வைக்கவும்",
    "Google Analytics அனுமதிக்கவும்"
  ]
};
  let choice = null, panel, returnFocus;
  const removeLanguage = () => { try { localStorage.removeItem("dom-language"); } catch (_) {} };
  function valid(value) {
    return value && value.version === version && typeof value.preferences === "boolean" && typeof value.analytics === "boolean" &&
      Number.isFinite(value.time) && Number.isFinite(value.expires) && value.time <= Date.now() &&
      value.expires > Date.now() && value.expires > value.time && value.expires <= value.time + 184 * 86400000;
  }
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    if (valid(stored)) choice = stored;
    else localStorage.removeItem(key);
  } catch (_) { /* No storage: keep choices in memory for this page. */ }
  if (!choice?.preferences) removeLanguage();
  function preferencesAllowed() {
    if (choice && !valid(choice)) {
      choice = null;
      try { localStorage.removeItem(key); } catch (_) {}
      removeLanguage();
      if (panel) { panel.hidden = false; resize(); }
    }
    // GPC never opts a visitor in. Only an explicit choice enables language storage.
    return choice?.preferences === true;
  }
  function resize() {
    document.body.style.setProperty("--dom-privacy-space", panel && !panel.hidden ? `${panel.getBoundingClientRect().height + 16}px` : "0px");
  }
  function analyticsAllowed() {
    return valid(choice) && choice.analytics === true;
  }
  function setPreferences(allowed, analytics = false) {
    const time = Date.now(), expiry = new Date(time);
    expiry.setUTCMonth(expiry.getUTCMonth() + 6);
    choice = {version, time, expires: expiry.getTime(), preferences: allowed === true, analytics: analytics === true};
    try { localStorage.setItem(key, JSON.stringify(choice)); } catch (_) {}
    if (!choice.preferences) removeLanguage();
    document.dispatchEvent(new CustomEvent("dom-privacy-change", {detail:{preferences:choice.preferences,analytics:choice.analytics}}));
    if (panel) { panel.hidden = true; resize(); }
    returnFocus?.focus();
  }
  function openSettings(trigger) {
    if (!panel) return;
    returnFocus = trigger || document.querySelector("[data-cookie-settings]");
    render(); panel.hidden = false; resize();
    panel.querySelector("[data-cookie-allow]").focus();
  }
  window.DOMPrivacy = {preferencesAllowed, analyticsAllowed, setPreferences, openSettings};
  function render() {
    const language = window.DOMI18N?.language || new URL(location.href).searchParams.get("lang") || document.documentElement.lang;
    const code = text[language] ? language : "en", labels = text[code];
    panel.lang = code;
    panel.querySelector("h2").textContent = labels[0];
    panel.querySelector("p").textContent = labels[1];
    panel.querySelector("[data-choice-preferences] span").textContent = labels[6];
    panel.querySelector("[data-choice-analytics] span").textContent = labels[7];
    panel.querySelector("[data-choice-preferences] input").checked = choice?.preferences === true;
    panel.querySelector("[data-choice-analytics] input").checked = choice?.analytics === true;
    panel.querySelector("[data-cookie-allow]").textContent = labels[2];
    panel.querySelector("[data-cookie-reject]").textContent = labels[3];
    const link = panel.querySelector("a");
    link.textContent = labels[4]; link.href = `/cookies.html?lang=${code}`;
    document.querySelectorAll("[data-cookie-settings]").forEach(button => {
      button.setAttribute("data-no-translate", ""); button.textContent = labels[5];
      button.setAttribute("aria-controls", "dom-cookie-preferences");
    });
    resize();
  }
  function init() {
    panel = document.createElement("section");
    panel.id = "dom-cookie-preferences"; panel.className = "dom-cookie-preferences";
    panel.setAttribute("data-no-translate", ""); panel.setAttribute("aria-labelledby", "dom-cookie-title");
    panel.innerHTML = '<div class="dom-cookie-copy"><h2 id="dom-cookie-title"></h2><p></p><a href="/cookies.html"></a><div class="dom-cookie-options"><label data-choice-preferences><input type="checkbox" name="preferences"><span></span></label><label data-choice-analytics><input type="checkbox" name="analytics"><span></span></label></div></div><div class="dom-cookie-actions"><button type="button" data-cookie-allow></button><button type="button" data-cookie-reject></button></div>';
    panel.hidden = !!choice;
    document.body.append(panel);
    if (!document.querySelector("[data-cookie-settings]")) {
      const footer = document.querySelector("footer nav, footer");
      if (footer) {
        const button = document.createElement("button"); button.type = "button";
        button.className = "dom-cookie-settings"; button.setAttribute("data-cookie-settings", ""); footer.append(button);
      }
    }
    panel.querySelector("[data-cookie-allow]").addEventListener("click", () => setPreferences(panel.querySelector("[data-choice-preferences] input").checked, panel.querySelector("[data-choice-analytics] input").checked));
    panel.querySelector("[data-cookie-reject]").addEventListener("click", () => setPreferences(false));
    document.addEventListener("click", event => {
      const trigger = event.target.closest("[data-cookie-settings]");
      if (trigger) { event.preventDefault(); openSettings(trigger); }
    });
    panel.addEventListener("keydown", event => {
      if (event.key === "Escape" && choice) { panel.hidden = true; resize(); returnFocus?.focus(); }
    });
    document.addEventListener("dom-language-change", render);
    window.addEventListener("resize", resize);
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(resize).observe(panel);
    render();
  }
  window.addEventListener("storage", event => {
    if (event.key !== key && event.key !== null) return;
    try { const value = JSON.parse(localStorage.getItem(key)); choice = valid(value) ? value : null; } catch (_) { choice = null; }
    if (!preferencesAllowed()) removeLanguage();
    document.dispatchEvent(new CustomEvent("dom-privacy-change", {detail:{preferences:preferencesAllowed(),analytics:analyticsAllowed()}}));
    if (panel) { panel.hidden = !!choice; resize(); }
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
