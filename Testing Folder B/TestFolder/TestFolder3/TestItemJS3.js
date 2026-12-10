const taskEntryForm = document.getElementById("task-entry-form");
const taskTitleInput = document.getElementById("task-title-input");
const taskCategorySelect = document.getElementById("task-category-select");
const taskList = document.getElementById("task-list");
const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const uncompletedCount = document.getElementById("uncompleted-count");
const taskItems = [];

function updateCounters() {
  const totalTasks = taskItems.length;
  const completedTasks = taskItems.filter((task) => task.isComplete).length;
  const uncompletedTasks = totalTasks - completedTasks;

  totalCount.textContent = String(totalTasks);
  completedCount.textContent = String(completedTasks);
  uncompletedCount.textContent = String(uncompletedTasks);
}

function handleToggleTask(task, taskTitleElement, toggleButtonElement) {
  task.isComplete = !task.isComplete;
  taskTitleElement.classList.toggle("is-complete", task.isComplete);
  toggleButtonElement.textContent = task.isComplete ? "Mark incomplete" : "Mark complete";
  updateCounters();
}

function handleDeleteTask(task, taskElement) {
  const taskIndex = taskItems.indexOf(task);
  if (taskIndex !== -1) {
    taskItems.splice(taskIndex, 1);
  }
  taskElement.remove();
  updateCounters();
}

function createTaskElement(task) {
  const taskItem = document.createElement("li");
  taskItem.className = "task-item";

  const taskDetails = document.createElement("div");
  taskDetails.className = "task-item-details";

  const taskTitle = document.createElement("p");
  taskTitle.className = "task-title";
  taskTitle.textContent = task.title;

  const taskMeta = document.createElement("p");
  taskMeta.className = "task-meta";
  taskMeta.textContent = "Category:";

  const taskTag = document.createElement("span");
  taskTag.className = "task-tag";
  taskTag.textContent = task.category;
  taskMeta.appendChild(taskTag);

  const taskActions = document.createElement("div");
  taskActions.className = "task-actions";

  const toggleButton = document.createElement("button");
  toggleButton.type = "button";
  toggleButton.className = "task-action-button";
  toggleButton.textContent = "Mark complete";
  toggleButton.addEventListener("click", () => handleToggleTask(task, taskTitle, toggleButton));

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "task-action-button";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => handleDeleteTask(task, taskItem));

  taskDetails.append(taskTitle, taskMeta);
  taskActions.append(toggleButton, deleteButton);
  taskItem.append(taskDetails, taskActions);
  taskList.appendChild(taskItem);
}

function addTaskFromForm(event) {
  event.preventDefault();
  const taskTitleValue = taskTitleInput.value.trim();
  if (!taskTitleValue) {
    taskTitleInput.focus();
    return;
  }

  const newTask = {
    title: taskTitleValue,
    category: taskCategorySelect.value,
    isComplete: false
  };

  taskItems.push(newTask);
  createTaskElement(taskObject);
  updateCounters();
  taskEntryForm.reset();
  taskTitleInput.focus();
}

taskEntryForm.addEventListener("submit", addTaskFromForm);
updateCounters();
