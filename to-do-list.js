const input = document.getElementById("task-input");
const deadlineInput = document.getElementById("deadline-input"); // ✅ fixed id
const addBtn = document.getElementById("add-btn");
const clearBtn = document.getElementById("clear-btn");
const taskList = document.getElementById("task-list");
const counter = document.getElementById("counter");

// Load tasks from localStorage
window.onload = loadTasks;

// ---------------- Load tasks ----------------
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => renderTask(task.text, task.completed, task.deadline));
  updateCounter();
}

// ---------------- Save tasks ----------------
function saveTasks() {
  let tasks = [];
  document.querySelectorAll("#task-list li").forEach(li => {
    const text = li.querySelector("div").childNodes[0].textContent;
    const deadline = li.querySelector("small")?.textContent.replace("Deadline: ", "") || "";
    tasks.push({
      text,
      completed: li.classList.contains("completed"),
      deadline
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ---------------- Add task ----------------
function addTask() {
  if (input.value.trim() === "") return;

  const deadline = deadlineInput.value;
  renderTask(input.value, false, deadline);

  input.value = "";
  deadlineInput.value = ""; // reset deadline
  saveTasks();
  updateCounter();
}

// ---------------- Render task ----------------
function renderTask(taskText, completed, deadline = "") {
  const li = document.createElement("li");

  const taskContent = document.createElement("div");
  taskContent.textContent = taskText;

  if (completed) li.classList.add("completed");

  // Deadline display
  if (deadline) {
    const deadlineSpan = document.createElement("small");
    deadlineSpan.style.display = "block";
    deadlineSpan.style.fontSize = "12px";
    deadlineSpan.style.color = "#666";
    deadlineSpan.textContent = `Deadline: ${deadline}`;
    taskContent.appendChild(deadlineSpan);
  }

  // Toggle complete
  li.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) return;
    li.classList.toggle("completed");
    saveTasks();
    updateCounter();
  });

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
    updateCounter();
  });

  li.appendChild(taskContent);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  setTimeout(() => li.classList.add("show"), 10);
}

// ---------------- Clear all ----------------
clearBtn.addEventListener("click", () => {
  taskList.innerHTML = "";
  saveTasks();
  updateCounter();
});

// ---------------- Add with button ----------------
addBtn.addEventListener("click", addTask);

// ---------------- Add with Enter key ----------------
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

// ---------------- Update counter ----------------
function updateCounter() {
  const total = document.querySelectorAll("#task-list li").length;
  const remaining = document.querySelectorAll("#task-list li:not(.completed)").length;
  const completed = total - remaining;

  counter.textContent = `${remaining} left | ${completed} done`;
}
