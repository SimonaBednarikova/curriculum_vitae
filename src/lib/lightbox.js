export function initLightbox() {
  const dialog = document.querySelector('.lightbox');
  const stage = dialog.querySelector('.lb-stage');
  const caption = dialog.querySelector('.lb-caption');
  let items = [], index = 0;

  const show = (i) => {
    index = (i + items.length) % items.length;
    const item = items[index];
    const picture = item.querySelector('img, .placeholder').cloneNode(true);
    picture.removeAttribute('loading');
    stage.replaceChildren(picture);
    caption.replaceChildren(item.querySelector('template').content.cloneNode(true));
  };

  document.addEventListener('click', (e) => {
    const item = e.target.closest('[data-lightbox]');
    if (!item) return;
    items = [...document.querySelectorAll(`[data-lightbox="${CSS.escape(item.dataset.lightbox)}"]`)];
    show(items.indexOf(item));
    dialog.showModal();
  });
  dialog.querySelector('.lb-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.lb-prev').addEventListener('click', () => show(index - 1));
  dialog.querySelector('.lb-next').addEventListener('click', () => show(index + 1));
  dialog.addEventListener('click', (e) => { if (e.target === dialog || e.target === stage) dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
}
