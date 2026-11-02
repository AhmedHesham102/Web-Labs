"use strict";
let tasks = [];
let nextId = 1;
let filter = "all";
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const count = document.getElementById("count");
const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");
function addTask() {
    const text = taskInput.value.trim();
    if (text === "")
        return;
    tasks.push({ id: nextId++, text: text, completed: false });
    taskInput.value = "";
    showTasks();
}
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    showTasks();
}
function toggleTask(id) {
    const task = tasks.find(task => task.id === id);
    if (task)
        task.completed = !task.completed;
    showTasks();
}
function editTask(task, label) {
    const editInput = document.createElement("input");
    editInput.className = "edit-input";
    editInput.value = task.text;
    label.replaceWith(editInput);
    editInput.focus();
    function saveEdit() {
        const newText = editInput.value.trim();
        if (newText !== "")
            task.text = newText;
        showTasks();
    }
    editInput.addEventListener("keydown", event => {
        if (event.key === "Enter")
            saveEdit();
    });
    editInput.addEventListener("blur", saveEdit);
}
function changeFilter(value) {
    filter = value;
    showTasks();
}
function showTasks() {
    taskList.innerHTML = "";
    let visibleTasks = tasks;
    if (filter === "active")
        visibleTasks = tasks.filter(task => !task.completed);
    if (filter === "completed")
        visibleTasks = tasks.filter(task => task.completed);
    visibleTasks.forEach(task => {
        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.addEventListener("change", () => toggleTask(task.id));
        const label = document.createElement("span");
        label.className = task.completed ? "task-text done" : "task-text";
        label.textContent = task.text;
        label.addEventListener("dblclick", () => editTask(task, label));
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "×";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", () => deleteTask(task.id));
        li.append(checkbox, label, deleteBtn);
        taskList.appendChild(li);
    });
    const left = tasks.filter(task => !task.completed).length;
    count.textContent = `${left} items left`;
    allBtn.classList.toggle("selected", filter === "all");
    activeBtn.classList.toggle("selected", filter === "active");
    completedBtn.classList.toggle("selected", filter === "completed");
}
document.getElementById("addBtn").addEventListener("click", addTask);
taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter")
        addTask();
});
allBtn.addEventListener("click", () => changeFilter("all"));
activeBtn.addEventListener("click", () => changeFilter("active"));
completedBtn.addEventListener("click", () => changeFilter("completed"));
document.getElementById("clearCompletedBtn").addEventListener("click", () => {
    tasks = tasks.filter(task => !task.completed);
    showTasks();
});
document.getElementById("clearAllBtn").addEventListener("click", () => {
    tasks = [];
    showTasks();
});
showTasks();
