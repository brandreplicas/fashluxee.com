(function(){
  const $ = (s, c=document) => c.querySelector(s);
  const $$ = (s, c=document) => Array.from(c.querySelectorAll(s));
  // theme
  const THEME_KEY = 'flx_theme';
  const applyTheme = (t) => {
    document.documentElement.setAttribute('data-theme', t);
    $$('[data-theme-toggle]').forEach(btn => {
      const dark = t === 'dark';
      const label = btn.querySelector('[data-theme-label]');
      if (label) label.textContent = dark ? 'Light' : 'Dark';
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
    });
  };
  const savedTheme = localStorage.getItem(THEME_KEY) || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(savedTheme);
  $$('[data-theme-toggle]').forEach(btn => btn.addEventListener('click', () => {
    const next = (document.documentElement.getAttribute('data-theme') === 'dark') ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  }));

  // header / mobile nav
  const navToggle = $('#navToggle');
  const nav = $('#siteNav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('#siteNav a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open'); navToggle.setAttribute('aria-expanded','false');
    }));
  }

  // scroll progress + back to top
  const bar = $('#scrollProgress');
  const topBtn = $('#backToTop');
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    if (bar) bar.style.width = p + '%';
    if (topBtn) topBtn.classList.toggle('show', h.scrollTop > 500);
  };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  topBtn && topBtn.addEventListener('click', () => window.scrollTo({top:0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto':'smooth'}));

  // FAQ
  $$('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true':'false');
    });
  });

  // Lightbox for testimonial screenshots
  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  $$('.shot').forEach(shot => {
    shot.addEventListener('click', () => {
      const img = shot.querySelector('img');
      if (!lightbox || !lightboxImg || !img) return;
      lightboxImg.src = img.src; lightboxImg.alt = img.alt || 'Screenshot';
      lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false');
    });
  });
  const closeLightbox = () => { if(!lightbox) return; lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); };
  $('#lightboxClose') && $('#lightboxClose').addEventListener('click', closeLightbox);
  lightbox && lightbox.addEventListener('click', (e)=>{ if(e.target===lightbox) closeLightbox(); });

  // Consent + tracking
  const CONSENT_KEY = 'flx_consent_v1';
  const banner = $('#consentBanner');
  const manage = $('#consentManagePanel');
  const analytics = $('#consentAnalytics');
  const marketing = $('#consentMarketing');
  const getConsent = () => { try { return JSON.parse(localStorage.getItem(CONSENT_KEY)); } catch { return null; } };
  const setConsent = (v) => localStorage.setItem(CONSENT_KEY, JSON.stringify(v));
  const showBanner = () => { if (banner) banner.hidden = false; };

  function loadGA4(id){
    if(!id || id === 'G-XXXXXXXXXX' || window.__gaLoaded) return;
    window.__gaLoaded = true;
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} window.gtag = gtag;
    gtag('js', new Date()); gtag('config', id, { anonymize_ip: true });
  }
  function loadMetaPixel(id){
    if(!id || id === 'XXXXXXXXXXXXXXXXX' || window.__fbqLoaded) return;
    window.__fbqLoaded = true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', id); fbq('track', 'PageView');
  }
  function applyConsent(c){
    const cfg = {ga4: document.body.dataset.ga4 || '', metaPixel: document.body.dataset.metaPixel || ''};
    if (c && c.analytics) loadGA4(cfg.ga4);
    if (c && c.marketing) loadMetaPixel(cfg.metaPixel);
  }

  const existing = getConsent();
  if (!existing) showBanner(); else applyConsent(existing);

  $('#consentAccept') && $('#consentAccept').addEventListener('click', () => {
    const c = {analytics:true, marketing:true, ts:Date.now()}; setConsent(c); applyConsent(c); if(banner) banner.hidden=true;
  });
  $('#consentReject') && $('#consentReject').addEventListener('click', () => {
    const c = {analytics:false, marketing:false, ts:Date.now()}; setConsent(c); if(banner) banner.hidden=true;
  });
  $('#consentManage') && $('#consentManage').addEventListener('click', () => { if(manage) manage.hidden = !manage.hidden; });
  $('#consentSave') && $('#consentSave').addEventListener('click', () => {
    const c = {analytics: !!(analytics&&analytics.checked), marketing: !!(marketing&&marketing.checked), ts:Date.now()};
    setConsent(c); applyConsent(c); if(banner) banner.hidden=true;
  });
  $('#openConsentSettings') && $('#openConsentSettings').addEventListener('click', () => {
    const c = getConsent() || {analytics:false,marketing:false};
    if (analytics) analytics.checked = !!c.analytics;
    if (marketing) marketing.checked = !!c.marketing;
    if (manage) manage.hidden = false;
    if (banner) banner.hidden = false;
    window.scrollTo({top:document.body.scrollHeight, behavior:'smooth'});
  });

  // Tour
  const tourKey = 'flx_tour_done_v1';
  const tour = $('#siteTour');
  const tourText = $('#tourText');
  const tourStepLabel = $('#tourStepLabel');
  const tourTitle = $('#tourTitle');
    const brand = (document.body.dataset.brand || 'Fashluxee').trim();
  const steps = [
    { title:'A private editorial, built for discernment', text: brand + ' is an independent luxury editorial for UHNI collectors - focused on rare watches, high jewelry, and verified official buying channels. No counterfeit goods. No gallery sales.', selector:null },
    { title:'Discover the Journal', text:'Explore UHNI-focused guides on provenance, private appointments, authentication, and safe acquisition channels. New articles are published regularly.', selector:'[data-tour="journal"]' },
    { title:'Private consultation', text:'Need a discreet buying consultation? Use WhatsApp or call - the same trusted number.', selector:'[data-tour="contact"]' },
    { title:'Transparency first', text:'Affiliate relationships are disclosed clearly. ' + brand + ' is independent and not an authorized dealer unless explicitly stated in writing.', selector:null }
  ];
  let tourIndex = 0;
  function clearHighlight(){ $$('.tour-highlight').forEach(el=>el.classList.remove('tour-highlight')); }
  function showTourStep(i){
    tourIndex = Math.max(0, Math.min(i, steps.length-1));
    const s = steps[tourIndex];
    if (tourTitle) tourTitle.textContent = s.title;
    if (tourText) tourText.textContent = s.text;
    if (tourStepLabel) tourStepLabel.textContent = `Step ${tourIndex+1} of ${steps.length}`;
    clearHighlight();
    if (s.selector) { const el = $(s.selector); if (el) { el.classList.add('tour-highlight'); el.scrollIntoView({block:'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); } }
    $('#tourBack').disabled = tourIndex === 0;
    $('#tourNext').textContent = tourIndex === steps.length-1 ? 'Finish' : 'Next';
  }
  function openTour(){ if(!tour) return; tour.hidden=false; tour.setAttribute('aria-hidden','false'); showTourStep(0); }
  function closeTour(){
    const dont = $('#tourDontShow');
    if (dont && dont.checked) localStorage.setItem(tourKey,'1');
    else localStorage.setItem(tourKey,'1');
    clearHighlight(); if(!tour) return; tour.hidden=true; tour.setAttribute('aria-hidden','true');
  }
  $('#openTourLink') && $('#openTourLink').addEventListener('click', function(){ localStorage.removeItem(tourKey); openTour(); });
  $('#tourSkip') && $('#tourSkip').addEventListener('click', closeTour);
  $('#tourBackdrop') && $('#tourBackdrop').addEventListener('click', closeTour);
  $('#tourBack') && $('#tourBack').addEventListener('click', ()=>showTourStep(tourIndex-1));
  $('#tourNext') && $('#tourNext').addEventListener('click', ()=>{ if(tourIndex >= steps.length-1) closeTour(); else showTourStep(tourIndex+1); });
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape'){ closeLightbox(); if(tour && !tour.hidden) closeTour(); } });
  if (!localStorage.getItem(tourKey) && tour) { window.setTimeout(openTour, 900); }

  // Track outbound WhatsApp/tel clicks (after consent analytics)
  $$('[data-track]').forEach(el => el.addEventListener('click', () => {
    const c = getConsent(); if(!c || !c.analytics || typeof window.gtag !== 'function') return;
    window.gtag('event','contact_click',{event_category:'engagement',event_label:el.getAttribute('data-track')});
  }));
})();





