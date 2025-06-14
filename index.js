


const fileInput = document.getElementById('fileInput');
const gallery = document.getElementById('gallery');

// Učitavanje slika iz localStorage na početku
function loadImages() {
  const images = JSON.parse(localStorage.getItem('galleryImages')) || [];
  images.forEach(src => {
    addImageToGallery(src);
  });
}

// Dodavanje slike u galeriju sa gumbom za brisanje
function addImageToGallery(src) {
  const container = document.createElement('div');
  container.classList.add('image-container');

  const img = document.createElement('img');
  img.src = src;

  const deleteBtn = document.createElement('button');
  deleteBtn.classList.add('delete-btn');
  deleteBtn.textContent = '×'; // znak X

  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation(); // spriječi event na containeru ako imaš hover efekte
    deleteImage(src, container);
  });

  container.appendChild(img);
  container.appendChild(deleteBtn);
  gallery.appendChild(container);
}

// Spremanje slike u localStorage
function saveImage(src) {
  const images = JSON.parse(localStorage.getItem('galleryImages')) || [];
  images.push(src);
  localStorage.setItem('galleryImages', JSON.stringify(images));
}

// Brisanje slike iz galerije i localStorage
function deleteImage(src, container) {
  let images = JSON.parse(localStorage.getItem('galleryImages')) || [];
  images = images.filter(image => image !== src);
  localStorage.setItem('galleryImages', JSON.stringify(images));
  gallery.removeChild(container);
}

// Dodavanje novih slika s file inputa
fileInput.addEventListener('change', () => {
  const files = Array.from(fileInput.files);

  files.forEach(file => {
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const src = e.target.result;
      addImageToGallery(src);
      saveImage(src);
    };
    reader.readAsDataURL(file);
  });

  fileInput.value = '';
});

// Učitaj slike pri pokretanju stranice
loadImages();
