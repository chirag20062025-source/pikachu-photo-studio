const filters = document.querySelector('.filters');
const filterButtons = [...filters.querySelectorAll('button')];
const photos = [...document.querySelectorAll('.photo')];
const status = document.querySelector('#gallery-status');
const lightbox = document.querySelector('.lightbox');
const preview = lightbox.querySelector('img');
const caption = lightbox.querySelector('figcaption');
const previous = lightbox.querySelector('.lightbox-prev');
const next = lightbox.querySelector('.lightbox-next');
let visiblePhotos = photos;
let activeIndex = 0;
let openedFrom;

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const selected = event.target.closest('[data-filter]');
  if (!selected || selected.getAttribute('aria-pressed') === 'true') return;

  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }

  const category = selected.dataset.filter;
  visiblePhotos = photos.filter((photo) => {
    photo.hidden = category !== 'all' && photo.dataset.category !== category;
    return !photo.hidden;
  });
  status.textContent = `${visiblePhotos.length} photographs shown.`;
});

function showPhoto(index) {
  activeIndex = (index + visiblePhotos.length) % visiblePhotos.length;
  const photo = visiblePhotos[activeIndex];
  const thumbnail = photo.querySelector('img');
  preview.src = photo.href;
  preview.alt = thumbnail.alt;
  caption.textContent = `${photo.querySelector('.photo-label').textContent} · ${activeIndex + 1} / ${visiblePhotos.length}`;
}

document.querySelector('.photo-grid').addEventListener('click', (event) => {
  const photo = event.target.closest('.photo');
  if (!photo || typeof lightbox.showModal !== 'function' ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  openedFrom = photo;
  showPhoto(visiblePhotos.indexOf(photo));
  lightbox.showModal();
});

previous.addEventListener('click', () => showPhoto(activeIndex - 1));
next.addEventListener('click', () => showPhoto(activeIndex + 1));
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    showPhoto(activeIndex - 1);
  }
  if (event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(activeIndex + 1);
  }
});
lightbox.addEventListener('close', () => openedFrom?.focus());

