const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const deleteAllBtn = document.getElementById("delete-all");
const filterBtn = document.getElementById("filter-btn");
const filterOptions = document.getElementById("filter-options");
const filterType = document.getElementById("filter-type");
const filterTask = document.getElementById("filter-task");
const filterDate = document.getElementById("filter-date");
const filterStatus = document.getElementById("filter-status");
const applyFilterBtn = document.getElementById("apply-filter");

let todos = [];

// Add todo
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const task = todoInput.value.trim();
  const date = dateInput.value;

  if (!task || !date) {
    alert("Please enter task and date!");
    return;
  }

  const todo = {
    id: Date.now(),
    task,
    date,
    status: "Pending"
  };

  todos.push(todo);
  renderTodos(todos);

  form.reset();
});

// Delete todo
function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  renderTodos(todos);
}

// Toggle status
function toggleStatus(id) {
  todos = todos.map(todo =>
    todo.id === id
      ? { ...todo, status: todo.status === "Pending" ? "Done" : "Pending" }
      : todo
  );
  renderTodos(todos);
}

// Delete all
deleteAllBtn.addEventListener("click", () => {
  todos = [];
  renderTodos(todos);
});


// Tampilkan/Hide pilihan filter
filterBtn.addEventListener("click", () => {
  filterOptions.style.display =
    filterOptions.style.display === "none" ? "flex" : "none";
});

// Ubah input sesuai pilihan filter
filterType.addEventListener("change", () => {
  filterTask.style.display = "none";
  filterDate.style.display = "none";
  filterStatus.style.display = "none";

  if (filterType.value === "task") filterTask.style.display = "block";
  if (filterType.value === "date") filterDate.style.display = "block";
  if (filterType.value === "status") filterStatus.style.display = "block";
});

// Terapkan filter
applyFilterBtn.addEventListener("click", () => {
  let filtered = todos;

  if (filterType.value === "task") {
    const keyword = filterTask.value.toLowerCase();
    filtered = todos.filter(todo => todo.task.toLowerCase().includes(keyword));
  }

  if (filterType.value === "date") {
    filtered = todos.filter(todo => todo.date === filterDate.value);
  }

  if (filterType.value === "status") {
    if (filterStatus.value) {
      filtered = todos.filter(todo => todo.status === filterStatus.value);
    }
  }

  renderTodos(filtered);
});

// Render todos
function renderTodos(list) {
  todoList.innerHTML = "";

  if (list.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td colspan="4" class="empty">No task found</td>`;
    todoList.appendChild(tr);
    return;
  }

  list.forEach(todo => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date}</td>
      <td>${todo.status}</td>
      <td>
        <button class="status-btn" onclick="toggleStatus(${todo.id})">
          ${todo.status === "Pending" ? "Mark Done" : "Mark Pending"}
        </button>
        <button class="delete-btn" onclick="deleteTodo(${todo.id})">Delete</button>
      </td>
    `;
    todoList.appendChild(tr);
  });
}
