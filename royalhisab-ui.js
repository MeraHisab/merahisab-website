/* Shared release, donation and activation UI. No analytics, SDK, card collection or automatic submission. */
(()=>{'use strict';
if(window.__royalhisabUI)return;window.__royalhisabUI=true;
const config=window.RoyalHisabRelease||{};
const $=id=>document.getElementById(id);
const all=s=>Array.from(document.querySelectorAll(s));
const hi=()=>document.documentElement.dataset.language==='hi'||document.documentElement.lang.toLowerCase().startsWith('hi');
const tr=(en,h)=>hi()?h:en;
const txt=(e,t)=>{if(e&&e.textContent!==t)e.textContent=t;};
const expectedCodes=Object.freeze({attendance_year:'royalhisab-attendance-year',attendance_lifetime:'royalhisab-attendance-lifetime',travel_year:'royalhisab-tour-year',travel_lifetime:'royalhisab-tour-lifetime',wealth_year:'royalhisab-wealth-year',wealth_lifetime:'royalhisab-wealth-lifetime',all_year:'royalhisab-bundle-year',all_lifetime:'royalhisab-bundle-lifetime'});
const expectedPrices=Object.freeze({attendance_year:149,attendance_lifetime:499,travel_year:149,travel_lifetime:499,wealth_year:149,wealth_lifetime:499,all_year:349,all_lifetime:999});
function cashfreeCode(value){if(typeof value!=='string')return null;const m=/^https:\/\/payments\.cashfree\.com\/forms(?:\/([a-z0-9-]+)|\?code=([a-z0-9-]+))$/.exec(value);return m?(m[1]||m[2]):null;}
function getPlans(){return config.plans||{};}
// Public emergency switch: fetch a fresh same-origin state before EACH premium checkout.
// This is a UI safety gate, not server payment authorization. Direct Cashfree URLs must
// also be disabled by the merchant in an incident. Never send identifiers in this request.
async function checkoutOpen(){
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),5000);
 try{
   const response=await fetch('/royalhisab-payment-control.json?fresh='+Date.now(),{cache:'no-store',credentials:'omit',redirect:'error',signal:controller.signal,headers:{Accept:'application/json'}});
   if(!response.ok||response.status!==200||response.redirected||!/^application\/json(?:;|$)/i.test(response.headers.get('content-type')||''))return false;
   // Refuse responses that may be stale, even if the JSON claims checkout is open.
   const cache=(response.headers.get('cache-control')||'').split(',').map(v=>v.trim().toLowerCase());
   const edge=(response.headers.get('cf-cache-status')||'').trim().toUpperCase();
   const age=response.headers.get('age');
   if(!cache.includes('no-store')||(age!==null&&age.trim()!=='0')||(edge&&!['BYPASS','DYNAMIC','MISS'].includes(edge)))return false;
   const length=response.headers.get('content-length');if(length!==null&&(!/^\d+$/.test(length)||Number(length)>1024))return false;
   if(!response.body)return false;const reader=response.body.getReader();let size=0,parts=[];
   try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>1024)return false;parts.push(value);}}finally{reader.cancel().catch(()=>{});}
   const bytes=new Uint8Array(size);let offset=0;for(const part of parts){bytes.set(part,offset);offset+=part.byteLength;}
   const text=new TextDecoder('utf-8',{fatal:true}).decode(bytes);
   // Closed two-key JSON protocol: duplicates, escapes and unexpected keys fail closed.
   if(!/^[ \t\r\n]*\{[ \t\r\n]*(?:"schema"[ \t\r\n]*:[ \t\r\n]*1[ \t\r\n]*,[ \t\r\n]*"premiumCheckoutEnabled"[ \t\r\n]*:[ \t\r\n]*(?:true|false)|"premiumCheckoutEnabled"[ \t\r\n]*:[ \t\r\n]*(?:true|false)[ \t\r\n]*,[ \t\r\n]*"schema"[ \t\r\n]*:[ \t\r\n]*1)[ \t\r\n]*\}[ \t\r\n]*$/.test(text))return false;
   const state=JSON.parse(text);
   return !!state&&typeof state==='object'&&!Array.isArray(state)&&Object.keys(state).length===2&&Object.hasOwn(state,'schema')&&Object.hasOwn(state,'premiumCheckoutEnabled')&&state.schema===1&&state.premiumCheckoutEnabled===true;
 }catch{return false;}finally{clearTimeout(timer);}
}

function allowedPlan(p,key){return (config.releaseApproved===true||config.existingCustomerPaymentsApproved===true)&&config.premiumPaymentsApproved===true&&p&&Object.hasOwn(expectedCodes,key)&&p.checkoutVerified===true&&['owner_supplied_url','owner_confirmed_url'].includes(p.linkSource)&&p.priceINR===expectedPrices[key]&&p.term===(key.endsWith('_year')?'1 Year':'Lifetime')&&cashfreeCode(p.url)===expectedCodes[key]&&cashfreeCode(p.url)!=='merahisab-support'?p.url:null;}
function paymentStatus(p,key){if(allowedPlan(p,key))return tr('Eligible existing users only','केवल पात्र मौजूदा उपयोगकर्ता');if(['owner_supplied_url','owner_confirmed_url'].includes(p?.linkSource)&&cashfreeCode(p.url)===expectedCodes[key])return p.checkoutVerified===true?tr('Release approval pending','रिलीज़ अनुमति लंबित'):tr('Checkout verification pending','भुगतान लिंक का सत्यापन लंबित');if(p?.linkSource==='form_code_only')return tr('Form created; link confirmation pending','फॉर्म बना है; लिंक पुष्टि लंबित');return tr('Coming soon · payment unavailable','जल्द उपलब्ध · भुगतान बंद');}
function translate(){all('[data-rh-en][data-rh-hi]').forEach(e=>txt(e,hi()?e.dataset.rhHi:e.dataset.rhEn));all('[data-rh-language]').forEach(e=>{txt(e,hi()?'English':'हिन्दी');e.setAttribute('aria-label',hi()?'Switch to English':'हिन्दी में बदलें');});
 all('[data-rh-state]').forEach(e=>txt(e,tr('Check Google Play availability','Google Play पर उपलब्धता देखें')));
 all('[data-rh-plan]').forEach(e=>{const p=getPlans()[e.dataset.rhPlan];const url=allowedPlan(p,e.dataset.rhPlan);const status=e.querySelector('[data-rh-plan-status]');txt(status,paymentStatus(p,e.dataset.rhPlan));const price=e.querySelector('[data-rh-price]');const term=e.querySelector('[data-rh-term]');const button=e.querySelector('[data-rh-pay]');txt(price,p&&Number.isFinite(p.priceINR)&&p.priceINR>0?'₹'+new Intl.NumberFormat('en-IN',{maximumFractionDigits:2}).format(p.priceINR):tr('Price pending approval','शुल्क की स्वीकृति लंबित'));txt(term,p&&p.term?tr(p.term,p.termHi||p.term):tr('License term confirmed in quote','लाइसेंस अवधि कोटेशन में तय होगी'));if(button){button.disabled=!url;txt(button,url?tr('Pay Now','अभी भुगतान करें'):tr('Payment unavailable','भुगतान उपलब्ध नहीं'));}});
 all('[data-rh-ticker-toggle]').forEach(e=>{const paused=e.closest('.rh-global')?.dataset.paused==='true';txt(e,paused?tr('Resume','चलाएँ'):tr('Pause','रोकें'));e.setAttribute('aria-pressed',String(paused));});
}
function setTextStatus(e,en,h){txt(e,tr(en,h));}
async function copyText(value){if(navigator.clipboard&&window.isSecureContext){try{await navigator.clipboard.writeText(value);return true;}catch{}}return false;}
function init(){
 const quick=$('rhQuickLinks');
 const fullLanguage=!!document.querySelector('script[src*="/upgrade.js"]');
 if(quick&&!fullLanguage&&!quick.querySelector('[data-rh-language]')){
   try{const saved=localStorage.getItem('merahisab-language')||localStorage.getItem('rh-public-language');if(['en','hi'].includes(saved)){document.documentElement.lang=saved==='hi'?'hi-IN':'en-IN';document.documentElement.dataset.language=saved;}}catch{}
   const b=document.createElement('button');b.type='button';b.className='rh-button rh-secondary rh-compact-language';b.dataset.rhLanguage='';b.setAttribute('aria-label','Switch English / हिन्दी');quick.append(b);
   b.addEventListener('click',()=>{const next=hi()?'en':'hi';document.documentElement.lang=next==='hi'?'hi-IN':'en-IN';document.documentElement.dataset.language=next;try{localStorage.setItem('merahisab-language',next);localStorage.setItem('rh-public-language',next);}catch{}translate();});
 }


 all('[data-rh-ticker-toggle]').forEach(e=>e.addEventListener('click',()=>{const wrap=e.closest('.rh-global');wrap.dataset.paused=String(wrap.dataset.paused!=='true');translate();}));
 all('.rh-menu-toggle').forEach(b=>b.addEventListener('click',()=>{const n=$(b.getAttribute('aria-controls'));if(!n)return;const open=n.classList.toggle('rh-open');b.setAttribute('aria-expanded',String(open));}));
 let checkoutPending=false;
 all('[data-rh-pay]').forEach(e=>e.addEventListener('click',async()=>{
   if(checkoutPending)return;
   const key=e.closest('[data-rh-plan]')?.dataset.rhPlan;const plan=getPlans()[key];const u=allowedPlan(plan,key);if(!u)return;
   if(navigator.onLine===false){window.alert(tr('Connect to the internet to use Cashfree.','Cashfree उपयोग के लिए इंटरनेट से जुड़ें।'));return;}
   if(config.releaseApproved!==true&&!window.confirm(tr('I already have a compatible RoyalHisab app and official support has confirmed my eligibility, plan, refund terms and activation delivery. Continue to Cashfree?','मेरे पास संगत RoyalHisab ऐप पहले से है और आधिकारिक सहायता ने पात्रता, प्लान, रिफंड शर्तें और एक्टिवेशन की पुष्टि की है। Cashfree पर जाएँ?')))return;
   checkoutPending=true;e.disabled=true;
   try{
     if(!await checkoutOpen()||allowedPlan(getPlans()[key],key)!==u){window.alert(tr('Premium checkout is temporarily unavailable. No payment was made.','प्रीमियम भुगतान अस्थायी रूप से बंद है। कोई भुगतान नहीं हुआ।'));return;}
     // Same-tab navigation avoids asynchronous popup blocking. No referrer.
     const link=document.createElement('a');link.href=u;link.rel='noreferrer noopener';link.referrerPolicy='no-referrer';link.target='_self';link.click();
   }finally{checkoutPending=false;translate();}
 }));
 const form=$('rhActivationForm');if(form){
 const draft=$('rhDraft'),send=$('rhSendDraft'),copy=$('rhCopyDraft'),status=$('rhFormStatus'),req=$('rhDeviceRequest'),uid=$('rhRequestUserId'),planSelect=$('rhPlan');let prepared='';
 const validReq=/^RHREQ2\|royalhisab\.app\|([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\|[0-9a-f]{64}$/;
 const matchRequest=()=>validReq.exec(req.value.trim());
 const invalidate=()=>{const m=matchRequest();uid.value=m?m[1]:'';prepared='';draft.value='';send.disabled=true;copy.disabled=true;txt(status,'');};
 form.addEventListener('input',invalidate);form.addEventListener('change',invalidate);
 // A back-forward cached document must not redisplay a prior user's draft.
 const clearActivation=()=>{form.reset();req.value='';uid.value='';draft.value='';invalidate();};
 window.addEventListener('pagehide',clearActivation);
 window.addEventListener('pageshow',e=>{if(e.persisted)clearActivation();});
 const selected=new URLSearchParams(location.search).get('plan');if(selected&&Object.hasOwn(getPlans(),selected))planSelect.value=selected;
 $('rhPrepare').disabled=false;
 form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const fd=new FormData(form),key=String(fd.get('plan')||''),p=Object.hasOwn(getPlans(),key)?getPlans()[key]:null,m=matchRequest();if(!p||!m||uid.value!==m[1]){setTextStatus(status,'Select a plan and paste the complete production RHREQ2 Device Request Code.','प्लान चुनें और पूरा production RHREQ2 Device Request Code पेस्ट करें।');return;}
 const val=k=>String(fd.get(k)||'').trim().replace(/[\r\n\u0000-\u001f]/g,' ').slice(0,180);prepared=['RoyalHisab Premium Activation Request','App version: '+val('version'),'User ID: '+m[1],'Device Request Code: '+req.value.trim(),'Name: '+val('name'),'Reply email: '+val('email'),'Plan: '+p.name,'Validity: '+p.term,'Price quoted on website: INR '+p.priceINR,'Request type: '+val('requestType'),'Existing payment reference: '+val('reference'),'Please confirm eligibility, existing entitlements, payment and terms before issuing a license.'].join('\n');draft.value=prepared;send.disabled=false;copy.disabled=false;setTextStatus(status,'Draft ready. Nothing has been sent. Review it and open your email app.','ड्राफ्ट तैयार है। कुछ भेजा नहीं गया। समीक्षा करके ईमेल ऐप खोलें।');});
 copy.addEventListener('click',async()=>{if(!prepared)return;const ok=await copyText(prepared);if(!ok){draft.focus();draft.select();}setTextStatus(status,ok?'Draft copied.':'Select and copy the draft manually.',ok?'ड्राफ्ट कॉपी हुआ।':'ड्राफ्ट चुनकर स्वयं कॉपी करें।');});
 send.addEventListener('click',()=>{if(!prepared)return;const email=String(config.supportEmail||'');if(!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)){setTextStatus(status,'Support email not configured.','सहायता ईमेल कॉन्फ़िगर नहीं है।');return;}location.href='mailto:'+email+'?subject='+encodeURIComponent('RoyalHisab Premium Activation Request')+'&body='+encodeURIComponent(prepared);setTextStatus(status,'Your email app may open. Send the draft yourself; website has not submitted it.','ईमेल ऐप खुल सकता है। ड्राफ्ट स्वयं भेजें; वेबसाइट ने अनुरोध नहीं भेजा है।');});
 }

 translate();
}
window.addEventListener('merahisab:languagechange',translate);window.addEventListener('merahisab:languageready',translate);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
