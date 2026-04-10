// Тема
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme') || 'light';

function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.textContent = '☀️ Светлая';
    } else {
        document.body.classList.remove('dark-theme');
        themeToggle.textContent = '🌙 Тёмная';
    }
    localStorage.setItem('theme', theme);
}

applyTheme(savedTheme);
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const newTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
        applyTheme(newTheme);
    });
}

// галлерея 
const galleryData = [
    { thumb: 'https://picsum.photos/id/1015/400/300', full: 'https://picsum.photos/id/1015/1200/800', desc: 'Горный пейзаж' },
    { thumb: 'https://picsum.photos/id/104/400/300', full: 'https://picsum.photos/id/104/1200/800', desc: 'Собака породы хаски' },
    { thumb: 'https://picsum.photos/id/106/400/300', full: 'https://picsum.photos/id/106/1200/800', desc: 'Цветущие ветки' },
    { thumb: 'https://picsum.photos/id/20/400/300', full: 'https://picsum.photos/id/20/1200/800', desc: 'Печатная машинка' },
    { thumb: 'https://picsum.photos/id/22/400/300', full: 'https://picsum.photos/id/22/1200/800', desc: 'Птица на ветке' },
    { thumb: 'https://picsum.photos/id/42/400/300', full: 'https://picsum.photos/id/42/1200/800', desc: 'Фортепиано' },
    { thumb: 'https://picsum.photos/id/1/400/300', full: 'https://picsum.photos/id/1/1200/800', desc: 'Ноутбук и кофе' },
    { thumb: 'https://picsum.photos/id/15/400/300', full: 'https://picsum.photos/id/15/1200/800', desc: 'Листва' }
];

const galleryContainer = document.getElementById('gallery');
let currentImageIndex = 0;
let currentImages = []; // массив full-ссылок для навигации

// Построение галереи с lazy loading
function buildGallery() {
    galleryContainer.innerHTML = '';
    currentImages = galleryData.map(item => item.full);
    galleryData.forEach((item, idx) => {
        const figure = document.createElement('figure');
        const img = document.createElement('img');
        img.className = 'gallery-img';
        img.dataset.src = item.thumb;
        img.alt = item.desc;
        img.style.backgroundColor = '#ddd';
        const caption = document.createElement('figcaption');
        caption.textContent = item.desc;
        figure.appendChild(img);
        figure.appendChild(caption);
        figure.addEventListener('click', (e) => {
            e.stopPropagation();
            openModal(idx);
        });
        galleryContainer.appendChild(figure);
    });

    // IntersectionObserver для lazy loading
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        }, { rootMargin: '100px' });
        document.querySelectorAll('.gallery-img').forEach(img => observer.observe(img));
    } else {
        // fallback
        document.querySelectorAll('.gallery-img').forEach(img => {
            if (img.dataset.src) img.src = img.dataset.src;
        });
    }
}

// Модальное окно
const modal = document.getElementById('modal');
const modalImg = document.querySelector('.modal-img');
const closeModalBtn = document.querySelector('.close-modal');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

function openModal(index) {
    currentImageIndex = index;
    modalImg.src = currentImages[currentImageIndex];
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // блокируем прокрутку
}

function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = '';
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % currentImages.length;
    modalImg.src = currentImages[currentImageIndex];
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + currentImages.length) % currentImages.length;
    modalImg.src = currentImages[currentImageIndex];
}

// Обработчики модалки
if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
if (prevBtn) prevBtn.addEventListener('click', prevImage);
if (nextBtn) nextBtn.addEventListener('click', nextImage);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// Навигация с клавиатуры
document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('show')) return;
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'Escape') closeModal();
});

// Инициализация
buildGallery();