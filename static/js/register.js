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
themeToggle.addEventListener('click', () => {
    const newTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
    applyTheme(newTheme);
});

// Форма
const form = document.getElementById('registerForm');
const password = document.getElementById('password');
const confirm = document.getElementById('confirmPassword');
const passwordError = document.getElementById('passwordError');
const formErrorsDiv = document.getElementById('formErrors');

// Автозаполнение email из localStorage
const savedEmail = localStorage.getItem('registeredEmail');
if (savedEmail) form.querySelector('input[name="email"]').value = savedEmail;

function validatePasswords() {
    if (password.value !== confirm.value) {
        passwordError.textContent = 'Пароли не совпадают';
        return false;
    } else {
        passwordError.textContent = '';
        return true;
    }
}
password.addEventListener('input', validatePasswords);
confirm.addEventListener('input', validatePasswords);

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const isPasswordOk = validatePasswords();
    const agree = document.getElementById('agree').checked;
    let errors = [];
    if (!isPasswordOk) errors.push('Пароли не совпадают');
    if (!agree) errors.push('Необходимо согласие с условиями');
    if (!form.checkValidity()) errors.push('Заполните все обязательные поля корректно');
    if (errors.length) {
        formErrorsDiv.style.display = 'block';
        formErrorsDiv.innerHTML = errors.map(e => `<div>⚠️ ${e}</div>`).join('');
        return;
    }
    formErrorsDiv.style.display = 'none';
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    console.log('Данные регистрации:', data);
    localStorage.setItem('registeredEmail', data.email);
    alert('Регистрация успешна! Проверьте консоль.');
});