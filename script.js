  const header = document.getElementById("siteHeader");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
const cursorGlow = document.getElementById("cursorGlow");
const cursorDot = document.getElementById("cursorDot");

/* Header scroll */
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

/* Mobile menu */
menuToggle?.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});
document.querySelectorAll(".mobile-nav a").forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* Reveal on scroll (keeps existing behavior) */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* Smooth anchor scrolling */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    const headerHeight = document.getElementById("siteHeader")?.offsetHeight || 76;
    const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 12;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  });
});

/* Contact form opens mail client */
document.getElementById("contactForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const form = e.currentTarget;
  const data = new FormData(form);
  const name = data.get("name");
  const email = data.get("email");
  const subject = data.get("subject");
  const message = data.get("message");

  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    "",
    message
  ].join("\n");

  window.location.href =
    `mailto:ammaralidayal51214@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

/* ---------------- Custom Cursor ---------------- */
const supportsFinePointer = window.matchMedia && window.matchMedia("(pointer:fine)").matches;
if (!supportsFinePointer) {
  document.documentElement.classList.add('no-custom-cursor');
} else {
  document.addEventListener('mousemove', e => {
    requestAnimationFrame(() => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
      cursorDot.style.left = `${e.clientX}px`;
      cursorDot.style.top = `${e.clientY}px`;
    });
  });

  const interactiveSelectors = 'a,button,.btn,.project-card';
  document.querySelectorAll(interactiveSelectors).forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorDot.style.transform = 'translate(-50%,-50%) scale(1.9)';
      cursorGlow.style.transform = 'translate(-50%,-50%) scale(1.05)';
    });
    el.addEventListener('mouseleave', () => {
      cursorDot.style.transform = 'translate(-50%,-50%) scale(1)';
      cursorGlow.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });
}

/* ---------------- Particles / network background ---------------- */
;(function initHeroCanvas(){
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, nodes = [];

  function resize(){
    w = canvas.width = canvas.clientWidth;
    h = canvas.height = canvas.clientHeight;
    const count = Math.max(12, Math.round(w*h/75000));
    nodes = Array.from({length: count}, ()=>({
      x: Math.random()*w,
      y: Math.random()*h,
      vx:(Math.random()-.5)/40, vy:(Math.random()-.5)/40,
      r: Math.random()*1.8+0.6
    }));
  }

  function step(){
    ctx.clearRect(0,0,w,h);
    // move
    nodes.forEach(n=>{
      n.x += n.vx; n.y += n.vy;
      if(n.x<0||n.x>w) n.vx *= -1;
      if(n.y<0||n.y>h) n.vy *= -1;
      ctx.beginPath(); ctx.fillStyle = 'rgba(52,211,153,0.08)'; ctx.arc(n.x,n.y,n.r,0,Math.PI*2); ctx.fill();
    });
    // connect

    /* ---------------- Tools tabs (skills section) ---------------- */
    ;(function initToolsTabs(){
      const tabs = Array.from(document.querySelectorAll('.tools-tabs .tab'));
      const cards = Array.from(document.querySelectorAll('.tools-grid .tool-card'));
      if(!tabs.length || !cards.length) return;

      function showGroup(group){
        cards.forEach(c=>{
          if(c.getAttribute('data-group') === group) c.style.display = '';
          else c.style.display = 'none';
        });
      }

      tabs.forEach(tab=>{
        tab.addEventListener('click', ()=>{
          tabs.forEach(t=>{ t.classList.remove('active'); t.setAttribute('aria-selected','false'); });
          tab.classList.add('active'); tab.setAttribute('aria-selected','true');
          const target = tab.getAttribute('data-target');
          showGroup(target);
        });
      });

      // show initial group (first active tab)
      const active = tabs.find(t=>t.classList.contains('active')) || tabs[0];
      if(active) showGroup(active.getAttribute('data-target'));
    })();
    for(let i=0;i<nodes.length;i++){
      for(let j=i+1;j<nodes.length;j++){
        const a=nodes[i], b=nodes[j];
        const dx=a.x-b.x, dy=a.y-b.y; const d=dx*dx+dy*dy;
        if(d < 16000){
          const alpha = 0.08 - d/16000*0.06;
          ctx.beginPath(); ctx.strokeStyle = `rgba(16,185,129,${alpha})`; ctx.lineWidth = 1.2; ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(step);
  }

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(step);
})();

/* ---------------- 3D Tilt utility ---------------- */
function bindTilt(el, opts={max:6,perspective:800,scale:1.01}){
  if (!supportsFinePointer || !el) return;
  el.classList.add('tilt');
  const max = opts.max; const perspective = opts.perspective; const scale = opts.scale;
  function move(e){
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left)/r.width; const py = (e.clientY - r.top)/r.height;
    const rotateY = (px - 0.5) * (max*2);
    const rotateX = (0.5 - py) * (max*2);
    el.style.transform = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;
  }
  function enter(){ el.style.transition = 'transform .12s cubic-bezier(.2,.9,.3,1)'; }
  function leave(){ el.style.transition = 'transform .5s cubic-bezier(.2,.9,.3,1)'; el.style.transform = 'none'; }
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerenter', enter);
  el.addEventListener('pointerleave', leave);
}

/* Bind tilt to project cards and portrait */
document.querySelectorAll('.project-card').forEach(card=>bindTilt(card,{max:4,perspective:900,scale:1}));
bindTilt(document.getElementById('portraitFrame'),{max:6,perspective:1000,scale:1.02});

/* Bind tilt to other interactive cards across the site */
['.skill-group','.timeline-card','.about-panel','.cert-card','.education-card','.xvision-card','.contact-shell'].forEach(sel=>{
  document.querySelectorAll(sel).forEach(el=>bindTilt(el,{max:4,perspective:900,scale:1}));
});

/* 3D reveal: add pop3d class when elements enter view */
const reveal3DObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      // small delay stagger for children
      setTimeout(()=>entry.target.classList.add('pop3d'), 80);
      reveal3DObserver.unobserve(entry.target);
    }
  });
},{threshold:0.12});

document.querySelectorAll('.reveal').forEach(el=>{
  // avoid double-observing elements already observed by original observer
  reveal3DObserver.observe(el);
});

/* Add decorative detection boxes / visual accents to CV banners */
function decorateBanners(){
  document.querySelectorAll('.project-banner.banner-cv').forEach((b,idx)=>{
    // add a few decorative boxes based on index
    const count = 2 + (idx % 3);
    for(let i=0;i<count;i++){
      const box = document.createElement('div');
      box.className = 'bbox';
      const w = 60 + (i*20);
      const h = 36 + (i*8);
      box.style.width = w + 'px'; box.style.height = h + 'px';
      box.style.left = (10 + i*12) + '%'; box.style.top = (18 + i*8) + '%';
      box.style.borderRadius = '6px'; box.style.position = 'absolute';
      box.style.background = 'linear-gradient(90deg, rgba(255,255,255,.02), transparent)';
      b.appendChild(box);
    }
  });
}
decorateBanners();

/* ============ Advanced 3D Parallax & Floating Animations ============ */

/* Parallax scrolling for depth effect */
const parallaxElements = document.querySelectorAll('[data-parallax]');
if(parallaxElements.length){
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    parallaxElements.forEach(el => {
      const factor = parseFloat(el.getAttribute('data-parallax')) || 0.5;
      const offset = scrollY * factor;
      el.style.transform = `translateY(${offset * 0.3}px)`;
    });
  });
}

/* Floating card animation - adds smooth floating effect to relevant elements */
function addFloatingAnimation(){
  const floatElements = document.querySelectorAll('.project-card, .timeline-card, .skill-group, .cert-card');
  floatElements.forEach((el, idx) => {
    // Create unique floating animation
    const duration = 3.5 + (idx % 3) * 0.5;
    const delay = idx * 0.08;
    el.style.animation = `none`;
    el.addEventListener('mouseenter', function(){
      this.style.boxShadow = '0 35px 90px rgba(16,185,129,.22)';
    });
    el.addEventListener('mouseleave', function(){
      this.style.boxShadow = '';
    });
  });
}
addFloatingAnimation();

/* Enhanced staggered reveal for .reveal elements with depth effect */
function enhanceRevealAnimations(){
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  revealElements.forEach((el, idx) => {
    // Store original transition delay
    const baseDelay = 0.1 * (idx % 5);
    el.style.setProperty('--reveal-delay', `${baseDelay}s`);
    
    // Enhanced observer for more dramatic reveal
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0) translateZ(0)';
          
          // Stagger child elements
          const children = entry.target.querySelectorAll('*');
          children.forEach((child, i) => {
            setTimeout(() => {
              child.style.transition = 'all 0.5s cubic-bezier(0.23, 1, 0.320, 1)';
            }, i * 20);
          });
          
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    
    observer.observe(el);
  });
}
enhanceRevealAnimations();

/* Scroll-based depth effect - creates 3D depth illusion based on scroll position */
let scrollDepth = 0;
window.addEventListener('scroll', () => {
  scrollDepth = Math.min(window.scrollY / window.innerHeight, 1);
  const depthElements = document.querySelectorAll('.hero-visual, .visual-shell, .hero-copy');
  depthElements.forEach(el => {
    const scale = 1 + (scrollDepth * 0.02);
    const blur = scrollDepth * 1.5;
    el.style.filter = `blur(${blur}px)`;
  });
});

/* ============ End Advanced 3D Animations ============ */

/* Navbar active-section indicator */
const navLinks = Array.from(document.querySelectorAll('.desktop-nav a'));
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
if(sections.length){
  const navObserver = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const id = '#' + entry.target.id;
        navLinks.forEach(a=>a.classList.toggle('active', a.getAttribute('href')===id));
      }
    });
  },{threshold:0.45});
  sections.forEach(s=>navObserver.observe(s));
}

/* ---------------- Project modal (clones existing content) ---------------- */
const modal = document.getElementById('projectModal');
const modalBody = modal?.querySelector('.modal-body');
const closeModal = () => { if(!modal) return; modal.setAttribute('aria-hidden','true'); modal.classList.remove('open'); }
const openModal = () => { if(!modal) return; modal.setAttribute('aria-hidden','false'); modal.classList.add('open'); }

document.querySelectorAll('.project-card').forEach(card=>{
  card.style.cursor = 'pointer';
  card.addEventListener('click', (e)=>{
    // Prevent clicks on links inside card from opening modal (buttons intentionally open modal)
    if (e.target.closest('a[href]')) return;
    if(!modalBody) return;
    modalBody.innerHTML = buildModalContent(card);
    openModal();
  });
});

// Explicit handler for view buttons (in case button click was prevented)
document.querySelectorAll('.view-project').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    e.stopPropagation();
    const card = e.target.closest('.project-card');
    if(!card || !modalBody) return;
    modalBody.innerHTML = buildModalContent(card);
    openModal();
  });
});

function buildModalContent(card){
  const bannerType = card.getAttribute('data-banner') || 'web';
  const banner = card.querySelector('.project-banner')?.cloneNode(true) || document.createElement('div');
  banner.classList.add('modal-banner');
  const content = card.querySelector('.project-content');
  const title = content?.querySelector('h3')?.innerText || '';
  const type = content?.querySelector('.project-type')?.innerText || '';
  const desc = content?.querySelector('p')?.innerText || '';
  const tags = Array.from(content?.querySelectorAll('.tag-row span')||[]).map(s=>s.innerText);

  const left = document.createElement('div');
  left.appendChild(banner);
  const right = document.createElement('div');
  right.innerHTML = `
    <h3>${escapeHtml(title)}</h3>
    <p class="project-type">${escapeHtml(type)}</p>
    <p>${escapeHtml(desc)}</p>
    <div class="tag-row">${tags.map(t=>`<span>${escapeHtml(t)}</span>`).join('')}</div>
  `;
  const wrapper = document.createElement('div');
  wrapper.className = 'modal-grid';
  wrapper.appendChild(left);
  wrapper.appendChild(right);
  return wrapper.outerHTML;
}

function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[c]); }

modal?.addEventListener('click', (e)=>{
  if(e.target.classList.contains('modal-backdrop') || e.target.classList.contains('modal-close')) closeModal();
});
document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeModal(); });

/* Ensure focus trap minimal: focus close button when open */
modal?.addEventListener('transitionend', ()=>{
  const c = modal.querySelector('.modal-close'); if(c && modal.getAttribute('aria-hidden') === 'false') c.focus();
});

/* Parallax on mouse for subtle depth on desktop for elements with data-parallax */
if (supportsFinePointer) {
  document.addEventListener('mousemove', (e)=>{
    const px = (e.clientX / window.innerWidth - 0.5) * 1.6;
    const py = (e.clientY / window.innerHeight - 0.5) * 1.6;
    document.querySelectorAll('[data-parallax]').forEach(el=>{
      const depth = parseFloat(el.getAttribute('data-parallax')) || 0.6;
      el.style.transform = `translate3d(${px*depth}px, ${py*depth}px, 0)`;
    });
  });
}


