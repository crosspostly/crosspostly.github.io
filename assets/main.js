"use strict";
(() => {
  const t = (message, values) => window.DOMI18N ? window.DOMI18N.t(message, values) : message;
  const menu = document.querySelector(".menu-toggle");
  const nav = document.getElementById("navigation");
  function closeMenu() { if (!menu || !nav) return; menu.setAttribute("aria-expanded", "false"); nav.classList.remove("is-open"); }
  menu?.addEventListener("click", () => { const open = menu.getAttribute("aria-expanded") !== "true"; menu.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open); });
  nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && menu?.getAttribute("aria-expanded") === "true") { closeMenu(); menu.focus(); } });

  const gallery = document.getElementById("photo-gallery");
  const galleryLinks = Array.from(document.querySelectorAll("[data-gallery-open]"));
  if (gallery && typeof gallery.showModal === "function" && galleryLinks.length) {
    const slides = galleryLinks.map(link => {
      const card = link.closest(".showcase-card, .presentation-case");
      const comparison = link.closest("figure");
      return {card, comparison, src: link.getAttribute("href"), alt: link.querySelector("img").alt,
        category: card.querySelector(".category-label, .case-heading .eyebrow").textContent,
        title: card.querySelector("h3").textContent,
        description: card.matches(".presentation-case") ? comparison.querySelector("figcaption").textContent : card.querySelector(".showcase-caption>p:last-child").textContent};
    });
    const image = gallery.querySelector(".gallery-photo");
    const thumbs = gallery.querySelector(".gallery-thumbnails");
    let current = 0;
    let opener = null;
    let previousOverflow = "";
    let touchStart = null;
    function showSlide(index) {
      current = (index + slides.length) % slides.length;
      const slide = slides[current];
      image.src = slide.src;
      image.alt = galleryLinks[current].querySelector("img").alt;
      gallery.querySelector(".gallery-category").textContent = slide.card.querySelector(".category-label, .case-heading .eyebrow").textContent;
      gallery.querySelector("#gallery-title").textContent = slide.card.querySelector("h3").innerText.replace(/\s+/g, " ").trim();
      gallery.querySelector(".gallery-description").textContent = slide.card.matches(".presentation-case") ? slide.comparison.querySelector("figcaption").textContent : slide.card.querySelector(".showcase-caption>p:last-child").textContent;
      gallery.querySelector(".gallery-counter").textContent = `${String(current + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      thumbs.querySelectorAll("button").forEach((button, i) => button.setAttribute("aria-pressed", String(i === current)));
    }
    slides.forEach((slide, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", t("View {category} photograph", {category:slide.category}));
      button.setAttribute("aria-pressed", "false");
      const thumbnail = document.createElement("img");
      thumbnail.src = slide.src;
      thumbnail.alt = "";
      thumbnail.loading = "lazy";
      button.append(thumbnail);
      button.addEventListener("click", () => showSlide(index));
      thumbs.append(button);
    });
    galleryLinks.forEach((link, index) => link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      showSlide(index);
      previousOverflow = document.body.style.overflow;
      gallery.showModal();
      document.body.style.overflow = "hidden";
      gallery.querySelector(".gallery-close").focus();
    }));
    gallery.querySelector(".gallery-close").addEventListener("click", () => gallery.close());
    document.addEventListener("dom-language-change", () => {
      thumbs.querySelectorAll("button").forEach((button, i) => button.setAttribute("aria-label", t("View {category} photograph", {category:slides[i].card.querySelector(".category-label, .case-heading .eyebrow").textContent})));
      if (gallery.open) showSlide(current);
    });
    gallery.querySelector(".gallery-previous").addEventListener("click", () => showSlide(current - 1));
    gallery.querySelector(".gallery-next").addEventListener("click", () => showSlide(current + 1));
    gallery.addEventListener("click", event => { if (event.target === gallery) gallery.close(); });
    gallery.addEventListener("close", () => { document.body.style.overflow = previousOverflow; touchStart = null; opener?.focus({preventScroll:true}); });
    gallery.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault(); showSlide(current + (event.key === "ArrowRight" ? 1 : -1));
      }
    });
    image.addEventListener("touchstart", event => { const touch = event.changedTouches[0]; touchStart = {x:touch.clientX,y:touch.clientY}; }, {passive:true});
    image.addEventListener("touchend", event => {
      if (!touchStart) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStart.x, dy = touch.clientY - touchStart.y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) showSlide(current + (dx < 0 ? 1 : -1));
      touchStart = null;
    }, {passive:true});
    image.addEventListener("touchcancel", () => { touchStart = null; }, {passive:true});
  }

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const targets = document.querySelectorAll('.section-heading, .showcase-card, .photo-price, .residency-layout, .process-grid>li');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); observer.unobserve(entry.target); }
    }), {threshold:0.08});
    targets.forEach((target, index) => { target.classList.add('reveal-ready'); target.style.setProperty('--reveal-delay', `${Math.min(index % 3, 2) * 75}ms`); observer.observe(target); });
    reducedMotion.addEventListener('change', event => { if (event.matches) { targets.forEach(target => target.classList.add('is-revealed')); observer.disconnect(); } });
  }

  const calc = document.getElementById("economics-form");
  function calculate() {
    if (!calc) return;
    const ota = document.getElementById("ota-share");
    const shift = document.getElementById("scenario-shift");
    const share = Number(ota.value);
    shift.max = String(Number.isFinite(share) ? Math.min(100, Math.max(0, share)) : 0);
    const error = document.getElementById("calc-error");
    const monthly = document.getElementById("monthly-commission");
    const annual = document.getElementById("annual-difference");
    if (!calc.checkValidity()) { monthly.textContent = "—"; annual.textContent = "—"; error.textContent = "Use valid inputs. The hypothetical shift must be between zero and your current OTA share."; return; }
    error.textContent = "";
    const values = Object.fromEntries(new FormData(calc));
    const revenue = Number(values.revenue);
    const commission = Number(values.commission);
    const directCost = Number(values.directCost);
    const change = Number(values.shift);
    const euro = new Intl.NumberFormat("en-IE", {style:"currency", currency:"EUR", maximumFractionDigits:0});
    monthly.textContent = euro.format(revenue * share / 100 * commission / 100);
    annual.textContent = euro.format(revenue * change / 100 * (commission - directCost) / 100 * 12);
    document.getElementById("scenario-detail").textContent = t("If {change} percentage points shifted to direct, with a {directCost}% direct-channel cost. A negative difference means higher costs in this scenario.", {change,directCost});
  }
  calc?.addEventListener("input", calculate);
  calc?.addEventListener("submit", event => event.preventDefault());
  calculate();
  document.addEventListener("dom-language-change", calculate);

  const config = window.DOM_CONFIG || {};
  const telegram = String(config.telegramUsername || "").trim().replace(/^@/, "");
  const telegramValid = /^[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(telegram);
  const email = String(config.contactEmail || "").trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  document.querySelectorAll("[data-telegram-link]").forEach(link => { if (telegramValid) { link.href = `https://t.me/${telegram}`; link.hidden = false; link.target = "_blank"; link.rel = "noopener noreferrer"; } });
  document.querySelectorAll("[data-email-link]").forEach(link => { if (emailValid) { link.href = `mailto:${email}`; link.hidden = false; } });
  const form = document.getElementById("lead-form");
  function focusEnquiry() {
    if (!form) return;
    const target = document.getElementById(firstStepDone ? 'enquiry-receipt' : 'lead-contact');
    target?.focus({preventScroll:true});
    form.scrollIntoView({behavior:'instant',block:'start'});
  }
  document.querySelectorAll('a[href="#sample"]').forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !form) return;
    event.preventDefault();
    closeMenu();
    history.replaceState(null, '', '#sample');
    focusEnquiry();
  }));
  const packageSelect = document.getElementById("lead-package");
  const allowedPackages = ["Room category", "Property gallery", "On-property project", "Custom"];
  document.querySelectorAll("[data-package]").forEach(link => link.addEventListener("click", () => {
    if (packageSelect && allowedPackages.includes(link.dataset.package)) packageSelect.value = link.dataset.package;
  }));
  let firstStepDone = false, requestId = '', submitting = false;
  document.addEventListener('DOMContentLoaded', () => {
    if (location.hash === '#sample') requestAnimationFrame(focusEnquiry);
  });
  if (form) {
    const primary = document.getElementById('lead-submit'), details = document.getElementById('details-submit');
    primary.disabled = false;
    primary.textContent = t('Send my enquiry');
    details.textContent = t('Send these additional details');
    document.getElementById('consent-field').hidden = false;
    const consent = document.getElementById('lead-consent'); consent.required = true;
    const receipt = document.getElementById('enquiry-receipt');
    const detailsStatus = document.getElementById('details-status');
    function updateReceiptLanguage() {
      document.getElementById('enquiry-checklist-download').href = `assets/downloads/DOM-hotel-photo-checklist-${window.DOMI18N?.language || 'en'}.pdf`;
      document.getElementById('receipt-contact').textContent = t('We will reply to: {contact}', {contact:document.getElementById('lead-contact').value});
    }
    document.addEventListener('dom-language-change', updateReceiptLanguage);
    document.getElementById('submission-note').textContent = t('We will reply using the contact you provide.');
    function validateEnquiry() {
      const contact = document.getElementById('lead-contact');
      const inputContact=contact.value.trim();
      const telegramLink=/^(?:https:\/\/)?t\.me\/([a-zA-Z][a-zA-Z0-9_]{4,31})\/?$/i.exec(inputContact);
      contact.value=telegramLink?'@'+telegramLink[1]:/^\+[\d ().-]+$/.test(inputContact)?inputContact.replace(/[ ().-]/g,''):inputContact;
      contact.setCustomValidity(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.value.trim()) || /^@[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(contact.value.trim()) || /^\+[1-9]\d{7,14}$/.test(contact.value.trim()) ? '' : t('Use an email, Telegram @username or WhatsApp number with country code, for example +919876543210.'));
      for (const id of ['lead-country','lead-city']) {const field=document.getElementById(id);field.setCustomValidity(field.value.trim()?'':t('Enter the country and city of your hotel.'));}
      consent.setCustomValidity(consent.checked?'':t('Please agree to storing your enquiry.'));
      for (const id of ['lead-website','lead-photos','lead-maps']) {
        const input=document.getElementById(id);input.setCustomValidity('');
        if(input.value.trim()) {try{const url=new URL(input.value.trim());if(!['http:','https:'].includes(url.protocol)||url.username||url.password)throw Error();}catch{input.setCustomValidity(t('Use a full http or https link.'));}}
      }
      const invalid=form.querySelector(':invalid');
      if(invalid)for(let parent=invalid.parentElement;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
      return form.reportValidity();
    }
    form.addEventListener('input',event=>{
      event.target.setCustomValidity?.('');
      if (firstStepDone && event.target.closest('#enquiry-details')) detailsStatus.textContent = '';
    });
    form.addEventListener('submit',async event=>{
      event.preventDefault();if(submitting||document.getElementById('lead-middle-name').value||!validateEnquiry())return;
      const values=Object.fromEntries(new FormData(form));
      const stage=firstStepDone?'details':'enquiry';
      if(!requestId && globalThis.crypto?.randomUUID) requestId=crypto.randomUUID();
      const status=stage==='details'?detailsStatus:document.getElementById('form-status');
      submitting=true;primary.disabled=true;details.disabled=true;status.dataset.state='pending';status.textContent=t(stage==='details'?'Sending additional details…':'Saving your enquiry…');
      try {
        const response=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(25000),body:JSON.stringify({...values,consent:consent.checked,stage,requestId,language:window.DOMI18N?.language||'en'})});
        const result=await response.json();
        if(!response.ok||result.ok!==true||!result.requestId)throw Error();
        requestId=result.requestId;
        status.dataset.state='success';
        if (stage==='details') {
          status.textContent=t('Your additional details have been sent. We will use them to prepare your proposal.');
          status.focus();
        } else {
          firstStepDone=true;document.getElementById('enquiry-details').hidden=false;
          document.getElementById('enquiry-initial').hidden=true;
          status.textContent='';status.hidden=true;
          updateReceiptLanguage();receipt.hidden=false;
          for(const id of ['lead-contact','lead-country','lead-city'])document.getElementById(id).readOnly=true;
          receipt.focus({preventScroll:true});receipt.scrollIntoView({behavior:'instant',block:'start'});
        }
      }catch{
        status.dataset.state='error';
        status.textContent=t(stage==='details'?'Could not send the additional details. Your enquiry is already saved. Please try again.':'Could not save your enquiry. Please try again or contact us on Telegram.');
        status.focus();
      }
      finally{submitting=false;primary.disabled=false;details.disabled=false;}
    });
  }
  function revealAnchor() {
    const id = location.hash.slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    for (let parent = target?.parentElement; parent; parent = parent.parentElement) if (parent.tagName === "DETAILS") parent.open = true;
  }
  window.addEventListener("hashchange", () => {
    revealAnchor();
    if (location.hash === '#sample') focusEnquiry();
  });
  revealAnchor();
  document.querySelector("[data-print]")?.addEventListener("click", () => window.print());
  const checklistDialog = document.getElementById("checklist-dialog");
  const checklistForm = document.getElementById("checklist-form");
  if (checklistDialog && checklistForm) {
    let checklistOpener, checklistSaved = false, checklistRequestId = '', checklistAddress = '';
    const email = document.getElementById("checklist-email");
    const status = document.getElementById("checklist-status");
    const submit = document.getElementById("checklist-submit");
    const download = document.getElementById("checklist-download");
    const fallback = document.createElement('a');
    fallback.href = `https://t.me/${telegramValid ? telegram : 'daoqub'}`;
    fallback.textContent = t('Write to us on Telegram');
    fallback.className = 'text-link';
    fallback.hidden = true;
    fallback.target = '_blank'; fallback.rel = 'noopener noreferrer';
    status.after(fallback);
    document.querySelectorAll("[data-checklist-open]").forEach(button => button.addEventListener("click", () => {
      checklistOpener = button; checklistDialog.showModal(); email.focus();
    }));
    checklistDialog.querySelector(".checklist-close").addEventListener("click", () => checklistDialog.close());
    checklistDialog.addEventListener("close", () => checklistOpener?.focus());
    email.addEventListener("input", () => email.setCustomValidity(""));
    document.getElementById("checklist-consent").addEventListener("change", event => event.target.setCustomValidity(""));
    function updateChecklistLanguage() {
      if (checklistSaved) download.href = `assets/downloads/DOM-hotel-photo-checklist-${window.DOMI18N?.language || "en"}.pdf`;
    }
    document.addEventListener("dom-language-change", updateChecklistLanguage);
    checklistForm.addEventListener("submit", async event => {
      event.preventDefault();
      const address = email.value.trim();
      email.setCustomValidity(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) ? "" : t("Enter a valid email address."));
      const consent = document.getElementById("checklist-consent");
      consent.setCustomValidity(consent.checked ? "" : t("Please agree to the email storage notice."));
      if (!checklistForm.reportValidity() || submit.disabled) return;
      if (checklistAddress !== address.toLowerCase() || !checklistRequestId) {
        checklistAddress = address.toLowerCase(); checklistRequestId = crypto.randomUUID();
      }
      fallback.hidden = true;
      submit.disabled = true; status.textContent = t("Saving your request…");
      try {
        const response = await fetch("/api/checklist", {method:"POST",headers:{"Content-Type":"application/json"},signal:AbortSignal.timeout(25000),body:JSON.stringify({email:address,requestId:checklistRequestId,language:window.DOMI18N?.language||"en",consent:document.getElementById("checklist-consent").checked,websiteCheck:checklistForm.elements.namedItem("websiteCheck").value})});
        const result = await response.json();
        if (!response.ok || result.ok !== true || !result.requestId) throw Error(result.code || "unavailable");
        checklistSaved = true; updateChecklistLanguage(); download.hidden = false;
        checklistForm.hidden = true; status.textContent = t("Your checklist is ready."); download.focus();
      } catch (error) {
        status.textContent = t(error.message === "wait" ? "Please wait a minute before trying again." : "Could not save your request. Please try again.");
        fallback.hidden = false;
      } finally {submit.disabled = false;}
    });
  }
})();
