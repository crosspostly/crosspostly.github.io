'use strict';
(() => {
 const form=document.querySelector('#scope-plan');if(!form)return;
 const message=document.querySelector('#draft-message'),wa=document.querySelector('#draft-whatsapp'),email=document.querySelector('#draft-email');
 const contact=form.querySelector('[name=contact]'),consent=form.querySelector('[name=scopeConsent]'),status=document.querySelector('#scope-status');
 let busy=false,lastKey='',requestId='';
 const thai=()=>document.documentElement.lang==='th';
 function links(){
  let text=message.value.trim();const value=contact.value.trim();
  if(form.dataset.scopeEstimate)text+='\n\n'+form.dataset.scopeEstimate;
  if(value)text+='\n\n'+(thai()?'ข้อมูลติดต่อ: ':'Reply contact: ')+value;
  wa.href='https://wa.me/79773307720?text='+encodeURIComponent(text);
  email.href='mailto:shekhovpavel@gmail.com?subject='+encodeURIComponent('DOM · hotel photography')+'&body='+encodeURIComponent(text);
  return text;
 }
 form.addEventListener('input',links);form.addEventListener('change',links);
 message.addEventListener('input',links);document.addEventListener('dom-language-change',links);
 [wa,email].forEach(button=>button.addEventListener('click',async event=>{
  const text=links();
  message.setCustomValidity(text.length>3000?(thai()?'กรุณาย่อข้อความ':'Please shorten your message so the estimate and contact fit in the enquiry.'):'');
  contact.setCustomValidity('');
  if(!(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.value.trim())||/^\+[1-9][\d ().-]{7,24}$/.test(contact.value.trim())||/^@[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(contact.value.trim())))contact.setCustomValidity(thai()?'กรอกอีเมล หมายเลขโทรศัพท์พร้อมรหัสประเทศ หรือชื่อ Telegram':'Enter an email, phone with country code or Telegram username.');
  if(!form.reportValidity()){event.preventDefault();return;}
  if(busy){event.preventDefault();return;}
  busy=true;status.textContent=thai()?'กำลังบันทึกคำขอ…':'Saving your enquiry…';
  const payload={channel:button===wa?'whatsapp':'email',market:location.pathname.startsWith('/thailand')?'thailand':'india',hotel:form.querySelector('[name=hotel]').value.trim(),contact:contact.value.trim(),scope:form.querySelector('[name=scope]').value,message:text,consent:consent.checked};
  const key=JSON.stringify(payload);if(key!==lastKey){requestId=crypto.randomUUID();lastKey=key;}
  try{
   const response=await fetch('/api/scope-enquiry',{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,body:JSON.stringify({...payload,requestId})});
   const result=await response.json();if(!response.ok||result.ok!==true||result.saved!==true)throw Error();
   status.textContent=thai()?'บันทึกคำขอแล้ว โปรดส่งข้อความในแอปด้วย':'Your enquiry is saved. Please also send your message in the app.';
  }catch{status.textContent=thai()?'ยังยืนยันการบันทึกไม่ได้ โปรดส่งข้อความในแอป หรือลองอีกครั้ง':'Saving could not be confirmed. Please send your message in the app, or click again to retry.';}
  finally{busy=false;}
 }));
 links();
})();
