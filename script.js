// Ключ для localStorage
const STORAGE_KEY = 'my_todo_list';

// 3. Чтение данных после загрузки страницы
document.addEventListener('DOMContentLoaded', loadTasks);

// Функция добавления задачи
function addTask() {
    const input = document.getElementById('taskInput');
    const taskText = input.value;

    if (taskText === '') return; // Простая валидация

    const tasks = getTasksFromStorage();
    tasks.push(taskText);
    
    // 2. Сохранение данных в localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    
    input.value = '';
    renderTasks();
}

// Получение задач из localStorage
function getTasksFromStorage() {
    const tasks = localStorage.getItem(STORAGE_KEY);
    return tasks ? JSON.parse(tasks) : [];
}

// 4. Удаление элемента
function deleteTask(index) {
    const tasks = getTasksFromStorage();
    tasks.splice(index, 1); // Удаляем 1 элемент по индексу
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    renderTasks();
}

// 5. Отображение (Отрисовка) данных
function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    const tasks = getTasksFromStorage();

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerHTML = `${task} <button class="delete-btn" onclick="deleteTask(${index})">Удалить</button>`;
        taskList.appendChild(li);
    });
}

// Загрузка задач при старте
function loadTasks() {
    renderTasks();
}