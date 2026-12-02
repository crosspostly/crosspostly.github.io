"use strict";
(() => {
 const VERSION='dom-2026-10-15-v1';
 const copy={
  en:['I consent to processing my contact and enquiry details to discuss and plan this shoot.','Personal-data consent','Privacy policy','Request the photo checklist by email','Pavel Shekhov','Business contact','Business details','Self-employed'],
  ru:['Даю согласие на обработку моих контактных данных и обращения для обсуждения и подготовки съёмки.','Согласие на обработку персональных данных','Политика обработки персональных данных','Получить чек-лист по email','Шехов Павел Васильевич','Контакты для обращений','Реквизиты','Самозанятый'],
  hi:['इस शूट पर चर्चा और योजना के लिए अपने संपर्क और पूछताछ की जानकारी के उपयोग की सहमति देता/देती हूँ।','व्यक्तिगत डेटा की सहमति','गोपनीयता नीति','चेकलिस्ट ईमेल से मँगाएँ','Pavel Shekhov','संपर्क','व्यावसायिक जानकारी','स्वरोज़गार'],
  bn:['এই শুট নিয়ে আলোচনা ও পরিকল্পনার জন্য আমার যোগাযোগ ও অনুসন্ধানের তথ্য ব্যবহারে সম্মতি দিচ্ছি।','ব্যক্তিগত তথ্যের সম্মতি','গোপনীয়তা নীতি','ইমেলে চেকলিস্ট চান','Pavel Shekhov','যোগাযোগ','ব্যবসার তথ্য','স্বনিযুক্ত'],
  mr:['या शूटबाबत चर्चा व नियोजनासाठी माझे संपर्क व चौकशीचे तपशील वापरण्यास संमती देतो/देते.','वैयक्तिक माहितीची संमती','गोपनीयता धोरण','चेकलिस्ट ईमेलने मागवा','Pavel Shekhov','संपर्क','व्यवसायाची माहिती','स्वयंरोजगार'],
  ta:['இந்தப் படப்பிடிப்பைப் பேசித் திட்டமிட எனது தொடர்பு மற்றும் விசாரணை விவரங்களைப் பயன்படுத்த ஒப்புக்கொள்கிறேன்.','தனிப்பட்ட தரவு ஒப்புதல்','தனியுரிமைக் கொள்கை','பட்டியலை மின்னஞ்சலில் கோருங்கள்','Pavel Shekhov','தொடர்பு','வணிக விவரங்கள்','சுயதொழில்']
 };
 function update() {
  const lang=window.DOMI18N?.language||document.documentElement.lang||'en',t=copy[lang]||copy.en;
  const label=document.getElementById('consent-text');
  if(label) {
   label.dataset.noTranslate='';label.replaceChildren(document.createTextNode(t[0]+' '));
   for(const [text,href] of [[t[1],'data-consent.html'],[t[2],'privacy-policy.html']]) {const a=document.createElement('a');a.href=href+'?lang='+lang;a.textContent=text;label.append(a,document.createTextNode(' '));}
  }
  const lead=document.getElementById('lead-form');
  if(lead)for(const name of ['privacyVersion','consentVersion']) {
   let input=lead.elements.namedItem(name);if(!input){input=document.createElement('input');input.type='hidden';input.name=name;lead.append(input);}input.value=VERSION;
  }
  const receipt=document.getElementById('enquiry-checklist-download');
  if(receipt){receipt.dataset.noTranslate='';receipt.textContent=t[3];receipt.removeAttribute('download');receipt.dataset.documentRequest='checklist';receipt.href='#document-request';}
  const guide=document.querySelector('.receipt-guide>p');
  if(guide) {
   const guidance={en:'Request the free hotel photo checklist by email in your chosen language.',ru:'Получите бесплатный чек-лист подготовки к съёмке на email на выбранном языке.',hi:'अपनी चुनी भाषा में होटल फोटो चेकलिस्ट ईमेल से मँगाएँ।',bn:'আপনার পছন্দের ভাষায় হোটেল ফটো চেকলিস্ট ইমেলে চান।',mr:'तुमच्या निवडलेल्या भाषेत हॉटेल फोटो चेकलिस्ट ईमेलने मागवा.',ta:'நீங்கள் தேர்ந்தெடுத்த மொழியில் ஹோட்டல் புகைப்படப் பட்டியலை மின்னஞ்சலில் கோருங்கள்.'};
   guide.dataset.noTranslate='';guide.textContent=guidance[lang]||guidance.en;
  }
  const operator=document.querySelector('[data-operator-details]');
  if(operator) {
   operator.dataset.noTranslate='';operator.replaceChildren();
   const h=document.createElement('h1');h.textContent=t[6];operator.append(h);
   const p=document.createElement('p');p.textContent=t[4]+(lang==='ru'?' · '+t[7]:'');operator.append(p);
   const a=document.createElement('a');a.href='mailto:shekhovpavel@gmail.com';a.textContent='shekhovpavel@gmail.com';operator.append(a,document.createElement('br'));
   const phone=document.createElement('a');phone.href='tel:+79773307720';phone.textContent='+7 977 330-77-20';operator.append(phone);
   const context=document.createElement('p');context.textContent='WhatsApp · Telegram · MAX';operator.append(context);
  }
 }
 document.addEventListener('dom-language-change',update);update();
})();
