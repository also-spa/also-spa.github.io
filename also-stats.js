(()=>{
 const id="G-Q8S81C1Q81";
 if(!/^G-[A-Z0-9]{6,18}$/.test(id)||location.origin!=='https://alsospa.com'||window.alsoStats)return;
 window.alsoStats=true;
 const key='also-analytics-v1';
 let enabled=false,loaded=false;
 const ga=function(){(window.dataLayer ||= []).push(arguments)};
 const page=location.origin+location.pathname;
 const fields={page_location:page,page_referrer:'',page_title:document.title};
 try{fields.page_referrer=new URL(document.referrer).origin+'/'}catch{}
 function start(){
  enabled=true;
  window['ga-disable-'+id]=false;
  if(loaded){ga('consent','update',{analytics_storage:'granted'});return;}
  loaded=true;
  ga('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  ga('js',new Date());
  ga('config',id,{...fields,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false});
  ga('event','page_view',fields);
  const script=document.createElement('script');
  script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id='+id;
  document.head.append(script);
 }
 /* 統一事件入口：feedback 等頁面可呼叫 alsoTrack('feedback_submit',{...}) */
 window.alsoTrack=(name,params={})=>{if(enabled)ga('event',name,{...fields,...params,transport_type:'beacon'});};
 function entryOf(el){
  if(location.pathname.endsWith('feedback.html'))return 'feedback';
  if(el.closest('.mobile-cta-bar'))return 'mobile_bar';
  if(el.closest('footer'))return 'footer';
  if(el.closest('header,nav'))return 'header';
  if(el.closest('.floating-booking,.booking-float,[class*="float"]')||/我的預約/.test(el.textContent||''))return 'floating';
  if(el.closest('.card,.course-card,[data-course],article'))return 'course';
  if(el.closest('.hero,section:first-of-type'))return 'hero';
  return 'other';
 }
 document.addEventListener('click',e=>{
  if(!enabled||e.defaultPrevented)return;
  const sel=e.target.closest?.('[data-select]');
  if(sel){ga('event','add_booking',{...fields,course_id:sel.dataset.select,entry:entryOf(sel),transport_type:'beacon'});return;}
  const det=e.target.closest?.('[data-detail]');
  if(det){ga('event','course_view',{...fields,course_id:det.dataset.detail,entry:entryOf(det),transport_type:'beacon'});return;}
  const a=e.target.closest?.('a[href]');
  if(!a||a.getAttribute('aria-disabled')==='true')return;
  const u=new URL(a.href,location.href);
  if(u.origin!=='https://line.me'||!/^\/R\/oaMessage\/(%40|@)alsospa\/?$/i.test(u.pathname))return;
  const booking=a.id==='booking-chat'||a.dataset.lineIntent==='booking';
  if(a.id==="booking-chat"&&!u.search)return;
  const entry=entryOf(a);
  const landing_page=location.pathname==='/'?'/index.html':location.pathname;
  ga('event','line_click',{...fields,landing_page,entry,booking:booking?1:0,transport_type:'beacon'});
  ga('event',booking?'line_booking_click':'line_contact_click',{...fields,landing_page,entry,transport_type:'beacon'});
 });

 /* Cookie 同意：首次造訪底部自動彈出，之後由 footer 小字連結重開 */
 const style=document.createElement('style');
 style.textContent=`
 .also-cookie-banner{position:fixed;left:50%;bottom:16px;transform:translate(-50%,16px);z-index:2147483646;width:min(920px,calc(100vw - 24px));box-sizing:border-box;display:flex;align-items:center;gap:14px 22px;flex-wrap:wrap;background:#FCF8F1;color:#4A3A2E;border:1px solid #A8845C;border-radius:2px;padding:14px 18px;box-shadow:0 10px 32px rgba(90,70,54,.14);font:300 13px/1.7 "Noto Sans TC",sans-serif;letter-spacing:.04em;opacity:0;pointer-events:none;transition:opacity .35s ease,transform .35s ease}
 .also-cookie-banner.also-show{opacity:1;pointer-events:auto;transform:translate(-50%,0)}
 .also-cookie-banner p{margin:0;flex:1 1 320px}
 .also-cookie-actions{display:flex;gap:10px;align-items:center;margin-left:auto}
 .also-cookie-btn{min-height:40px;padding:0 22px;background:transparent;border:1px solid #5A4636;border-radius:2px;color:#5A4636;font:500 13px/1 "Noto Sans TC",sans-serif;letter-spacing:.18em;cursor:pointer;transition:background .3s ease,color .3s ease}
 .also-cookie-btn:hover,.also-cookie-btn:active,.also-cookie-btn:focus-visible{background:#5A4636;color:#FCF8F1}
 .also-cookie-btn.also-cookie-reject{border-color:#A8845C}
 .also-cookie-close{background:none;border:0;color:#756355;font-size:18px;line-height:1;padding:6px;cursor:pointer}
 .also-cookie-link{display:inline-block;background:none;border:0;padding:6px 2px;color:#FCF8F1;opacity:.85;font:300 12px/1.6 "Noto Sans TC",sans-serif;letter-spacing:.12em;cursor:pointer;text-decoration:none}
 .also-cookie-link:hover,.also-cookie-link:focus-visible{opacity:1;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#C6A87F}
 .also-cookie-link.also-cookie-link-light{color:#756355;display:block;margin:0 auto 28px;text-align:center}
 @media(max-width:640px){.also-cookie-banner{bottom:10px;padding:12px 14px}.also-cookie-actions{margin-left:0}.also-cookie-btn{flex:1}}`;
 document.head.append(style);

 const box=document.createElement('aside');
 box.className='also-cookie-banner';
 box.setAttribute('role','dialog');
 box.setAttribute('aria-label','Cookie 設定');
 box.innerHTML='<p>我們使用分析 Cookie 了解網站使用情況，協助改善服務。拒絕不影響預約，可隨時在頁尾更改。</p>';
 const actions=document.createElement('div');
 actions.className='also-cookie-actions';
 box.append(actions);

 function choose(v){
  try{localStorage.setItem(key,v)}catch{}
  hide();
  if(v==='yes')start();
  else{enabled=false;window['ga-disable-'+id]=true;
   if(loaded)ga('consent','update',{analytics_storage:'denied'});
  }
 }
 for(const [label,v] of [['同意','yes'],['拒絕','no']]){
  const btn=document.createElement('button');
  btn.type='button';btn.textContent=label;
  btn.className='also-cookie-btn'+(v==='no'?' also-cookie-reject':'');
  btn.onclick=()=>choose(v);
  actions.append(btn);
 }
 const close=document.createElement('button');
 close.type='button';close.className='also-cookie-close';
 close.textContent='×';close.setAttribute('aria-label','關閉');
 close.onclick=()=>{try{sessionStorage.setItem(key+'-dismissed','1')}catch{} hide();};
 actions.append(close);
 document.body.append(box);

 function show(){requestAnimationFrame(()=>box.classList.add('also-show'));}
 function hide(){box.classList.remove('also-show');}

 /* footer 小字連結，取代原本大顆膠囊按鈕 */
 const link=document.createElement('button');
 link.type='button';link.className='also-cookie-link';
 link.textContent='Cookie 設定';
 link.onclick=show;
 const footer=document.querySelector('footer');
 if(footer)footer.append(link);
 else{link.classList.add('also-cookie-link-light');document.body.append(link);}

 let saved=null,dismissed=false;
 try{saved=localStorage.getItem(key);dismissed=sessionStorage.getItem(key+'-dismissed')==='1';}catch{}
 if(saved==='yes')start();
 else if(saved==='no'){window['ga-disable-'+id]=true;}
 else if(!dismissed)setTimeout(show,800);
})();
