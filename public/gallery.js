// @ts-check
/** @param {HTMLElement} gallery @param {number} step */
function move(gallery, step) {
  const previews = [...gallery.querySelectorAll('.gallery-preview img')];
  const count = previews.length;
  const current = previews.findIndex(image => !image.hasAttribute('hidden'));
  const index = (current + step + count) % count;
  for (const group of [previews, gallery.querySelectorAll('dialog img')]) {
    group[current].setAttribute('hidden', '');
    group[index].removeAttribute('hidden');
  }
  gallery.querySelectorAll('[data-index]').forEach(label => { label.textContent = String(index + 1); });
  gallery.querySelectorAll('[aria-live]').forEach(label => { label.textContent = previews[index].getAttribute('alt'); });
  gallery.querySelector('.full-screen-capture')?.scrollTo(0, 0);
}

document.addEventListener('click', event => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const gallery = target.closest('figure');
  const dialog = gallery?.querySelector('dialog');
  if (!gallery || !dialog) return;
  const button = target.closest('button');
  if (button?.matches('.gallery-preview')) dialog.showModal();
  else if (target === dialog || button?.hasAttribute('data-close')) dialog.close();
  else if (button?.dataset.step) move(gallery, Number(button.dataset.step));
});

document.addEventListener('keydown', event => {
  if (!(event.target instanceof Element) || event.target.matches('.full-screen-capture')) return;
  const gallery = event.target.closest('figure');
  if (!gallery) return;
  if (event.key === 'ArrowLeft') move(gallery, -1);
  if (event.key === 'ArrowRight') move(gallery, 1);
});
