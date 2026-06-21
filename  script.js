let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <div class="task-info ${task.completed ? "completed" : ""}">
                <strong>${task.text}</strong><br>
                <small>${task.date || "No Date"}</small>
            </div>

            <div class="actions">
                <button class="complete-btn"
                    onclick="toggleComplete(${index})">
                    ✓
                </button>

                <button class="edit-btn"
                    onclick="editTask(${index})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");

    if(taskInput.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: taskInput.value,
        date: taskDate.value,
        completed:false
    });

    taskInput.value = "";
    taskDate.value = "";

    saveTasks();
    renderTasks();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index,1);
    saveTasks();
    renderTasks();
}

function editTask(index) {
    const newTask = prompt("Edit Task", tasks[index].text);

    if(newTask !== null && newTask.trim() !== "") {
        tasks[index].text = newTask;
        saveTasks();
        renderTasks();
    }
}

renderTasks();