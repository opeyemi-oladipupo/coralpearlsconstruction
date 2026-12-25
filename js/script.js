const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
const toTop = document.querySelector('.top');

function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

window.addEventListener('scroll', () => { toTop.hidden = window.scrollY < 500; }, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));
document.getElementById('year').textContent = new Date().getFullYear();
