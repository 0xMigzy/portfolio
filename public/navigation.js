// @ts-check
const header = /** @type {HTMLElement} */ (document.querySelector('.header'));
const menu = /** @type {HTMLButtonElement} */ (header.querySelector('.menu-button'));
const nav = /** @type {HTMLElement} */ (header.querySelector('nav'));

header.querySelector('#theme')?.addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch { /* Storage is optional in private browsing. */ }
});

function setMenu(open = false) {
  nav.dataset.open = String(open);
  menu.ariaExpanded = String(open);
  menu.ariaLabel = open ? 'Close navigation' : 'Open navigation';
}

menu.addEventListener('click', () => setMenu(menu.ariaExpanded !== 'true'));
header.addEventListener('click', event => {
  if (event.target instanceof Element && event.target.closest('a')) setMenu(false);
});
header.addEventListener('keydown', event => {
  if (menu.ariaExpanded === 'true' && event.key === 'Escape') {
    setMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', event => {
  if (!(event.relatedTarget instanceof Node && header.contains(event.relatedTarget))) setMenu(false);
});

const links = [...nav.querySelectorAll('a')];
function track() {
  header.toggleAttribute('data-scrolled', window.scrollY > 0);
  if (!document.getElementById('home')) return;
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  // Both final anchors can reach the same scroll limit on tall screens.
  const current = atEnd
    ? links.find(link => link.hash === (location.hash === '#about' ? '#about' : '#contact'))
    : links.findLast(link => {
        const target = document.getElementById(link.hash.slice(1));
        return target && target.getBoundingClientRect().top < 145;
      });
  if (!current || current.hasAttribute('aria-current')) return;
  nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
  current.setAttribute('aria-current', 'location');
}

// The first link is already selected in the HTML. Don't force layout before paint.
window.addEventListener('scroll', track, { passive: true });
window.addEventListener('resize', track);
window.addEventListener('hashchange', track);
window.addEventListener('pageshow', event => {
  if (event.persisted || location.hash) track();
});
