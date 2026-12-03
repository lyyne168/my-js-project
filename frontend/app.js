const API = 'http://localhost:3000/api/tasks';

const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const countText = document.getElementById('count');

const updateCount = () => {
  const total = todoList.children.length;
  countText.textContent = `${total} ${total === 1 ? 'task' : 'tasks'}`;
};

// Build one <li> from a task object
const renderTodo = (task) => {
  const item = document.createElement('li');
  item.className = 'todo-item';

  const text = document.createElement('span');
  text.className = 'todo-text';
  text.textContent = task.title;
  text.style.textDecoration = task.done ? 'line-through' : 'none';
  text.style.cursor = 'pointer';

  // UPDATE: click the text to mark done / not done
  text.addEventListener('click', async () => {
    const res = await fetch(`${API}/${task._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done: !task.done }),
    });
    const updated = await res.json();
    task.done = updated.done;
    text.style.textDecoration = task.done ? 'line-through' : 'none';
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = '✕';

  // DELETE
  deleteBtn.addEventListener('click', async () => {
    await fetch(`${API}/${task._id}`, { method: 'DELETE' });
    item.remove();
    updateCount();
  });

  item.appendChild(text);
  item.appendChild(deleteBtn);
  todoList.appendChild(item);
};

// READ
const loadTodos = async () => {
  const res = await fetch(API);
  const tasks = await res.json();
  todoList.innerHTML = '';
  tasks.forEach(renderTodo);
  updateCount();
};

// CREATE
const addTodo = async () => {
  const value = todoInput.value.trim();
  if (value === '') {
    alert('Please type a task first');
    return;
  }

  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: value }),
  });
  const task = await res.json();

  renderTodo(task);
  todoInput.value = '';
  updateCount();
};

addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTodo();
});

loadTodos();