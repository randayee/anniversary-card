const openBtn = document.getElementById('open-btn');
const card    = document.getElementById('card-content');
const heartsC = document.getElementById('hearts');
const closeBtn = document.getElementById('close-btn');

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
  burstHearts();
});

// Close card (with smooth fade-out)
function closeCard() {
  if (!card.classList.contains('open')) return;
  card.classList.add('closing');
  card.addEventListener('transitionend', handleCloseTransition, { once: true });
}
function handleCloseTransition() {
  card.classList.remove('open', 'closing');
  openBtn.style.display = 'inline-block';
  openBtn.setAttribute('aria-expanded','false');
}
closeBtn.addEventListener('click', closeCard);

// ESC key closes the card
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape' && card.classList.contains('open')) closeCard();
});

// Floating hearts burst
function burstHearts(){
  const count = 24;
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
    const time = 2500 + Math.random()*1200;
    const rotate = -20 + Math.random()*40;
    heartsC.appendChild(h);
    h.animate([
      { transform: `translate(0,0) rotate(45deg)`, opacity: .95 },
      { transform: `translate(${drift}vw, -${rise}vh) rotate(${rotate}deg)`, opacity: 0 }
    ], { duration: time, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' })
      .onfinish = () => h.remove();
  }
}
