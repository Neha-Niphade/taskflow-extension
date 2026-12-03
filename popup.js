
// 1. Get elements from HTML
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// 2. Add a task when the button is clicked
addTaskBtn.addEventListener("click", addTask);

// 3. Function to add a task
function addTask() {
    const taskText = taskInput.value.trim();

    // Prevent empty tasks
    if (taskText === "") {
        return;
    }

    // Create a new list item
    const li = document.createElement("li");

    // Create task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "×";
    deleteBtn.className = "delete-btn";

    // Mark task as completed
    span.addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    // Delete task
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    // Add elements to the list item
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Display task on the page
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";
}
