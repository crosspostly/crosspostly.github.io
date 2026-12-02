'use strict';
(() => {
  const form = document.querySelector('#scope-plan');
  if (!form) return;
  const packages = {
    room: {label:'One representative room category', price:4000, scope:'One room in one setup, its bathroom, balcony and view where available.'},
    setups: {label:'One room in two bed setups', price:6000, scope:'One room plus changed views of a physically supported second setup; the same bathroom is not photographed twice.'},
    hotel: {label:'Hotel gallery', price:20000, scope:'Up to 3 representative room categories with bathrooms and agreed shared spaces; one visit, up to 8 shoot hours.'},
    large: {label:'Larger property gallery', price:35000, scope:'Up to 6 representative room categories with bathrooms and agreed amenities/grounds; up to two 8-hour shoot days.'}
  };
  const choice = form.querySelector('[name=scope]');
  const hotel = form.querySelector('[name=hotel]');
  const message = document.querySelector('#draft-message');
  const whatsapp = document.querySelector('#draft-whatsapp');
  const email = document.querySelector('#draft-email');
  function update() {
    const p = packages[choice.value];
    const name = hotel.value.trim().slice(0,150);
    // 2026-10-22: пустое поле не превращается в шаблонный текст в письме.
    // Раньше подставлялось '[hotel name or link]', и такая строка уходила к DOM
    // в готовом сообщении. Теперь строки Property просто нет — недостающую
    // идентификацию запрашиваем в ответе.
    const property = name ? 'Property: ' + name + '\n' : '';
    const text = 'Hello DOM, I would like to discuss hotel photography in Delhi.\n' + property + 'Selected scope: ' + p.label + '\nGuide fee: INR ' + p.price.toLocaleString('en-IN') + '\n' + p.scope + '\nPlease confirm access, available dates, total quote including any logistics/taxes, and the agreed shot list. I found you through the DOM Delhi page.';
    document.querySelector('#guide-fee').textContent = '₹' + p.price.toLocaleString('en-IN');
    document.querySelector('#scope-description').textContent = p.scope;
    message.value = text;
    whatsapp.href = 'https://wa.me/79773307720?text=' + encodeURIComponent(text);
    email.href = 'mailto:shekhovpavel@gmail.com?subject=' + encodeURIComponent('Delhi hotel photography · '+p.label) + '&body=' + encodeURIComponent(text);
  }
  form.addEventListener('input',event => { if(['scope','hotel'].includes(event.target.name)) update(); });
  form.addEventListener('change',event => { if(['scope','hotel'].includes(event.target.name)) update(); });
  form.addEventListener('submit',event => event.preventDefault());
  document.querySelectorAll('[data-package]').forEach(link => link.addEventListener('click',() => { choice.value=link.dataset.package; update(); }));
  update();
})();
