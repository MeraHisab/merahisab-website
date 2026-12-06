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
function approvedApk(){if(config.releaseApproved!==true||!config.apkUrl)return null;try{const u=new URL(config.apkUrl,location.origin);return u.origin===location.origin&&u.protocol===location.protocol&&u.pathname.endsWith('.apk')&&!u.search&&!u.hash?u.href:null;}catch{return null;}}
function getPlans(){return config.plans||{};}
function allowedPlan(p,key){return config.releaseApproved===true&&config.premiumPaymentsApproved===true&&p&&Object.hasOwn(expectedCodes,key)&&p.checkoutVerified===true&&p.linkSource==='owner_supplied_url'&&p.priceINR===expectedPrices[key]&&p.term===(key.endsWith('_year')?'1 Year':'Lifetime')&&cashfreeCode(p.url)===expectedCodes[key]&&cashfreeCode(p.url)!=='merahisab-support'?p.url:null;}
function paymentStatus(p,key){if(allowedPlan(p,key))return tr('Verified checkout available','सत्यापित भुगतान उपलब्ध');if(p?.linkSource==='owner_supplied_url'&&cashfreeCode(p.url)===expectedCodes[key])return p.checkoutVerified===true?tr('Release approval pending','रिलीज़ अनुमति लंबित'):tr('Checkout verification pending','भुगतान लिंक का सत्यापन लंबित');if(p?.linkSource==='form_code_only')return tr('Form created; link confirmation pending','फॉर्म बना है; लिंक पुष्टि लंबित');return tr('Coming soon · payment unavailable','जल्द उपलब्ध · भुगतान बंद');}
function translate(){all('[data-rh-en][data-rh-hi]').forEach(e=>txt(e,hi()?e.dataset.rhHi:e.dataset.rhEn));
 const a=approvedApk();all('[data-rh-state]').forEach(e=>txt(e,a?tr('Official release available','आधिकारिक रिलीज़ उपलब्ध'):tr('Final build tested · public approval pending','अंतिम बिल्ड परीक्षण पूर्ण · सार्वजनिक अनुमति लंबित')));
 all('[data-rh-download]').forEach(e=>{e.disabled=!a;txt(e,a?tr('Download APK','APK डाउनलोड करें'):tr('Download pending approval','डाउनलोड की अनुमति लंबित'));});
 all('[data-rh-plan]').forEach(e=>{const p=getPlans()[e.dataset.rhPlan];const url=allowedPlan(p,e.dataset.rhPlan);const status=e.querySelector('[data-rh-plan-status]');txt(status,paymentStatus(p,e.dataset.rhPlan));const price=e.querySelector('[data-rh-price]');const term=e.querySelector('[data-rh-term]');const button=e.querySelector('[data-rh-pay]');txt(price,p&&Number.isFinite(p.priceINR)&&p.priceINR>0?'₹'+new Intl.NumberFormat('en-IN',{maximumFractionDigits:2}).format(p.priceINR):tr('Price pending approval','शुल्क की स्वीकृति लंबित'));txt(term,p&&p.term?tr(p.term,p.termHi||p.term):tr('License term confirmed in quote','लाइसेंस अवधि कोटेशन में तय होगी'));if(button){button.disabled=!url;txt(button,url?tr('Pay securely','सुरक्षित भुगतान'):tr('Payment unavailable','भुगतान उपलब्ध नहीं'));}});
 all('[data-rh-ticker-toggle]').forEach(e=>{const paused=e.closest('.rh-global')?.dataset.paused==='true';txt(e,paused?tr('Resume','चलाएँ'):tr('Pause','रोकें'));e.setAttribute('aria-pressed',String(paused));});
}
function setTextStatus(e,en,h){txt(e,tr(en,h));}
async function copyText(value){if(navigator.clipboard&&window.isSecureContext){try{await navigator.clipboard.writeText(value);return true;}catch{}}return false;}
function init(){
 const quick=$('rhQuickLinks');if(quick&&!quick.querySelector('[data-rh-language]')){const b=document.createElement('button');b.type='button';b.className='rh-button rh-secondary';b.dataset.rhLanguage='';b.textContent='हिंदी / English';quick.append(b);b.addEventListener('click',()=>{const next=hi()?'en':'hi';if(window.MeraHisabLanguage&&typeof window.MeraHisabLanguage.setLanguage==='function'){window.MeraHisabLanguage.setLanguage(next);}else{document.documentElement.lang=next==='hi'?'hi-IN':'en-IN';document.documentElement.dataset.language=next;try{localStorage.setItem('rh-public-language',next);}catch{}translate();}});try{const saved=localStorage.getItem('rh-public-language');if(!window.MeraHisabLanguage&&['en','hi'].includes(saved)){document.documentElement.lang=saved==='hi'?'hi-IN':'en-IN';document.documentElement.dataset.language=saved;}}catch{}}

 all('[data-rh-ticker-toggle]').forEach(e=>e.addEventListener('click',()=>{const wrap=e.closest('.rh-global');wrap.dataset.paused=String(wrap.dataset.paused!=='true');translate();}));
 all('.rh-menu-toggle').forEach(b=>b.addEventListener('click',()=>{const n=$(b.getAttribute('aria-controls'));if(!n)return;const open=n.classList.toggle('rh-open');b.setAttribute('aria-expanded',String(open));}));
 all('[data-rh-download]').forEach(e=>e.addEventListener('click',()=>{const u=approvedApk();if(u)location.assign(u);}));
 all('[data-rh-pay]').forEach(e=>e.addEventListener('click',()=>{const key=e.closest('[data-rh-plan]')?.dataset.rhPlan;const plan=getPlans()[key];const u=allowedPlan(plan,key);if(u){const win=window.open(u,'_blank','noopener,noreferrer');if(win)win.opener=null;}}));
 const copy=$('rhCopyHash');if(copy)copy.addEventListener('click',async()=>{const ok=await copyText(config.sha256||'');setTextStatus($('rhVerifyResult'),ok?'Checksum copied.':'Select and copy the checksum above.',ok?'चेकसम कॉपी हुआ।':'ऊपर चेकसम चुनकर कॉपी करें।');});
 const verify=$('rhVerifyButton');if(verify)verify.addEventListener('click',async()=>{const output=$('rhVerifyResult'),file=$('rhVerifyFile')?.files?.[0];if(!file){setTextStatus(output,'Choose the APK first.','पहले APK चुनें।');return;}if(file.size>150*1024*1024||!crypto.subtle){setTextStatus(output,'Local verification unavailable for this file or browser.','इस फ़ाइल या ब्राउज़र में स्थानीय सत्यापन उपलब्ध नहीं है।');return;}verify.disabled=true;try{const bytes=await file.arrayBuffer();const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');setTextStatus(output,digest===config.sha256?'SHA-256 MATCH — scanned file identity confirmed.':'SHA-256 MISMATCH — do not install.',digest===config.sha256?'SHA-256 मेल खाता है — स्कैन की गई फ़ाइल की पहचान पुष्ट।':'SHA-256 नहीं मिला — इंस्टॉल न करें।');}catch{setTextStatus(output,'Could not read file.','फ़ाइल पढ़ी नहीं जा सकी।');}finally{verify.disabled=false;}});
 const form=$('rhActivationForm');if(form){
 const draft=$('rhDraft'),send=$('rhSendDraft'),copy=$('rhCopyDraft'),status=$('rhFormStatus'),req=$('rhDeviceRequest'),uid=$('rhRequestUserId'),planSelect=$('rhPlan');let prepared='';
 const validReq=/^RHREQ2\|royalhisab\.app\|([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\|[0-9a-f]{64}$/;
 const matchRequest=()=>validReq.exec(req.value.trim());
 const invalidate=()=>{const m=matchRequest();uid.value=m?m[1]:'';prepared='';draft.value='';send.disabled=true;copy.disabled=true;txt(status,'');};
 form.addEventListener('input',invalidate);form.addEventListener('change',invalidate);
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
