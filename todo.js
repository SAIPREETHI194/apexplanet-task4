const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const todoError = document.getElementById("todoError");
const taskCount = document.getElementById("taskCount");
const clearBtn = document.getElementById("clearBtn");

const STORAGE_KEY = "apexplanet_tasks";
let tasks = loadTasks();

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    todoError.textContent = "Could not save tasks in this browser.";
  }
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task) {
    const li = document.createElement("li");
    if (task.done) {
      li.classList.add("done");
    }

    const span = document.createElement("span");
    span.textContent = task.text;
    span.addEventListener("click", function () {
      task.done = !task.done;
      saveTasks();
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", function () {
      tasks = tasks.filter(function (t) {
        return t.id !== task.id;
      });
      saveTasks();
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  const remaining = tasks.filter(function (t) {
    return !t.done;
  }).length;
  taskCount.textContent = tasks.length + " task(s), " + remaining + " remaining";
}

function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    todoError.textContent = "Please enter a task.";
    return;
  }
  todoError.textContent = "";

  tasks.push({ id: Date.now(), text: text, done: false });
  saveTasks();
  renderTasks();

  taskInput.value = "";
  taskInput.focus();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

clearBtn.addEventListener("click", function () {
  if (tasks.length === 0) {
    return;
  }
  if (confirm("Delete all tasks?")) {
    tasks = [];
    saveTasks();
    renderTasks();
  }
});

renderTasks();