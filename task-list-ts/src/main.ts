interface Task {
  id: number
  title: string
  completed: boolean
createdAt: Date
}


// ─── State ────────────────────────────────────────────────────────────────────

let tasks: Task[] = [];
let nextId: number = 1;

// ─── DOM references ───────────────────────────────────────────────────────────

const form = document.getElementById('task-form')as HTMLFormElement;;
const input = document.getElementById('task-input')as HTMLInputElement;
const list = document.getElementById('task-list')as HTMLUListElement;
const emptyMessage = document.getElementById('empty-message')as HTMLParagraphElement;

// ─── Functions ────────────────────────────────────────────────────────────────

function createTask(title: string): Task {
  return {
    id: nextId++,
    title: title,
    completed: false,
    createdAt: new Date()
  };
}

function addTask(title: string): void {
  const task = createTask(title);
  tasks.push(task);
  render();
}

function deleteTask(id: number): void {
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });
  render();
}

function toggleTask(id: number): void {
  tasks = tasks.map(function (task) {
    if (task.id === id) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });
  render();
}

function getStatusLabel(completed: boolean): string {
  if (completed) {
    return 'Done';
  }
  return 'Pending';
}

function renderTask(task: Task): HTMLLIElement {
  const li = document.createElement('li');
  if (task.completed) {
    li.classList.add('completed');
  }

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  checkbox.addEventListener('change', function () {
    toggleTask(task.id);
  });

  const span = document.createElement('span');
  span.textContent = task.title;

  const status = document.createElement('small');
  status.textContent = getStatusLabel(task.completed);

  
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', function () {
    deleteTask(task.id);
  });

  const date = document.createElement('small');
    date.textContent = task.createdAt.toLocaleDateString()

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(status);
  li.appendChild(deleteBtn);
  li.appendChild(date);

  return li;
}

function render():void {
  list.innerHTML = '';

  if (tasks.length === 0) {
    emptyMessage.style.display = 'block';
    return;
  }

  emptyMessage.style.display = 'none';
  tasks.forEach(function (task) {
    const li = renderTask(task);
    list.appendChild(li);
  });
}

// ─── Event listeners ──────────────────────────────────────────────────────────

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const title = input.value.trim();
  if (title) {
    addTask(title);
    input.value = '';
  }
});

// ─── Init ─────────────────────────────────────────────────────────────────────

render();
