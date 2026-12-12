
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const pendingCount = document.getElementById("pending-count");

const emptyMessage = document.getElementById("empty-message");
const clearCompleted = document.getElementById("clear-completed");

const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save tasks in browser storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <input type="checkbox" class="task-check"
                ${task.completed ? "checked" : ""}>

            <span class="task-text"></span>

            <button class="delete-btn">✕</button>
        `;

        // Safely display user-entered text
        li.querySelector(".task-text").textContent = task.text;

        // Mark task complete or incomplete
        li.querySelector(".task-check").addEventListener("change", function() {

            task.completed = this.checked;

            saveTasks();
            displayTasks();
        });

        // Delete task
        li.querySelector(".delete-btn").addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();
        });

        taskList.appendChild(li);
    });

    // Update task counts
    const completed = tasks.filter(task => task.completed).length;

    totalCount.textContent = tasks.length;
    completedCount.textContent = completed;
    pendingCount.textContent = tasks.length - completed;

    // Show empty message
    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";
}

// Add new task
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
    taskInput.focus();
});

// Filter tasks
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = this.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        displayTasks();
    });
});

// Clear all completed tasks
clearCompleted.addEventListener("click", function() {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();
    displayTasks();
});

// Initial display
displayTasks();
