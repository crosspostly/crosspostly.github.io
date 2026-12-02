"use strict";
(() => {
  const node = typeof module !== 'undefined' && module.exports;
  const defaults = node ? require('./shoot-pricing.json').markets : null;
  function estimate({market,rooms,setups,shared}, markets=defaults) {
    if (!Number.isInteger(rooms) || rooms<1 || rooms>50 || !Number.isInteger(setups) || setups<0 || setups>rooms) throw new RangeError('Invalid shoot quantities');
    const rate=markets?.[market];
    if (!rate || rooms>6) return {amount:null,currency:rate?.currency||null,kind:'custom',custom:true};
    const round=value=>rate.roundTo?Math.round(value/rate.roundTo)*rate.roundTo:value;
    if (!shared) return {amount:round(rooms*rate.room+setups*rate.setup),currency:rate.currency,kind:'rooms',custom:false};
    return {amount:round(rooms<=3?rate.hotel:rate.large),currency:rate.currency,kind:rooms<=3?'hotel':'large',custom:setups>0};
  }
  if (node) { module.exports={estimate}; return; }
  const root=document.getElementById('shoot-calculator');
  if (!root) return;
  async function init() {
    const response=await fetch('/assets/shoot-pricing.json?v=markets-20261025');
    if (!response.ok) throw Error('Price guide unavailable');
    const data=await response.json();
    root.innerHTML=`<div class="container"><div class="shoot-heading"><h2 data-copy="title"></h2><p data-copy="intro"></p></div>
      <form id="shoot-estimate-form" class="shoot-layout"><div class="shoot-inputs">
        <label for="shoot-market" data-copy="market"></label><select id="shoot-market"><option value="in" data-copy="in"></option><option value="ru" data-copy="ru"></option><option value="th" data-copy="th"></option><option value="vn" data-copy="vn"></option><option value="my" data-copy="my"></option><option value="other" data-copy="other"></option></select>
        <label for="shoot-rooms" data-copy="rooms"></label><input id="shoot-rooms" type="number" min="1" max="50" step="1" value="3" inputmode="numeric" aria-describedby="shoot-room-hint"><p class="shoot-hint" id="shoot-room-hint" data-copy="roomHint"></p>
        <label for="shoot-setups" data-copy="setups"></label><input id="shoot-setups" type="number" min="0" max="3" step="1" value="0" inputmode="numeric" aria-describedby="shoot-setup-hint"><p class="shoot-hint" id="shoot-setup-hint" data-copy="setupHint"></p>
        <label class="shoot-check"><input id="shoot-shared" type="checkbox" checked aria-describedby="shoot-shared-hint"><span data-copy="shared"></span></label><p class="shoot-hint" id="shoot-shared-hint" data-copy="sharedHint"></p>
      </div><div class="shoot-result"><p class="shoot-budget-label" data-copy="budget"></p><div aria-live="polite" aria-atomic="true"><p id="shoot-kind"></p><p id="shoot-amount"></p><p id="shoot-custom"></p><p id="shoot-error" role="status"></p></div>
        <p class="shoot-hint" data-copy="terms"></p><p class="shoot-hint" id="shoot-conversion"></p><button type="submit" class="button button-primary" data-copy="cta"></button>
        <div class="shoot-downloads"><a id="shoot-pdf" download data-copy="download"></a><a id="shoot-english" download data-copy="english"></a></div>
      </div></form></div>`;
    const field=id=>document.getElementById('shoot-'+id);
    const form=field('estimate-form'), market=field('market'), rooms=field('rooms'), setups=field('setups');
    let explicitMarket=false,copy,language,result,autoCountry=null;
    const country=document.getElementById('lead-country');
    country.addEventListener('input',()=>{autoCountry=null;});
    const selection=document.createElement('aside');
    selection.className='shoot-selection';selection.hidden=true;selection.dataset.noTranslate='';
    document.getElementById('lead-form')?.prepend(selection);
    const values=()=>({market:market.value,rooms:Number(rooms.value),setups:Number(setups.value),shared:field('shared').checked});
    const money=()=>new Intl.NumberFormat(language,{style:'currency',currency:result.currency,maximumFractionDigits:0}).format(result.amount);
    function update() {
      setups.max=String(Math.max(0,Number(rooms.value)||0));
      try { result=estimate(values(),data.markets); }
      catch { result=null; }
      const valid=!!result && rooms.value!=='' && setups.value!=='';
      form.querySelector('button').disabled=!valid;
      field('error').textContent=valid?'':copy.invalid;
      field('kind').textContent=valid?copy[result.kind+'Kind']:'';
      field('amount').textContent=valid&&result.amount!==null?money():'';
      field('custom').textContent=!valid?'':result.amount===null?copy.quote:result.custom?copy.custom:'';
      field('conversion').textContent=data.markets[market.value]?.roundTo?copy.conversion:'';
      field('pdf').hidden=!['in','ru'].includes(market.value);
      field('english').hidden=market.value!=='in';
      field('pdf').href=market.value==='ru'?'assets/downloads/DOM-rates-ru.pdf':`assets/downloads/DOM-rates-india-${['en','hi','bn','mr','ta'].includes(language)?language:'en'}.pdf`;
      field('pdf').textContent=market.value==='ru'?copy.ruPdf:copy.download;
      field('english').href='assets/downloads/DOM-rates-india-en-detailed.pdf';
    }
    function translate() {
      language=window.DOMI18N?.language||document.documentElement.lang||'en';
      copy=data.locales[language]||data.locales.en;
      root.setAttribute('aria-label',copy.title);
      if (!explicitMarket) market.value=language==='ru'?'ru':language==='th'?'th':'in';
      root.querySelectorAll('[data-copy]').forEach(el=>el.textContent=copy[el.dataset.copy]);
      update();
    }
    market.addEventListener('change',()=>{explicitMarket=true;update();});
    form.addEventListener('input',update);
    document.addEventListener('dom-language-change',translate);
    form.addEventListener('submit',event=>{
      event.preventDefault();update();if(!result||form.querySelector('button').disabled)return;
      const v=values(), message=document.getElementById('lead-message');
      const summary=`${copy.market}: ${copy[v.market]}\n${copy.rooms}: ${v.rooms}\n${copy.setups}: ${v.setups}\n${copy.shared}: ${v.shared?'✓':'—'}\n${copy.budget}: ${result.amount===null?copy.quote:money()}${result.custom&&result.amount!==null?' · '+copy.custom:''}\n${copy.terms}`;
      const notes=message.value.replace(/\[DOM estimate\][\s\S]*?\[\/DOM estimate\]\s*/g,'');
      const combined=`[DOM estimate]\n${summary}\n[/DOM estimate]\n${notes}`;
      if(combined.length>2500) {field('error').textContent=copy.notesLong;field('error').scrollIntoView({block:'center'});return;}
      message.value=combined;message.setCustomValidity('');
      document.getElementById('lead-package').value=v.shared?(v.rooms<=3?'Property gallery':'On-property project'):(v.rooms===1?'Room category':'Custom');
      selection.replaceChildren();
      const title=document.createElement('strong');title.textContent=copy.selected;
      const text=document.createElement('p');text.textContent=summary;
      const hint=document.createElement('p');hint.textContent=copy.edit;
      selection.append(title,text,hint);selection.hidden=false;
      if(!country.value||country.value===autoCountry) {
        autoCountry=({ru:'Russia',in:'India',th:'Thailand',vn:'Vietnam',my:'Malaysia'})[v.market]||'';
        country.value=autoCountry;
      }
      const receipt=document.getElementById('enquiry-receipt');
      if(receipt&&!receipt.hidden) {document.getElementById('enquiry-details').open=true;message.focus();message.scrollIntoView({block:'center'});}
      else {location.hash='sample';document.getElementById('lead-contact').focus({preventScroll:true});selection.scrollIntoView({block:'center'});}
    });
    translate();root.hidden=false;
  }
  init().catch(()=>{root.hidden=true;});
})();
