//Variable Decleration
const list = document.getElementById('list-content')
let id = 0

//Add Task
document.getElementById('submit-button').addEventListener('click', () => {
    let title = document.getElementById("task-name").value
    let category = document.getElementById("category-name").value

    if (title != "" || category != "") {
        addTask(title, category)
        document.getElementById('list-empty-message').classList.add('hidden');
        updateChecked()
    }
    
    document.getElementById("task-name").value = "";
    document.getElementById("category-name").value = "";
   
})


// Creating and adding task
function addTask(title, category) {
    id += 1;

    const taskItem = document.createElement("li");
    taskItem.id = `taskItem${id}`;
    taskItem.className = "list-item"

    const tasktextContent = document.createElement("span");
    tasktextContent.className = "item-text";

    const taskCheckBox = document.createElement("input")
    taskCheckBox.type = "checkbox"
    taskCheckBox.className = "checkbox"

    const taskTitle = document.createElement("p");
    taskTitle.textContent = `${title}`;

    const taskCategory = document.createElement("p");
    taskCategory.className = "task-category";
    taskCategory.textContent = `Category: ${category}`;

    const taskDeleteButton = document.createElement("button");
    taskDeleteButton.className = "delete-item";
    taskDeleteButton.textContent = "Delete";

    tasktextContent.append(taskTitle, taskCategory);
    taskItem.append(taskCheckBox, tasktextContent, taskDeleteButton);
    list.appendChild(taskItem);
}

//Delete Task
list.addEventListener('click', (listItem) => {
    if (listItem.target && listItem.target.classList.contains('delete-item')) {
        const item = listItem.target.closest('li');
        item.remove();
        updateChecked()
    }
    if (!list.children.length) {
        document.getElementById('list-empty-message').classList.remove('hidden');
    }
});

list.addEventListener('click', (listItem) => {
    if (listItem.target && listItem.target.classList.contains('checkbox')) {
       updateChecked()
    }
});

//Update Counters
function updateChecked() {
    let total = list.children.length;
    let checked = list.querySelectorAll('.checkbox:checked').length;
    document.getElementById("total-task").innerHTML = `${maxTasks}`
    document.getElementById("checked-task").innerHTML = `${checked}`
    document.getElementById("uncheck-task").innerHTML = `${total - checked}`
}