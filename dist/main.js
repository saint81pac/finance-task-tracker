"use strict";
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
const form = document.getElementById("task-form");
const titleInput = document.getElementById("task-title");
const amountInput = document.getElementById("task-amount");
const typeInput = document.getElementById("task-type");
const list = document.getElementById("task-list");
const totalPending = document.getElementById("total-pending");
const totalDone = document.getElementById("total-done");
function saveAndRender() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    list.innerHTML = "";
    let pending = 0;
    let doneTotal = 0;
    tasks.forEach((task) => {
        if (task.done)
            doneTotal += task.amount;
        else
            pending += task.amount;
        const li = document.createElement("li");
        li.className = task.done ? "done" : "";
        li.innerHTML = `
      <span><input type="checkbox" ${task.done ? "checked" : ""}> ${task.title} - ₦${task.amount} (${task.type})</span>
      <button class="delete-btn">Delete</button>
    `;
        const checkbox = li.querySelector("input");
        checkbox.onchange = () => {
            task.done = checkbox.checked;
            saveAndRender();
        };
        const delBtn = li.querySelector(".delete-btn");
        delBtn.addEventListener("click", () => {
            tasks = tasks.filter((t) => t.id !== task.id);
            saveAndRender();
        });
        list.appendChild(li);
    });
    totalPending.textContent = "₦" + pending.toLocaleString();
    totalDone.textContent = "₦" + doneTotal.toLocaleString();
}
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const newTask = {
        id: Date.now(),
        title: titleInput.value,
        amount: Number(amountInput.value),
        type: typeInput.value,
        done: false,
    };
    tasks.push(newTask);
    titleInput.value = "";
    amountInput.value = "";
    saveAndRender();
});
saveAndRender();
