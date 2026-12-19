
// 1. Get elements from HTML
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// 2. Store all tasks in an array
let tasks = [];

// 3. Save tasks to Chrome Storage
async function saveTasks() {
    await chrome.storage.local.set({ tasks: tasks });
}

// 4. Load previously saved tasks
async function loadTasks() {
    const result = await chrome.storage.local.get("tasks");

    tasks = result.tasks || [];

    renderTasks();
}

// 5. Display tasks on the screen
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function (task) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.title;

        if (task.completed) {
            li.classList.add("completed");
        }

        // Mark task as completed or incomplete
        span.addEventListener("click", async function () {
            task.completed = !task.completed;

            await saveTasks();
            renderTasks();
        });

        // Create delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "×";
        deleteBtn.className = "delete-btn";

        // Delete task
        deleteBtn.addEventListener("click", async function () {
            tasks = tasks.filter(function (t) {
                return t.id !== task.id;
            });

            await saveTasks();
            renderTasks();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

// 6. Add a new task
async function addTask() {
    const title = taskInput.value.trim();

    if (title === "") {
        return;
    }

    const newTask = {
        id: crypto.randomUUID(),
        title: title,
        completed: false
    };

    tasks.push(newTask);

    await saveTasks();
    renderTasks();

    taskInput.value = "";
}

// 7. Handle button click
addTaskBtn.addEventListener("click", addTask);

// 8. Handle Enter key
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// 9. Initialize the extension
loadTasks();
