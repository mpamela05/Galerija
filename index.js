const fileInput = document.getElementById('fileInput');
const gallery = document.getElementById('gallery');

fileInput.addEventListener('change', () => {
  const files = Array.from(fileInput.files);

  files.forEach(file => {
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageContainer = document.createElement('div');
      imageContainer.className = 'image-container';

      const img = document.createElement('img');
      img.src = e.target.result;

      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'X';
      deleteBtn.className = 'delete-btn';

      deleteBtn.addEventListener('click', () => {
        gallery.removeChild(imageContainer);
      });

      imageContainer.appendChild(img);
      imageContainer.appendChild(deleteBtn);
      gallery.appendChild(imageContainer);
    };
    reader.readAsDataURL(file);
  });

  // reset input da možeš ponovno dodavati iste slike ako treba
  fileInput.value = '';
});
