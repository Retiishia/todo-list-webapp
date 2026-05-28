const input = document.getElementById("input");
const button = document.getElementById("add");
const list = document.getElementById("list");
const clear = document.getElementById("clear");
const showAll = document.getElementById("show-all");
const showActive = document.getElementById("show-active");
const showCompleted = document.getElementById("show-completed");
const stats = document.getElementById("statistics")
const timeInput = document.getElementById("time-input");
const themeToggle = document.getElementById("theme-toggle");

let todos = [];
let currentFilter = "active";


function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
  const data = localStorage.getItem("todos");

  if (data) {
    todos = JSON.parse(data);
  }
  loadFilter();

  renderTodos();
  updateStats();
  
}

loadTodos();

function renderTodos() {
  list.innerHTML = "";

  let filteredTodos = todos;
  updateFilterButtons();

  if (currentFilter === "active") {
    filteredTodos = todos.filter((todo) => !todo.done);
  } else if (currentFilter === "completed") {
    filteredTodos = todos.filter((todo) => todo.done);
  }
  
  if (filteredTodos.length === 0) {

    const emptyMessage = document.createElement("p");
    
    if (currentFilter === "all") {
      emptyMessage.classList.add("empty-message");
    } else if (currentFilter === "active") {
      emptyMessage.textContent = "All caught up! No active todos! 🎉";
    } else if (currentFilter === "completed") {
      emptyMessage.textContent = "No completed todos! Keep going! 💪";
    }
      list.appendChild(emptyMessage);
      return;
    }

  filteredTodos.forEach((todo) => {

    const realIndex = todos.indexOf(todo);
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = todo.text;
    span.classList.add("todo-text");

    if (todo.done) {
      span.classList.add("done");
    }
    
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add("action-button")
    deleteBtn.classList.add("delete-btn");
    
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.classList.add("action-button")
    
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    
    const time = document.createElement("span");
    time.textContent = todo.time;
    time.classList.add("time-text");
    
    // ✅ Checkbox Toggle
    checkbox.addEventListener("change", () => {
      toggleTodo(realIndex);
    });

    // ❌ Delete
    deleteBtn.addEventListener("click", () => {
      deleteTodo(realIndex);
    });

    // ✏️ Edit Text
    editBtn.addEventListener("click", () => {
      editTodo(realIndex);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(time);
    li.appendChild(deleteBtn);
    li.appendChild(editBtn);

    list.appendChild(li);
  });
}

function updateStats() {
  const totalTodos = todos.length;

  const completedTodos = todos.filter((todo) => todo.done).length;
  const activeTodos = totalTodos - completedTodos;

  stats.textContent = `${activeTodos} Active | ${completedTodos} Completed`;
}
function updateTodos() {
  saveTodos();
  renderTodos();
  updateStats();
}

function addTodo() {
  const value = input.value.trim();

  if (value === "") return;

  todos.push({
    text: value,
    done: false,
    time: timeInput.value
  });

  updateTodos();

  input.value = "";
  timeInput.value = "";
}

function handleKeyUp(event) {
  if (event.key === "Enter") {
    addTodo();
  }
}

function toggleTodo(index) {
  todos[index].done = !todos[index].done;

  updateTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);

  updateTodos();
}

function editTodo(index) {
  const newText = prompt("Edit your ToDo: ");
  if (newText === null) return;

  const trimmedText = newText.trim();
  if (trimmedText === "") return;

  todos[index].text = trimmedText;

  updateTodos();
}

function updateFilterButtons() {
  const buttons = [showAll, showActive, showCompleted];

  buttons.forEach((button) => {
    if (button.id === currentFilter) {
      button.classList.add("active-filter");
    } else {
      button.classList.remove("active-filter");
    }
  });
}

function saveFilter() {
  localStorage.setItem("filter", currentFilter);
}


function loadFilter() {
  const savedFilter = localStorage.getItem("filter");
  if (savedFilter) {
    currentFilter = savedFilter;
  }
}

// Load Theme from Local Storage Dark Mode or Light Mode
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "☀️ Light Mode";
}
// Button Event Listener for Theme Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});
  

//Event Listener
// Much More Cleaner and Readable Using Separated Functions
button.addEventListener("click", addTodo);

input.addEventListener("keyup", handleKeyUp);

clear.addEventListener("click", () => {
  todos = [];
  updateTodos();
});

showAll.addEventListener("click", () => {
  currentFilter = "all";
  saveFilter();
  renderTodos();
});

showActive.addEventListener("click", () => {
  currentFilter = "active";
  saveFilter();
  renderTodos();
});

showCompleted.addEventListener("click", () => {
  currentFilter = "completed";
  saveFilter();
  renderTodos();
});
