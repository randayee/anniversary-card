const openBtn   = document.getElementById('open-btn');
const card      = document.getElementById('card-content');
const heartsC   = document.getElementById('hearts');
const floatLayer= document.getElementById('float-layer');
const closeBtn  = document.getElementById('close-btn');

// ================= Config =================
const USE_BURST_HEARTS   = true;   // hearts burst when opening the card
const USE_FLOATING_ICONS = true;   // continuous floating icons after open

// Choose one set below (or mix them):
// const ICONS = ["🌸","🌺","🌼"];             // petals/flowers
// const ICONS = ["✨","⭐","🌟"];             // stars/sparkles
// const ICONS = ["💖","💗","💞","💓"];       // hearts
// const ICONS = ["🐾","🐶","💗"];            // pawprints + pup + heart
const ICONS = ["🌸","💖","✨","🐶","💞"];           // mixed (default)

// Typewriter for the greeting subline
const typeEl = document.querySelector('.type');
const full   = typeEl?.textContent || '';
if (typeEl) {
  typeEl.textContent = '';
  let i = 0; const speed = 35;
  (function type(){ 
    if(i <= full.length){ 
      typeEl.textContent = full.slice(0,i++); 
      setTimeout(type, speed);
    } 
  })();
}

// Open card
openBtn.addEventListener('click', () => {
  openBtn.setAttribute('aria-expanded','true');
  openBtn.style.display = 'none';
  card.classList.add('open');
  if (USE_BURST_HEARTS) burstHearts();
  if (USE_FLOATING_ICONS) startFloatingIcons();
});

// Close card (with smooth fade-out)
function closeCard() {
  if (!card.classList.contains('open')) return;
  card.classList.add('closing');
  card.addEventListener('transitionend', () => {
    card.classList.remove('open', 'closing');
    openBtn.style.display = 'inline-block';
    openBtn.setAttribute('aria-expanded','false');
    // stop spawning icons when closed
    stopFloatingIcons();
  }, { once: true });
}
closeBtn.addEventListener('click', closeCard);
document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape' && card.classList.contains('open')) closeCard(); });

// ---------- Hearts burst (on open) ----------
function burstHearts(){
  const count = 20;
  for (let i=0;i<count;i++) {
    const h = document.createElement('div');
    h.className = 'heart';
    const hue = 340 + Math.random()*20; // pink-ish
    h.style.color = `hsl(${hue} 90% 70%)`;
    const startX = Math.random()*100;
    const size = 10 + Math.random()*16;
    h.style.width = h.style.height = size + 'px';
    h.style.left = startX + 'vw';
    h.style.bottom = '0vh';
    const rise = 60 + Math.random()*30;
    const drift = (Math.random() < .5 ? -1 : 1) * (10 + Math.random()*10);
    const time = 2400 + Math.random()*1200;
    const rotate = -20 + Math.random()*40;
    heartsC.appendChild(h);
    h.animate([
      { transform: `translate(0,0) rotate(45deg)`, opacity: .95 },
      { transform: `translate(${drift}vw, -${rise}vh) rotate(${rotate}deg)`, opacity: 0 }
    ], { duration: time, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' })
      .onfinish = () => h.remove();
  }
}

// ---------- Floating icons (continuous) ----------
let iconInterval = null;
const MAX_FLOATING = 30; // cap number on screen

function startFloatingIcons(){
  if (iconInterval) return;
  iconInterval = setInterval(spawnIcon, 450); // spawn rate
}

function stopFloatingIcons(){
  if (iconInterval) { clearInterval(iconInterval); iconInterval = null; }
  // Optional: clear remaining icons
  // floatLayer.innerHTML = '';
}

function spawnIcon(){
  if (!document.body.contains(floatLayer)) return;
  if (floatLayer.childElementCount > MAX_FLOATING) {
    // remove oldest to keep things light
    floatLayer.firstElementChild?.remove();
  }

  const el = document.createElement('div');
  el.className = 'float-icon';
  el.textContent = ICONS[Math.floor(Math.random()*ICONS.length)];

  // Randomize size/position/speed
  const startX = Math.random() * 100;        // vw
  const endX   = startX + (Math.random()*10 - 5); // slight drift
  const size   = 18 + Math.random() * 24;    // px
  const rise   = 110 + Math.random()*20;     // vh total rise
  const duration = 6000 + Math.random()*4000; // ms
  const delay  = Math.random()*150;          // ms

  el.style.left     = startX + 'vw';
  el.style.bottom   = '-10vh';
  el.style.fontSize = size + 'px';
  el.style.opacity  = '0.9';
  floatLayer.appendChild(el);

  // Animate up & drift with slight rotation
  const keyframes = [
    { transform: `translate(0, 0) rotate(${rand(-15,15)}deg)`, opacity: 0.0 },
    { transform: `translate(${(endX-startX)}vw, -${rise}vh) rotate(${rand(-10,10)}deg)`, opacity: 1.0 }
  ];
  const anim = el.animate(keyframes, { duration, delay, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });

  anim.onfinish = () => el.remove();
}

function rand(min,max){ return Math.random()*(max-min)+min; }
