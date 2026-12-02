'use strict';
(() => {
 function estimate({rooms,setups,shared},pricing){
  if(!Number.isInteger(rooms)||rooms<1||rooms>50||!Number.isInteger(setups)||setups<0||setups>rooms||!Number.isFinite(pricing?.thbPerRub)||pricing.thbPerRub<=0)throw new RangeError('Invalid estimate inputs');
  if(rooms>6)return {amount:null,referenceRub:null,kind:'custom',custom:true};
  const rate=pricing.baseRub,kind=shared?(rooms<=3?'hotel':'large'):'rooms';
  const rub=shared?rate[kind]:rooms*rate.room+setups*rate.setup;
  return {amount:Math.round(rub*pricing.thbPerRub/100)*100,referenceRub:rub,kind,custom:shared&&setups>0};
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={estimate};return;}
 const root=document.querySelector('#thailand-calculator'),plan=document.querySelector('#scope-plan');if(!root||!plan)return;
 const texts={
  en:{title:'Plan your Thailand shoot',intro:'Choose representative room categories and shared spaces. Get a preliminary budget in Thai baht.',rooms:'Room categories / different layouts',roomHint:'One representative room per category or distinct layout, rather than every room in the hotel.',setups:'Rooms with a second bed setup',setupHint:'The same beds in two physically supported arrangements. Your team prepares both.',shared:'Include shared spaces and grounds',sharedHint:'For example: reception, breakfast area, pool or garden. We agree the spaces and access before the shoot.',budget:'Preliminary photography budget',roomsKind:'Room photography',hotelKind:'Hotel gallery · up to 3 categories',largeKind:'Larger gallery · up to 6 categories',customKind:'Individual shoot plan',custom:'Base package shown. Second bed setups and additional coverage are quoted separately.',quote:'We will prepare an individual quote for this scope.',terms:'We agree the shot list, travel, accommodation and any applicable taxes before the shoot.',rate:'Indicative THB conversion dated 23 October 2026. Final price agreed before booking.',invalid:'Enter whole numbers: 1–50 room categories, and no more second setups than rooms.',cta:'Include this estimate in my enquiry',selected:'Included in your enquiry',heading:'Photography estimate — Thailand',yes:'Yes',no:'No',failure:'Budget guide is unavailable. Please use the enquiry form below.',tooLong:'Please shorten your message so the estimate and contact fit in the enquiry.'},
  th:{title:'วางแผนถ่ายภาพโรงแรมในประเทศไทย',intro:'เลือกประเภทห้องตัวอย่างและพื้นที่ส่วนกลาง เพื่อดูงบประมาณเบื้องต้นเป็นเงินบาท',rooms:'จำนวนประเภทห้อง / รูปแบบห้องที่แตกต่างกัน',roomHint:'ถ่ายห้องตัวอย่างหนึ่งห้องต่อประเภทหรือรูปแบบที่แตกต่าง ไม่ใช่ทุกห้องในโรงแรม',setups:'จำนวนห้องที่ต้องถ่ายเตียงรูปแบบที่สอง',setupHint:'เตียงชุดเดิมจัดได้สองรูปแบบจริง โดยทีมโรงแรมเตรียมทั้งสองรูปแบบ',shared:'รวมพื้นที่ส่วนกลางและบริเวณโรงแรม',sharedHint:'เช่น แผนกต้อนรับ พื้นที่อาหารเช้า สระว่ายน้ำ หรือสวน โดยตกลงพื้นที่และการเข้าถ่ายล่วงหน้า',budget:'งบประมาณถ่ายภาพเบื้องต้น',roomsKind:'ถ่ายภาพห้องพัก',hotelKind:'ชุดภาพโรงแรม · ไม่เกิน 3 ประเภทห้อง',largeKind:'ชุดภาพขนาดใหญ่ · ไม่เกิน 6 ประเภทห้อง',customKind:'แผนถ่ายภาพเฉพาะโครงการ',custom:'แสดงราคาพื้นฐาน การจัดเตียงรูปแบบที่สองและขอบเขตเพิ่มเติมจะเสนอราคาแยกต่างหาก',quote:'เราจะเสนอราคาเฉพาะสำหรับขอบเขตนี้',terms:'ตกลงรายการภาพ ค่าเดินทาง ที่พัก และภาษีที่เกี่ยวข้องก่อนวันถ่ายภาพ',rate:'ประมาณการแปลงเป็นเงินบาท ณ วันที่ 23 ตุลาคม 2026 ราคาสุดท้ายต้องตกลงก่อนจอง',invalid:'กรอกจำนวนเต็ม 1–50 ประเภทห้อง และจำนวนรูปแบบเตียงที่สองต้องไม่เกินจำนวนห้อง',cta:'เพิ่มประมาณการนี้ในคำขอ',selected:'รายละเอียดที่จะรวมในคำขอ',heading:'ประมาณการถ่ายภาพ — ประเทศไทย',yes:'รวม',no:'ไม่รวม',failure:'ไม่สามารถแสดงงบประมาณได้ โปรดใช้แบบฟอร์มด้านล่าง',tooLong:'กรุณาย่อข้อความเพื่อให้รวมประมาณการและข้อมูลติดต่อได้'}
 };
 async function init(){
  const response=await fetch('/assets/thailand-pricing.json');if(!response.ok)throw Error();const pricing=await response.json();
  root.innerHTML='<div class="shoot-heading"><h2 data-th-copy="title"></h2><p data-th-copy="intro"></p></div><form id="thailand-estimate-form" class="shoot-layout"><div class="shoot-inputs"><label for="thai-rooms" data-th-copy="rooms"></label><input id="thai-rooms" type="number" min="1" max="50" step="1" value="3" inputmode="numeric" aria-describedby="thai-room-hint"><p class="shoot-hint" id="thai-room-hint" data-th-copy="roomHint"></p><label for="thai-setups" data-th-copy="setups"></label><input id="thai-setups" type="number" min="0" max="3" step="1" value="0" inputmode="numeric" aria-describedby="thai-setup-hint"><p class="shoot-hint" id="thai-setup-hint" data-th-copy="setupHint"></p><label class="shoot-check"><input id="thai-shared" type="checkbox" checked><span data-th-copy="shared"></span></label><p class="shoot-hint" data-th-copy="sharedHint"></p></div><div class="shoot-result"><p class="shoot-budget-label" data-th-copy="budget"></p><div aria-live="polite" aria-atomic="true"><p id="thai-kind"></p><p id="shoot-amount"></p><p id="thai-custom"></p><p id="thai-error" role="status"></p></div><p class="shoot-hint" data-th-copy="terms"></p><p class="shoot-hint" data-th-copy="rate"></p><button type="submit" class="button" data-th-copy="cta"></button></div></form>';
  const byId=id=>document.getElementById(id),form=byId('thailand-estimate-form'),rooms=byId('thai-rooms'),setups=byId('thai-setups'),shared=byId('thai-shared'),choice=plan.querySelector('[name=scope]');
  const selection=document.createElement('aside');selection.className='shoot-selection';selection.hidden=true;selection.dataset.noTranslate='';plan.prepend(selection);
  let copy,language,result,selected=null;
  const values=()=>({rooms:Number(rooms.value),setups:Number(setups.value),shared:shared.checked});
  const money=amount=>new Intl.NumberFormat(language,{style:'currency',currency:'THB',maximumFractionDigits:0}).format(amount);
  function summary(v,r){return copy.heading+'\n'+copy.rooms+': '+v.rooms+'\n'+copy.setups+': '+v.setups+'\n'+copy.shared+': '+(v.shared?copy.yes:copy.no)+'\n'+copy.budget+': '+(r.amount===null?copy.quote:money(r.amount))+(r.custom&&r.amount!==null?'\n'+copy.custom:'')+'\n'+copy.terms+'\n'+copy.rate;}
  function refreshSelection(){
   if(!selected)return;
   const draft=byId('draft-message'),description=byId('scope-description'),oldDescription=description.textContent;
   const scopeLine=copy.rooms+': '+selected.values.rooms+' · '+copy.shared+': '+(selected.values.shared?copy.yes:copy.no);
   const scopeLabel=window.DOMI18N?.t('Selected scope:')||'Selected scope:';
   draft.value=draft.value.split('\n').map(line=>line.startsWith(scopeLabel)?scopeLabel+' '+copy[selected.result.kind+'Kind']:line===oldDescription?scopeLine:line).join('\n');
   description.textContent=scopeLine;
   const text=summary(selected.values,selected.result);plan.dataset.scopeEstimate=text;
   selection.replaceChildren();const label=document.createElement('strong');label.textContent=copy.selected;const detail=document.createElement('p');detail.textContent=text;selection.append(label,detail);selection.hidden=false;
   byId('guide-fee').textContent=selected.result.amount===null?copy.quote:money(selected.result.amount);
   byId('draft-message').dispatchEvent(new Event('input',{bubbles:true}));
  }
  function render(){
   setups.max=String(Math.max(0,Number(rooms.value)||0));
   try{result=estimate(values(),pricing);if(rooms.value===''||setups.value==='')result=null;}catch{result=null;}
   form.querySelector('button').disabled=!result;
   byId('thai-error').textContent=result?'':copy.invalid;
   byId('thai-kind').textContent=result?copy[result.kind+'Kind']:'';
   byId('shoot-amount').textContent=result&&result.amount!==null?money(result.amount):'';
   byId('thai-custom').textContent=!result?'':result.amount===null?copy.quote:result.custom?copy.custom:'';
  }
  function translate(){language=window.DOMI18N?.language||document.documentElement.lang||'en';copy=texts[language]||texts.en;root.querySelectorAll('[data-th-copy]').forEach(e=>e.textContent=copy[e.dataset.thCopy]);render();refreshSelection();}
  form.addEventListener('input',render);form.addEventListener('change',render);
  form.addEventListener('submit',event=>{
   event.preventDefault();render();if(!result)return;
   const v=values();choice.value=v.shared?(v.rooms<=3?'hotel':'large'):(v.rooms===1&&v.setups===1?'setups':v.rooms===1?'room':'hotel');
   choice.dispatchEvent(new Event('change',{bubbles:true}));selected={values:v,result};refreshSelection();
   location.hash='plan';byId('scope-contact').focus({preventScroll:true});selection.scrollIntoView({block:'center'});
  });
  for(const event of ['input','change'])plan.addEventListener(event,e=>{
   if(e.target===choice){selected=null;delete plan.dataset.scopeEstimate;selection.hidden=true;byId('draft-message').dispatchEvent(new Event('input',{bubbles:true}));}
   else if(e.target.name==='hotel')refreshSelection();
  });
  document.querySelectorAll('[data-package]').forEach(link=>link.addEventListener('click',()=>{selected=null;delete plan.dataset.scopeEstimate;selection.hidden=true;byId('draft-message').dispatchEvent(new Event('input',{bubbles:true}));}));
  document.addEventListener('dom-language-change',translate);translate();
 }
 init().catch(()=>{root.textContent=(texts[document.documentElement.lang]||texts.en).failure;});
})();
