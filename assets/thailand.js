'use strict';
(() => {
  const form = document.querySelector('#scope-plan');
  if (!form) return;
  const packages = {
    room: {label:'One representative room category', scope:'One room in one setup, its bathroom, balcony and view where available.'},
    setups: {label:'One room in two bed setups', scope:'One room plus changed views of a physically supported second setup; the same bathroom is not photographed twice.'},
    hotel: {label:'Hotel gallery', scope:'Agreed representative room categories with bathrooms and named shared spaces; visit length agreed around access and scope.'},
    large: {label:'Larger property gallery', scope:'Representative room categories, bathrooms and agreed amenities/grounds; shoot days planned around the agreed coverage.'}
  };
  const choice = form.querySelector('[name=scope]');
  const hotel = form.querySelector('[name=hotel]');
  const message = document.querySelector('#draft-message');
  const whatsapp = document.querySelector('#draft-whatsapp');
  const email = document.querySelector('#draft-email');
  const t = text => window.DOMI18N?.t(text) || text;
  document.addEventListener('dom-language-change', update);
  function update() {
    const p = packages[choice.value];
    const name = hotel.value.trim().slice(0,150) || t('[hotel name or link]');
    const text = t('Hello DOM, I would like to discuss hotel photography in Bangkok, Thailand.') + '\n' + t('Property:') + ' ' + name + '\n' + t('Selected scope:') + ' ' + t(p.label) + '\n' + t('Quote: to be agreed after reviewing the property and scope.') + '\n' + t(p.scope) + '\n' + t('Please confirm access, available dates, total quote including any logistics/taxes, and the agreed shot list. I found you through the DOM Thailand page.');
    document.querySelector('#guide-fee').textContent = t('Quote by scope');
    document.querySelector('#scope-description').textContent = t(p.scope);
    message.value = text;
    whatsapp.href = 'https://wa.me/79773307720?text=' + encodeURIComponent(text);
    email.href = 'mailto:shekhovpavel@gmail.com?subject=' + encodeURIComponent(t('Thailand hotel photography')+' · '+t(p.label)) + '&body=' + encodeURIComponent(text);
  }
  form.addEventListener('input',event => { if(['scope','hotel'].includes(event.target.name)) update(); });
  form.addEventListener('change',event => { if(['scope','hotel'].includes(event.target.name)) update(); });
  form.addEventListener('submit',event => event.preventDefault());
  document.querySelectorAll('[data-package]').forEach(link => link.addEventListener('click',() => { choice.value=link.dataset.package; update(); }));
  update();
})();
