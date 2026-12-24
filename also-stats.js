(()=>{
 const id="G-Q8S81C1Q81";
 if(!/^G-[A-Z0-9]{6,18}$/.test(id)||location.origin!=='https://also-spa.github.io'||window.alsoStats)return;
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
 document.addEventListener('click',e=>{
  if(!enabled||e.defaultPrevented)return;
  const a=e.target.closest?.('a[href]');
  if(!a||a.getAttribute('aria-disabled')==='true')return;
  const u=new URL(a.href,location.href);
  if(u.origin!=='https://line.me'||!/^\/R\/oaMessage\/(%40|@)alsospa\/?$/i.test(u.pathname))return;
  const booking=a.id==='booking-chat';
  if(booking&&!u.search)return;
  ga('event',booking?'line_booking_click':'line_contact_click',{...fields,transport_type:'beacon'});
 });
 const box=document.createElement('aside');
 box.style.cssText='position:fixed;top:12px;right:12px;z-index:2147483646;background:#fffaf2;color:#263e37;padding:16px;border-radius:12px;box-shadow:0 4px 22px #0002;max-width:min(365px,85vw);font:15px/1.6 sans-serif';
 box.textContent='允許 Google Analytics 使用 Cookie 統計瀏覽與 LINE 點擊嗎？拒絕仍可預約。可在頁尾隨時變更。';
 const prefs=document.createElement('button');
 prefs.textContent='分析 Cookie 設定';prefs.onclick=()=>box.hidden=false;
 prefs.style.cssText='display:block;margin:16px auto 100px;padding:10px;background:#fffaf2;color:#263e37';
 document.body.append(prefs,box);
 for(const [label,v] of [['拒絕','no'],['允許','yes']]){
  const btn=document.createElement('button');btn.textContent=label;
  btn.style.cssText='margin:10px 8px 0 0;padding:10px 18px;background:#263e37;color:white;border:0;border-radius:6px;cursor:pointer';
  btn.onclick=()=>{
   try{localStorage.setItem(key,v)}catch{}
   box.hidden=true;
   if(v==='yes')start();
   else{enabled=false;window['ga-disable-'+id]=true;
    if(loaded)ga('consent','update',{analytics_storage:'denied'});
   }
  };box.append(btn);
 }
 try{const v=localStorage.getItem(key);box.hidden=['yes','no'].includes(v);if(v==='yes')start()}catch{}
})();
