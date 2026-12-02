"use strict";
(() => {
  const script = document.currentScript.src, version = "dom-2026-10-15-v1";
  const languages = {en:"English",ru:"Русский",hi:"हिन्दी",bn:"বাংলা",mr:"मराठी",ta:"தமிழ்"};
  let copy, loading, dialog, form, opener, asset, busy = false, requestId, fingerprint, result = "", uiLanguage = "en";
  const currentLanguage = () => window.DOMI18N?.language || document.documentElement.lang || "en";
  const labels = () => copy[uiLanguage] || copy.en;
  const get = name => form.elements.namedItem(name);
  async function load() {
    if (copy) return;
    if (!loading) loading = fetch(new URL("document-request-copy.json", script)).then(response => {
      if (!response.ok) throw new Error("Document request language unavailable");
      return response.json();
    }).then(value => { copy = value; }).finally(() => { loading = null; });
    await loading;
  }
  function renderDownloads() {
    const local = document.getElementById("shoot-pdf"), english = document.getElementById("shoot-english");
    if (local) {
      local.setAttribute("data-no-translate", ""); local.removeAttribute("download");
      if (copy && local.textContent !== labels()[28]) local.textContent = labels()[28];
    }
    if (english) { english.hidden = true; english.style.display = "none"; english.removeAttribute("download"); }
  }
  function updateLanguageOptions(preferred = get("language").value) {
    const allowed = asset === "rates" && get("market").value === "ru" ? ["ru"] :
      asset === "rates" && get("market").value === "in" ? ["en","hi","bn","mr","ta"] : Object.keys(languages);
    const select = get("language");
    if ([...select.options].map(option => option.value).join() !== allowed.join()) {
      select.replaceChildren(...allowed.map(code => {
        const option = document.createElement("option"); option.value = code; option.textContent = languages[code]; return option;
      }));
    }
    select.value = allowed.includes(preferred) ? preferred : allowed[0];
  }
  function render() {
    if (!copy) return;
    uiLanguage = languages[currentLanguage()] ? currentLanguage() : "en";
    renderDownloads();
    if (!dialog) return;
    const words = labels(); dialog.lang = uiLanguage;
    updateLanguageOptions();
    dialog.querySelectorAll("[data-doc-copy]").forEach(element => { element.textContent = words[Number(element.dataset.docCopy)]; });
    dialog.querySelector("#document-request-title").textContent = `${words[0]} · ${words[asset === "rates" ? 2 : 1]}`;
    dialog.querySelectorAll("[data-doc-legal]").forEach(link => { link.href = `${link.dataset.docLegal}.html?lang=${uiLanguage}`; });
    get("market").closest(".dom-document-field").hidden = asset !== "rates";
    const suggestion = uiLanguage === "ru" ? words[7] : ["hi","bn","mr","ta"].includes(uiLanguage) ? words[6] : words[8];
    get("jurisdiction").querySelector('option[value=""]').textContent = `${words[13]} (${words[30]}: ${suggestion})`;
    const unavailable = asset === "rates" && get("market").value === "other";
    dialog.querySelector(".dom-document-unavailable").hidden = !unavailable;
    dialog.querySelector('[type="submit"]').disabled = busy || unavailable;
    dialog.querySelector('[type="submit"]').textContent = words[busy ? 20 : 19];
    if (result) showStatus(result);
  }
  function showStatus(kind) {
    result = kind;
    const status = dialog.querySelector(".dom-document-status");
    const index = {sent:21,queued:22,unavailable:23,error:24,invalid:25}[kind];
    status.textContent = index ? labels()[index] : "";
    if ((kind === "sent" || kind === "queued") && get("marketingConsent").checked) status.textContent += " " + labels()[29];
    status.setAttribute("role", ["sent","queued"].includes(kind) ? "status" : "alert");
  }
  function close() { if (dialog?.open) dialog.close(); }
  function build() {
    dialog = document.createElement("dialog"); dialog.id = "document-request-dialog";
    dialog.className = "dom-document-request"; dialog.setAttribute("data-no-translate", "");
    dialog.setAttribute("aria-labelledby", "document-request-title");
    dialog.innerHTML = `<button class="dom-document-close" type="button" data-doc-copy="27"></button><h2 id="document-request-title"></h2>
<form><div class="dom-document-field"><label for="document-email" data-doc-copy="3"></label><input id="document-email" name="email" type="email" autocomplete="email" maxlength="254" required></div>
<div class="dom-document-grid"><div class="dom-document-field"><label for="document-language" data-doc-copy="4"></label><select id="document-language" name="language"></select></div>
<div class="dom-document-field"><label for="document-market" data-doc-copy="5"></label><select id="document-market" name="market"><option value="in" data-doc-copy="6"></option><option value="ru" data-doc-copy="7"></option><option value="other" data-doc-copy="8"></option></select></div></div>
<div class="dom-document-field"><label for="document-jurisdiction" data-doc-copy="9"></label><p id="document-jurisdiction-help" data-doc-copy="10"></p><select id="document-jurisdiction" name="jurisdiction" aria-describedby="document-jurisdiction-help" required><option value=""></option><option value="in" data-doc-copy="6"></option><option value="ru" data-doc-copy="7"></option><option value="eu" data-doc-copy="11"></option><option value="uk" data-doc-copy="12"></option><option value="other" data-doc-copy="8"></option></select></div>
<div class="dom-document-consent"><label><input name="dataConsent" type="checkbox" required><span data-doc-copy="14"></span></label><a data-doc-legal="data-consent" data-doc-copy="17"></a></div>
<div class="dom-document-consent"><label><input name="deliveryConsent" type="checkbox" required><span data-doc-copy="15"></span></label></div>
<div class="dom-document-consent"><label><input name="marketingConsent" type="checkbox"><span data-doc-copy="16"></span></label><a data-doc-legal="marketing-consent" data-doc-copy="18"></a></div>
<div hidden aria-hidden="true"><input name="websiteCheck" tabindex="-1" autocomplete="off"></div>
<p class="dom-document-unavailable" data-doc-copy="26" hidden></p><button type="submit" data-doc-copy="19"></button></form>
<p class="dom-document-status" tabindex="-1" aria-live="polite"></p>`;
    document.body.append(dialog); form = dialog.querySelector("form");
    Object.entries(languages).forEach(([value, name]) => { const option = document.createElement("option"); option.value = value; option.textContent = name; get("language").append(option); });
    dialog.querySelector(".dom-document-close").addEventListener("click", close);
    dialog.addEventListener("close", () => opener?.isConnected && opener.focus());
    form.addEventListener("change", () => { result = ""; showStatus(""); requestId = null; fingerprint = null; render(); });
    form.addEventListener("submit", submit);
  }
  async function open(options = {}, source) {
    if (busy) return;
    try { await load(); } catch (_) { window.alert("Email delivery is currently unavailable. Contact: shekhovpavel@gmail.com"); return; }
    if (!dialog) build();
    if (dialog.open) return;
    opener = source || document.activeElement; asset = options.asset === "rates" ? "rates" : "checklist";
    form.reset(); form.hidden = false; result = ""; requestId = null; fingerprint = null;
    get("market").value = ["in","ru","other"].includes(options.market) ? options.market : "other";
    updateLanguageOptions(languages[options.language] ? options.language : currentLanguage());
    render(); showStatus(""); dialog.showModal(); get("email").focus();
  }
  async function submit(event) {
    event.preventDefault();
    if (busy || asset === "rates" && get("market").value === "other") return;
    if (!form.reportValidity() || !get("dataConsent").checked || !get("deliveryConsent").checked || !get("jurisdiction").value) { showStatus("invalid"); return; }
    const payload = {email:get("email").value.trim(), language:get("language").value, market:get("market").value, asset, jurisdiction:get("jurisdiction").value,
      dataConsent:get("dataConsent").checked, deliveryConsent:get("deliveryConsent").checked, marketingConsent:get("marketingConsent").checked,
      privacyVersion:version, consentVersion:version, websiteCheck:get("websiteCheck").value};
    const context = JSON.stringify({...payload, uiLanguage});
    if (context !== fingerprint || !requestId) { requestId = crypto.randomUUID(); fingerprint = context; }
    payload.requestId = requestId;
    busy = true; result = ""; render();
    const inputs = [...form.querySelectorAll("input,select")]; inputs.forEach(input => input.disabled = true);
    try {
      const response = await fetch("/api/document-request", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload), signal:AbortSignal.timeout(20000)});
      let ack; try { ack = await response.json(); } catch (_) {}
      if (response.status === 503) showStatus("unavailable");
      else if (response.ok && ack?.ok === true && ack.requestId === payload.requestId && ["sent","queued"].includes(ack.delivery)) { form.hidden = true; showStatus(ack.delivery); }
      else showStatus("error");
    } catch (_) { showStatus("error"); }
    finally { busy = false; inputs.forEach(input => input.disabled = false); render(); if (dialog.open) dialog.querySelector(".dom-document-status").focus(); }
  }
  window.DOMDocumentRequest = {open, close};
  document.addEventListener("click", event => {
    const target = event.target.closest("[data-document-request],#shoot-pdf,#shoot-english");
    if (!target) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const calculator = ["shoot-pdf","shoot-english"].includes(target.id);
    open({asset:calculator ? "rates" : target.dataset.documentRequest, market:calculator ? document.getElementById("shoot-market")?.value : target.dataset.documentMarket,
      language:target.id === "shoot-english" ? "en" : target.dataset.documentLanguage || currentLanguage()}, target);
  }, true);
  document.addEventListener("dom-language-change", () => { requestId = null; fingerprint = null; render(); });
  const init = () => { load().then(render).catch(() => {}); new MutationObserver(renderDownloads).observe(document.body, {childList:true,subtree:true,characterData:true}); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
