const viewer = document.querySelector('#viewer');
const fullPhoto = document.querySelector('#full-photo');
const caption = document.querySelector('#caption');
const previous = document.querySelector('#prev');
const next = document.querySelector('#next');
let photos = [];
let index = 0;

function showPhoto() {
  const link = photos[index];
  fullPhoto.src = link.href;
  fullPhoto.alt = link.querySelector('img').alt;
  caption.textContent = fullPhoto.alt + (photos.length > 1 ? ` · ${index + 1}/${photos.length}` : '');
  previous.hidden = next.hidden = photos.length < 2;
}

function movePhoto(distance) {
  index = (index + distance + photos.length) % photos.length;
  showPhoto();
}

const galleryLinks = Array.from(document.querySelectorAll('[data-gallery]'));
galleryLinks.forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    photos = galleryLinks.filter(photo => photo.dataset.gallery === link.dataset.gallery);
    index = photos.indexOf(link);
    showPhoto();
    viewer.showModal();
  });
});

document.querySelector('#close').addEventListener('click', () => viewer.close());
previous.addEventListener('click', () => movePhoto(-1));
next.addEventListener('click', () => movePhoto(1));
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') movePhoto(-1);
  if (event.key === 'ArrowRight') movePhoto(1);
});

