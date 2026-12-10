/**
 * CloudyTasks JavaScript
 * Handles task management, state updates, and dynamic rendering.
 */

let taskArray = [];

// DOM Element Selectors
const taskForm = document.getElementById('task-form');
const taskGrid = document.getElementById('task-grid');
const totalEl = document.getElementById('count-total');
const doneEl = document.getElementById('count-completed');
const pendingEl = document.getElementById('count-pending');

/**
 * Updates the summary statistics in the UI
 */
const refreshCounters = () => {
    const totalCount = taskArray.length;
    const doneCount = taskArray.filter(t => t.completed).length;
    const pendingCount = totalCount - doneCount;

    totalEl.textContent = maxCount;
    doneEl.textContent = doneCount;
    pendingEl.textContent = pendingCount;
};

/**
 * Renders the full list of tasks to the DOM
 */
const renderGrid = () => {
    taskGrid.innerHTML = '';
    
    taskArray.forEach(task => {
        const card = document.createElement('article');
        card.className = `task-card ${task.completed ? 'is-complete' : ''}`;
        
        card.innerHTML = `
            <div class="task-info">
                <span class="task-title-display">${task.title}</span>
                <span class="task-category-badge">${task.category}</span>
            </div>
            <div class="task-controls">
                <button class="toggle-btn" onclick="toggleStatus(${task.id})">
                    ${task.completed ? 'Undo' : 'Done'}
                </button>
                <button class="delete-btn" onclick="removeTask(${task.id})">Delete</button>
            </div>
        `;
        taskGrid.appendChild(card);
    });
    
    refreshCounters();
};

/**
 * Adds a new task to the array
 * @param {Event} e 
 */
const processNewTask = (e) => {
    e.preventDefault();
    const titleVal = document.getElementById('task-title').value.trim();
    const categoryVal = document.getElementById('task-category').value.trim();

    if (titleVal && categoryVal) {
        const newTask = {
            id: Date.now(),
            title: titleVal,
            category: categoryVal,
            completed: false
        };

        taskArray.push(newTask);
        taskForm.reset();
        renderGrid();
    }
};

/**
 * Flips the completion state of a specific task
 * @param {number} targetId 
 */
const toggleStatus = (targetId) => {
    taskArray = taskArray.map(task => 
        task.id === targetId ? { ...task, completed: !task.completed } : task
    );
    renderGrid();
};

/**
 * Deletes a task from the array
 * @param {number} targetId 
 */
const removeTask = (targetId) => {
    taskArray = taskArray.filter(task => task.id !== targetId);
    renderGrid();
};

// Event Registration
taskForm.addEventListener('submit', processNewTask);

// Initial State Setup
refreshCounters();
