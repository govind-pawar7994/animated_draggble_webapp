let todo = document.getElementById("todo");
let done = document.getElementById("done");
let progress = document.getElementById("progress");

const col = [todo, progress, done];
let dragElement = null;


// SAVE TO LOCAL STORAGE

function saveTasks() {
    const data = {
        todo: todo.innerHTML,
        progress: progress.innerHTML,
        done: done.innerHTML
    };
    localStorage.setItem("tasksData", JSON.stringify(data));
}

// LOAD FROM LOCAL STORAGE

function loadTasks() {
    const saved = localStorage.getItem("tasksData");
    if (!saved) return;

    const data = JSON.parse(saved);

    todo.innerHTML = data.todo;
    progress.innerHTML = data.progress;
    done.innerHTML = data.done;

    // re-attach drag events again (after loading)
    document.querySelectorAll(".task").forEach((task) => {
        task.setAttribute("draggable", "true");
        task.addEventListener("dragstart", () => {
            dragElement = task;
        });

        // Delete button after loading
        task.querySelector("button").addEventListener("click", () => {
            task.remove();
            updateCounts();
            saveTasks();
        });
    });
}


// Update Counts

function updateCounts() {
    col.forEach((con) => {
        const tasks = con.querySelectorAll(".task");
        const count = con.querySelector(".right");
        count.innerText = tasks.length;
    });
}

// Dragging

document.querySelectorAll(".task").forEach((task) => {
    task.addEventListener("dragstart", () => {
        dragElement = task;
    });
});

// Drop Column Logic

function allowdrop(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
    });

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    column.addEventListener("drop", (e) => {
        e.preventDefault();
        column.appendChild(dragElement);
        column.classList.remove("hover-over");

        updateCounts();
        saveTasks(); // SAVE
    });
}

allowdrop(todo);
allowdrop(done);
allowdrop(progress);


// Modal add task

const toggleModal = document.getElementById("toggle-modal");
const modalBg = document.querySelector(".modal .bg");
const modal = document.querySelector(".modal");
const addTaskBtn = document.getElementById("add-new-task");

toggleModal.addEventListener("click", () => modal.classList.add("active"));
modalBg.addEventListener("click", () => modal.classList.remove("active"));

addTaskBtn.addEventListener("click", () => {
    const taskTitle = document.querySelector("#task-title-input").value;
    const taskDesc = document.querySelector("#task-discription").value;

    const div = document.createElement("div");
    div.setAttribute("draggable", "true");
    div.classList.add("task");
    div.innerHTML = `
        <h2>${taskTitle}</h2>
        <p>${taskDesc}</p>
        <button>Delete</button>
    `;

    // drag event
    div.addEventListener("dragstart", () => {
        dragElement = div;
    });

    // delete button
    div.querySelector("button").addEventListener("click", () => {
        div.remove();
        updateCounts();
        saveTasks();
    });

    todo.appendChild(div);
    modal.classList.remove("active");

    updateCounts();
    saveTasks(); // SAVE

    document.querySelector("#task-title-input").value = "";
    document.querySelector("#task-discription").value = "";
});


// LOAD TASKS ON PAGE START

loadTasks();
updateCounts();

