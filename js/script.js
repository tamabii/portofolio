  /* dark / light mode toggle */
const themeToggle = document.getElementById('themeToggle');
function syncThemeLabel(){
  const light = document.documentElement.dataset.theme === 'light';
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
}
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try{ localStorage.setItem('theme', next); }catch(e){}
  syncThemeLabel();
});
syncThemeLabel();

const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:0.15});
  revealEls.forEach(el => io.observe(el));

  /* hero 3D tilt card */
  const tiltCard = document.getElementById('tiltCard');
  const heroVisual = document.querySelector('.hero-visual');
  heroVisual.addEventListener('mousemove', (e) => {
    const rect = heroVisual.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    tiltCard.style.transform = `rotateY(${px * 16}deg) rotateX(${-py * 16}deg)`;
  });
  heroVisual.addEventListener('mouseleave', () => { tiltCard.style.transform = 'rotateY(0deg) rotateX(0deg)'; });
