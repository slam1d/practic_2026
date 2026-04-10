// Тема
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme') || 'light';

function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
        if (themeToggle) themeToggle.textContent = '☀️ Светлая';
    } else {
        document.body.classList.remove('dark-theme');
        if (themeToggle) themeToggle.textContent = '🌙 Тёмная';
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

// Калькулятор
const display = document.getElementById('calcDisplay');
const buttonsContainer = document.getElementById('calcButtons');
let currentExpression = '';

const buttons = [
    '7','8','9','/',
    '4','5','6','*',
    '1','2','3','-',
    '0','C','=','+'
];

function updateDisplay() {
    display.textContent = currentExpression || '0';
}

function handleClick(value) {
    if (value === 'C') {
        currentExpression = '';
        updateDisplay();
        return;
    }
    if (value === '=') {
        try {
            let result = eval(currentExpression.replace(/×/g, '*').replace(/÷/g, '/'));
            if (isNaN(result) || !isFinite(result)) throw new Error('Ошибка');
            currentExpression = String(result);
            console.log('Вычисление:', currentExpression);
        } catch(e) {
            currentExpression = 'Ошибка';
            setTimeout(() => { currentExpression = ''; updateDisplay(); }, 1000);
        }
        updateDisplay();
        return;
    }
    currentExpression += value;
    updateDisplay();
}

buttons.forEach(btn => {
    const button = document.createElement('button');
    button.textContent = btn;
    button.classList.add('calc-btn');
    if (['/','*','-','+'].includes(btn)) button.classList.add('operator');
    if (btn === '=') button.classList.add('equal');
    if (btn === 'C') button.classList.add('clear');
    button.addEventListener('click', () => handleClick(btn));
    buttonsContainer.appendChild(button);
});

// Поддержка клавиатуры
document.addEventListener('keydown', (e) => {
    const key = e.key;

    if (key.length > 1) {
        if (key === 'Enter') {
            handleClick('=');
            e.preventDefault();
        } else if (key === 'Escape') {
            handleClick('C');
            e.preventDefault();
        }
        return;
    }

    if (/[0-9+\-*/]/.test(key)) {
        handleClick(key);
        e.preventDefault();
    }
});