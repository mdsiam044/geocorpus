/* Theme Toggle */
const themBtn = document.getElementById('theme-btn');

function applyTheme(t) {
  const isDark = t === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  localStorage.setItem('geo-theme', t);
}

// Initial Theme Loader
(function () {
  const saved = localStorage.getItem('geo-theme');
  applyTheme(saved || 'light');
})();

themBtn.addEventListener('click', () => {
  const nextTheme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
  applyTheme(nextTheme);
});

/* Mobile Menu */
const menuBtn  = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuBtn.classList.toggle('open', isOpen); // Toggles class on button to let CSS swap the SVG
});

document.addEventListener('click', e => {
  if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) {
    navLinks.classList.remove('open');
    menuBtn.classList.remove('open');
  }
});

/* Header Shadow on Scroll */
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });



const btt = document.getElementById('back-to-top');
window.addEventListener('scroll', () => { 
    window.scrollY > 400 ? btt.classList.add('visible') : btt.classList.remove('visible'); 
}, { passive: true });

btt.addEventListener('click', () => { 
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
});