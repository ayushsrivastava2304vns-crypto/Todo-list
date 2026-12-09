
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const total = document.getElementById("total");
const completed = document.getElementById("completed");
const pending = document.getElementById("pending");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks in browser
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display all tasks
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    if (task.done) {
      li.classList.add("completed");
    }

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.name;

    const actions = document.createElement("div");
    actions.className = "actions";

    // Complete button
    const completeBtn = document.createElement("button");
    completeBtn.className = "complete-btn";
    completeBtn.textContent = task.done ? "Undo" : "Done";

    completeBtn.addEventListener("click", () => {
      tasks[index].done = !tasks[index].done;
      saveTasks();
      renderTasks();
    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    actions.append(completeBtn, deleteBtn);
    li.append(text, actions);
    taskList.appendChild(li);
  });

  // Update statistics
  const doneCount = tasks.filter(task => task.done).length;

  total.textContent = tasks.length;
  completed.textContent = doneCount;
  pending.textContent = tasks.length - doneCount;
}

// Add a new task
function addTask() {
  const name = taskInput.value.trim();

  if (!name) {
    alert("Please enter a task!");
    return;
  }

  tasks.push({
    name: name,
    done: false
  });

  taskInput.value = "";
  saveTasks();
  renderTasks();
}

// Add task using button
addBtn.addEventListener("click", addTask);

// Add task using Enter key
taskInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    addTask();
  }
});

// Show saved tasks when page loads
renderTasks();