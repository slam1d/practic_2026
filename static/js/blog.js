//Имитация навигации (активный класс)
const navLinks = document.querySelectorAll('.menu a');
function setActiveLink(activeLink) {
    navLinks.forEach(link => link.classList.remove('active'));
    activeLink.classList.add('active');
}
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        setActiveLink(link);
        console.log(`Навигация: ${link.textContent}`);
    });
});

//Поиск по постам (фильтрация)
const searchInput = document.getElementById('searchInput');
const posts = document.querySelectorAll('.last_posts_list li');

function filterPosts() {
    const query = searchInput.value.trim().toLowerCase();
    posts.forEach(post => {
        const title = post.querySelector('h3')?.innerText.toLowerCase() || '';
        const text = post.querySelector('p')?.innerText.toLowerCase() || '';
        const matches = query === '' || title.includes(query) || text.includes(query);
        post.style.display = matches ? '' : 'none';
    });
}
if (searchInput) {
    searchInput.addEventListener('input', filterPosts);
}

//Lazy loading изображений (IntersectionObserver)

const lazyImages = document.querySelectorAll('img');
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.dataset.src;
                if (src) {
                    img.src = src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    lazyImages.forEach(img => {
        if (img.src && !img.dataset.src && img.src !== '') {
            img.dataset.src = img.src;
            img.src = ''; // очищаем, чтобы не грузилось до появления
        }
        imageObserver.observe(img);
    });
} else {
    lazyImages.forEach(img => {
        if (img.dataset.src) img.src = img.dataset.src;
    });
}

//Тема (Light/Dark) + смена логотипа
const themeToggle = document.getElementById('themeToggle');
const logoImg = document.querySelector('.logo img');


const lightLogo = '/static/images/blog/blog%20logo.svg';      // светлый логотип (оригинал)
const darkLogo = '/static/images/blog/blog_logo_dark.svg'; // тёмный логотип (должен существовать)

function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
        if (themeToggle) themeToggle.textContent = '☀️ Светлая';
        if (logoImg && darkLogo) logoImg.src = darkLogo;
    } else {
        document.body.classList.remove('dark-theme');
        if (themeToggle) themeToggle.textContent = '🌙 Тёмная';
        if (logoImg && lightLogo) logoImg.src = lightLogo;
    }
    localStorage.setItem('theme', theme);
}

const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const newTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
        applyTheme(newTheme);
    });
}