const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}">
                ${task.text}
            </span>
            <div>
                <button class="complete">✓</button>
                <button class="edit">Edit</button>
                <button class="delete">Delete</button>
            </div>
        `;

        li.querySelector(".complete").addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks(filter);
        });

        li.querySelector(".edit").addEventListener("click", () => {
            let newText = prompt("Edit Task", task.text);
            if (newText) {
                task.text = newText;
                saveTasks();
                renderTasks(filter);
            }
        });

        li.querySelector(".delete").addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks(filter);
        });

        taskList.appendChild(li);
    });
}

addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();

    if (text !== "") {
        tasks.push({
            text: text,
            completed: false
        });

        saveTasks();
        renderTasks();
        taskInput.value = "";
    }
});

function filterTasks(type) {
    renderTasks(type);
}

renderTasks();