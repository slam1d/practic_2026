// ==================== ТЕМА ====================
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

// ==================== TODO LOGIC ====================
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    const filtered = tasks.filter(task => {
        if (currentFilter === 'active') return !task.completed;
        if (currentFilter === 'completed') return task.completed;
        return true;
    });

    const todoList = document.getElementById('todoList');
    todoList.innerHTML = '';

    filtered.forEach(task => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <input type="checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}">
            <span class="todo-text">${escapeHtml(task.text)}</span>
            <button class="delete-btn" data-id="${task.id}">🗑️</button>
        `;
        todoList.appendChild(li);
    });

    // Обработчики для чекбоксов
    document.querySelectorAll('.todo-item input[type="checkbox"]').forEach(cb => {
        cb.addEventListener('change', (e) => {
            const id = parseInt(e.target.dataset.id);
            const task = tasks.find(t => t.id === id);
            if (task) {
                task.completed = e.target.checked;
                saveTasks();
            }
        });
    });

    // Обработчики для кнопок удаления
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            tasks = tasks.filter(t => t.id !== id);
            saveTasks();
        });
    });

    updateTaskCount();
}

function updateTaskCount() {
    const activeCount = tasks.filter(t => !t.completed).length;
    const countElem = document.getElementById('taskCount');
    if (countElem) countElem.textContent = `Активных задач: ${activeCount}`;
}

function escapeHtml(str) {
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

function addTask(text) {
    if (!text.trim()) return;
    const newTask = {
        id: Date.now(),
        text: text.trim(),
        completed: false
    };
    tasks.push(newTask);
    saveTasks();
}

// Добавление задачи
const addBtn = document.getElementById('addTaskBtn');
const taskInput = document.getElementById('taskInput');
if (addBtn) {
    addBtn.addEventListener('click', () => {
        addTask(taskInput.value);
        taskInput.value = '';
    });
}
if (taskInput) {
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask(taskInput.value);
            taskInput.value = '';
        }
    });
}

// Фильтры
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

// Начальный рендер
renderTasks();