const taskForm        = document.getElementById('task-form');
const titleInput      = document.getElementById('task-title');
const categoryInput   = document.getElementById('task-category');
const taskList        = document.getElementById('task-list');
const totalCountEl    = document.getElementById('total-count');
const completedCountEl  = document.getElementById('completed-count');
const incompleteCountEl = document.getElementById('incomplete-count');

const tasks = [];

function updateCounters() {
    const total     = tasks.length;
    const completed = tasks.filter(t => t.complete).length;
    totalCountEl.textContent     = total;
    completedCountEl.textContent  = completed;
    incompleteCountEl.textContent = total - completed;
}

function buildTaskElement(task, index) {
    const item = document.createElement('li');
    item.classList.add('task-item');
    if (task.complete) item.classList.add('task-complete');

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.classList.add('task-toggle-btn');
    toggleBtn.setAttribute('aria-label', 'Toggle task completion');
    toggleBtn.textContent = task.complete ? '✓' : '';
    toggleBtn.addEventListener('click', () => toggleTask(index));

    const taskInfo = document.createElement('div');
    taskInfo.classList.add('task-info');

    const titleSpan = document.createElement('span');
    titleSpan.classList.add('task-item-title');
    titleSpan.textContent = task.title;

    const categorySpan = document.createElement('span');
    categorySpan.classList.add('task-category-tag');
    categorySpan.textContent = task.category;

    taskInfo.appendChild(titleSpan);
    taskInfo.appendChild(categorySpan);

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.classList.add('btn-delete-task');
    deleteBtn.setAttribute('aria-label', 'Delete task');
    deleteBtn.textContent = '✕';
    deleteBtn.addEventListener('click', () => deleteTask(index));

    item.appendChild(removeBtn);
    item.appendChild(taskInfo);
    item.appendChild(deleteBtn);
    return item;
}

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => taskList.appendChild(buildTaskElement(task, index)));
    updateCounters();
}

function addTask(event) {
    event.preventDefault();
    const title    = titleInput.value.trim();
    const category = categoryInput.value.trim();
    if (!title || !category) return;
    tasks.push({ title, category, complete: false });
    titleInput.value    = '';
    categoryInput.value = '';
    renderTasks();
}

function toggleTask(index) {
    tasks[index].complete = !tasks[index].complete;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

taskForm.addEventListener('submit', addTask);
