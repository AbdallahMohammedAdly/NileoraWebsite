/* ===========================
   NILEORA — Vanilla JS
=========================== */

// ---------- Loader ----------
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 700);
});

// ---------- Year ----------
document.getElementById('year').textContent = new Date().getFullYear();

// ---------- Nav scroll ----------
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
});

// ---------- Cursor glow ----------
const glow = document.getElementById('cursorGlow');
window.addEventListener('mousemove', e => {
  glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
});

// ---------- Particles ----------
(() => {
  const c = document.getElementById('particles');
  const ctx = c.getContext('2d');
  let w, h, particles;
  function resize(){ w = c.width = innerWidth; h = c.height = innerHeight; }
  resize(); addEventListener('resize', resize);
  particles = Array.from({length: 70}, () => ({
    x: Math.random()*w, y: Math.random()*h,
    vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3,
    r: Math.random()*1.8+.3,
    color: ['#00D4FF','#6C63FF','#00FFB3'][Math.floor(Math.random()*3)]
  }));
  function tick(){
    ctx.clearRect(0,0,w,h);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if(p.x<0||p.x>w) p.vx*=-1;
      if(p.y<0||p.y>h) p.vy*=-1;
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = .5;
      ctx.fill();
    });
    // connections
    ctx.globalAlpha = 1;
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const a=particles[i],b=particles[j];
        const d = Math.hypot(a.x-b.x,a.y-b.y);
        if(d<120){
          ctx.strokeStyle = `rgba(0,212,255,${(1-d/120)*.15})`;
          ctx.lineWidth = .5;
          ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(tick);
  }
  tick();
})();

// ---------- Reveal on scroll ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }});
}, { threshold:.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ---------- Counter animation ----------
const counterIO = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.count;
    const dur = 1600;
    const start = performance.now();
    const startVal = 0;
    function step(t){
      const p = Math.min((t-start)/dur, 1);
      const eased = 1 - Math.pow(1-p, 3);
      const val = Math.floor(startVal + (target-startVal)*eased);
      el.textContent = val.toLocaleString();
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    counterIO.unobserve(el);
  });
}, { threshold:.4 });
document.querySelectorAll('[data-count]').forEach(el => counterIO.observe(el));

// ---------- Inject content ----------

// Problem
const problems = [
  {i:'🧩', t:'Trip Planning Difficulty', d:'Researching takes hours across blogs, maps, and forums.', s:'73% of travelers feel overwhelmed'},
  {i:'🔀', t:'Information Fragmentation', d:'Hotel, food, and attraction data lives in separate silos.', s:'8+ apps used per trip'},
  {i:'🎯', t:'Lack of Personalization', d:'Generic recommendations ignore real interests & budget.', s:'Only 12% feel understood'},
  {i:'🔎', t:'Manual Searching', d:'Endless tabs, comparison, and copy-paste itineraries.', s:'~14 hours per trip'},
  {i:'🧭', t:'Navigation Challenges', d:'No spatial intelligence, poor offline support, no context.', s:'1 in 3 get lost daily'},
  {i:'💳', t:'Booking Complexity', d:'Multiple checkouts, currencies, confirmations, hidden fees.', s:'42% abandon bookings'},
];
document.getElementById('problemGrid').innerHTML = problems.map(p => `
  <div class="problem-card reveal">
    <div class="p-icon">${p.i}</div>
    <h3>${p.t}</h3>
    <p>${p.d}</p>
    <div class="p-stat">${p.s}</div>
  </div>
`).join('');

// Compare rows (Solution)
const compare = [
  ['AI Assistance','Limited or none','GPT-4o tourism assistant'],
  ['Personalization','Generic lists','Preference-aware engine'],
  ['Navigation','Basic maps','GIS + PostGIS spatial intelligence'],
  ['Smart Booking','Multi-app checkout','Unified one-tap booking'],
  ['Community','Static reviews','Posts, stories & social feed'],
  ['Voice Features','—','Whisper + GPT-4o TTS'],
  ['GIS Integration','—','Native PostGIS queries'],
  ['RAG Knowledge Base','—','FAISS + curated corpus'],
  ['Smart Recommendations','Popular only','Context + weather + interests'],
];
document.getElementById('compareRows').innerHTML = compare.map(r => `
  <div class="compare-row reveal">
    <div>${r[0]}</div><div class="old">${r[1]}</div><div class="new">${r[2]}</div>
  </div>
`).join('');

// Market rows
const market = [
  ['AI Assistant','—','GPT-4o + RAG'],
  ['GPS Navigation','Basic','Real-time + spatial'],
  ['Voice Assistant','—','Whisper + TTS'],
  ['Community','Reviews only','Posts, stories, likes'],
  ['RAG','—','FAISS-powered'],
  ['GIS','—','PostGIS native'],
  ['Smart Planning','Manual','AI-generated itineraries'],
  ['Personalization','Generic','Preference engine'],
  ['Booking','Per-vendor','Unified system'],
  ['Recommendations','Popularity','Context-aware'],
];
document.getElementById('marketRows').innerHTML = market.map(r => `
  <div class="compare-row reveal">
    <div>${r[0]}</div><div class="old">${r[1]}</div><div class="new">${r[2]}</div>
  </div>
`).join('');

// Timeline
const steps = ['Register','Login','Dashboard','Trip Planning','AI Recommendations','Map Navigation','Booking','Community Sharing','Travel Experience'];
document.getElementById('timeline').innerHTML = steps.map((s,i) => `
  <div class="timeline-step reveal">
    <div class="num">${i+1}</div>
    <h4>${s}</h4>
    <p>Step ${i+1} of ${steps.length}</p>
  </div>
`).join('');

// Features
const features = [
  {i:'🔐', t:'Authentication System', d:'JWT, refresh tokens, profiles, password recovery.'},
  {i:'🧑‍💼', t:'User Dashboard', d:'Profile, notifications, theme, activity, quick actions.'},
  {i:'🧠', t:'AI Trip Planner', d:'Generate full itineraries from city, budget & interests.'},
  {i:'🗺', t:'Interactive Maps', d:'Leaflet + GPS, route optimization, nearby search.'},
  {i:'🏛', t:'Attractions Module', d:'Info, images, ratings, hours, ticket prices.'},
  {i:'🏨', t:'Hotels Module', d:'Listings, ratings, pricing, availability & booking.'},
  {i:'🍽', t:'Restaurants Module', d:'Cuisine, ratings, reservations, offers.'},
  {i:'🚌', t:'Transportation', d:'Routes, availability, travel support.'},
  {i:'🧾', t:'Booking System', d:'Hotels, attractions, restaurants in one flow.'},
  {i:'🎁', t:'Offers System', d:'Tourism deals, discounts, search & filters.'},
  {i:'⭐', t:'Reviews System', d:'Add, edit, delete & search reviews.'},
  {i:'🖼', t:'Gallery System', d:'Albums, uploads, search & statistics.'},
  {i:'👥', t:'Community Platform', d:'Posts, comments, likes, social feed.'},
  {i:'📸', t:'Stories', d:'Instagram-like ephemeral story sharing.'},
  {i:'✨', t:'Personalization Engine', d:'Smart suggestions tuned to your preferences.'},
];
document.getElementById('featuresGrid').innerHTML = features.map(f => `
  <div class="problem-card reveal">
    <div class="p-icon">${f.i}</div>
    <h3>${f.t}</h3>
    <p>${f.d}</p>
  </div>
`).join('');

// Gallery is now a full rich UI — masonry tiles no longer needed

// API endpoints
const apis = [
  '/api/auth','/api/users','/api/gallery','/api/trips','/api/planner',
  '/api/hotels','/api/restaurants','/api/attractions','/api/bookings',
  '/api/offers','/api/reviews','/api/transportation','/api/community',
  '/api/stories','/api/tracking','/api/rag','/api/search','/api/nearby',
  '/api/route','/api/cities','/api/outfit-recommendation','/api/generate-outfit-image'
];
document.getElementById('apiGrid').innerHTML = apis.map((a,i) => `
  <div class="api-card reveal">
    <span class="api-method ${i%3===0?'POST':'GET'}">${i%3===0?'POST':'GET'}</span>
    <span>${a}</span>
  </div>
`).join('') + `
  <div class="api-card reveal" style="grid-column:1/-1;justify-content:center;background:var(--grad-soft);border-color:rgba(0,212,255,.3);font-family:'Space Grotesk';font-size:1rem">
    + 100 more endpoints · Total: 120+
  </div>`;

// ERD entities
const entities = ['Users','Admins','Trips','Itineraries','Bookings','Hotels','Restaurants','Attractions','Reviews','GalleryImages','Albums','CommunityPosts','Comments','Stories','Offers','Transportation'];
document.getElementById('erd').innerHTML = entities.map(e => `<div class="entity reveal">${e}</div>`).join('');

// Previews
const previews = [
  ['🔐','Login'],['📝','Register'],['📊','Dashboard'],['🧠','Trip Planner'],
  ['🗺','Maps'],['🏛','Attractions'],['🏨','Hotels'],['🍽','Restaurants'],
  ['🧾','Booking'],['👥','Community'],['📸','Stories'],['🖼','Gallery'],
  ['🤖','AI Assistant'],['🛠','Admin Dashboard']
];
document.getElementById('previews-grid').innerHTML = previews.map(([i,n]) => `
  <div class="preview reveal">
    <div class="preview-bar"><span></span><span></span><span></span></div>
    <div class="preview-body">
      <div class="preview-icon">${i}</div>
      <h4>${n}</h4>
      <span>NILEORA · UI Preview</span>
    </div>
  </div>
`).join('');

// Team
const team = [
  'Abdelrazeq Mohammed Abdelrazeq',
  'Badr Saber',
  'Abdallah Mohamed Adly',
  'Mohammed Essam',
  'Mohammed Abdel Tawab'
];
document.getElementById('teamGrid').innerHTML = team.map(name => {
  const initials = name.split(' ').map(n=>n[0]).slice(0,2).join('');
  return `
  <div class="team-card reveal">
    <div class="avatar">${initials}</div>
    <h4>${name}</h4>
    <p>Tourism Team</p>
  </div>`;
}).join('');

// Roadmap
const road = [
  ['Q1','Mobile App','Native iOS & Android apps with offline mode.'],
  ['Q2','Multi-Language Support','Arabic, English, French, Spanish, German.'],
  ['Q2','Smart Payments','Integrated wallets, crypto, BNPL.'],
  ['Q3','AR Tourism Guide','Augmented reality overlays at landmarks.'],
  ['Q3','Advanced AI Assistant','Multi-modal vision + audio understanding.'],
  ['Q4','Real-Time Integrations','Live flights, weather, events, transit.'],
];
document.getElementById('roadmap').innerHTML = road.map(([p,t,d]) => `
  <div class="road-item reveal">
    <span class="phase">${p} · 2026</span>
    <h4>${t}</h4>
    <p>${d}</p>
  </div>
`).join('');

// Re-observe newly injected reveal elements
document.querySelectorAll('.reveal:not(.visible)').forEach(el => io.observe(el));
document.querySelectorAll('[data-count]').forEach(el => {
  if(el.textContent === '0') counterIO.observe(el);
});

// Smooth anchor scroll offset for fixed nav
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if(id.length>1){
      const el = document.querySelector(id);
      if(el){
        e.preventDefault();
        window.scrollTo({ top: el.offsetTop - 70, behavior:'smooth' });
      }
    }
  });
});

// Parallax orbs subtle
window.addEventListener('mousemove', e => {
  const x = (e.clientX / innerWidth - .5) * 20;
  const y = (e.clientY / innerHeight - .5) * 20;
  document.querySelectorAll('.gradient-orb').forEach((o,i) => {
    o.style.translate = `${x*(i+1)*.3}px ${y*(i+1)*.3}px`;
  });
});