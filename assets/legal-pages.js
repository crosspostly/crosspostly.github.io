"use strict";
(() => {
 const main=document.querySelector('[data-legal-document]');
 const links={privacy:'privacy-policy.html',data:'data-consent.html',marketing:'marketing-consent.html',cookies:'cookies.html'};
 let data;
 async function render() {
  if(!data){const r=await fetch('assets/legal-documents.json?v=dom-2026-10-23-ga4-v1');if(!r.ok)return;data=await r.json();}
  const language=window.DOMI18N?.language||document.documentElement.lang||'en';
  const docs=(data.locales[language]||data.locales.en).docs,doc=main?docs[main.dataset.legalDocument]:null;
  if(main) {
  document.title=doc.title+' — DOM';
  document.getElementById('legal-document-title').textContent=doc.title;
  const content=document.getElementById('legal-document-sections');content.replaceChildren();
  for(const part of doc.sections) {const s=document.createElement('section'),h=document.createElement('h2');h.textContent=part.title;s.append(h);for(const text of part.body){const p=document.createElement('p');p.textContent=text;s.append(p);}content.append(s);}
  }
  for(const [key,path] of Object.entries(links))for(const a of document.querySelectorAll(`a[href^="${path}"]`)) {a.dataset.noTranslate='';a.textContent=docs[key].title;a.href=path+'?lang='+language;}
 }
 document.addEventListener('dom-language-change',()=>render().catch(()=>{}));render().catch(()=>{});
})();
