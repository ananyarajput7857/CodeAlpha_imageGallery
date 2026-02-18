// Array will be populated from hidden list in HTML
const imageListElement = document.getElementById('image-list');
const imageUrls = [];
if (imageListElement) {
    imageListElement.querySelectorAll('li').forEach(li => {
        const url = li.textContent.trim();
        if (url) imageUrls.push(url);
    });
}

let currentIndex = 0;
const currentImage = document.getElementById('current-image');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const thumbsContainer = document.getElementById('thumbnails');

// build thumbnails after urls loaded
function buildThumbnails() {
    if (!thumbsContainer) return;
    thumbsContainer.innerHTML = '';
    imageUrls.forEach((url, idx) => {
        const img = document.createElement('img');
        img.src = url;
        img.className = 'thumb';
        img.addEventListener('click', () => showImage(idx));
        thumbsContainer.appendChild(img);
    });
}

function showImage(index) {
    if (imageUrls.length === 0 || !currentImage) return;
    currentIndex = (index + imageUrls.length) % imageUrls.length;
    currentImage.src = imageUrls[currentIndex];
    updateThumbHighlight();
}

function updateThumbHighlight() {
    if (!thumbsContainer) return;
    const thumbs = thumbsContainer.querySelectorAll('img');
    thumbs.forEach((thumb, idx) => {
        if (idx === currentIndex) {
            thumb.classList.add('active-thumb');
        } else {
            thumb.classList.remove('active-thumb');
        }
    });
}

function showNext() {
    showImage(currentIndex + 1);
}

function showPrev() {
    showImage(currentIndex - 1);
}

if (nextBtn) nextBtn.addEventListener('click', showNext);
if (prevBtn) prevBtn.addEventListener('click', showPrev);

// keyboard navigation
window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
});

// initialize
buildThumbnails();
showImage(0);
