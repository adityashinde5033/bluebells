// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));


// Footer year
document.getElementById('year').textContent = new Date().getFullYear();


// Photo viewer (lightbox) for every <figure data-lightbox>
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCap');
let lbItems = [];
let lbIndex = 0;

function lbShow(i) {
  lbIndex = (i + lbItems.length) % lbItems.length;
  const fig = lbItems[lbIndex];
  const img = fig.querySelector('img');
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  const cap = fig.querySelector('figcaption');
  lbCap.textContent = (cap ? cap.textContent : img.alt) + '  (' + (lbIndex + 1) + ' / ' + lbItems.length + ')';
}
function lbOpen(fig) {
  // only photos that are currently visible on the page
  lbItems = [...document.querySelectorAll('[data-lightbox]')].filter(f => f.offsetParent !== null);
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
  lbShow(lbItems.indexOf(fig));
  lb.querySelector('.lb-close').focus();
}
function lbClose() {
  lb.hidden = true;
  document.body.style.overflow = '';
  lbImg.src = '';
}
document.querySelectorAll('[data-lightbox]').forEach(fig => {
  fig.tabIndex = 0;
  fig.setAttribute('role', 'button');
  fig.addEventListener('click', () => lbOpen(fig));
  fig.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lbOpen(fig); } });
});
lb.querySelector('.lb-close').addEventListener('click', lbClose);
lb.querySelector('.lb-prev').addEventListener('click', () => lbShow(lbIndex - 1));
lb.querySelector('.lb-next').addEventListener('click', () => lbShow(lbIndex + 1));
lb.addEventListener('click', e => { if (e.target === lb) lbClose(); });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') lbClose();
  if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
  if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
});
// swipe on touch screens
let touchX = null;
lb.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) lbShow(lbIndex + (dx < 0 ? 1 : -1));
  touchX = null;
});
