const STORAGE_KEY = 'todo-list-items';
const THEME_STORAGE_KEY = 'todo-list-theme';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const remainingCount = document.getElementById('remaining-count');
const clearCompletedButton = document.getElementById('clear-completed');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const themeLabel = document.getElementById('theme-label');
const filterButtons = document.querySelectorAll('.filter-button');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

let todos = loadTodos();
let currentFilter = 'all';
let selectedTheme = localStorage.getItem(THEME_STORAGE_KEY);

if (selectedTheme !== 'light' && selectedTheme !== 'dark') {
  selectedTheme = null;
}

// 依使用者選擇或作業系統設定套用佈景主題。
function applyTheme() {
  const theme = selectedTheme || (systemTheme.matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
  const isDark = theme === 'dark';

  themeIcon.textContent = isDark ? '☀️' : '🌙';
  themeLabel.textContent = isDark ? '淺色模式' : '深色模式';
  themeToggle.setAttribute('aria-pressed', String(isDark));
}

// 從瀏覽器儲存空間讀取待辦事項。
function loadTodos() {
  try {
    const savedTodos = localStorage.getItem(STORAGE_KEY);
    const parsedTodos = savedTodos ? JSON.parse(savedTodos) : [];

    if (!Array.isArray(parsedTodos)) {
      return [];
    }

    return parsedTodos.filter((todo) =>
      todo &&
      typeof todo.id === 'string' &&
      typeof todo.text === 'string' &&
      typeof todo.completed === 'boolean'
    );
  } catch (error) {
    console.warn('讀取待辦事項失敗，將以空清單開始。', error);
    return [];
  }
}

// 將目前的待辦事項存回瀏覽器。
function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// 依目前資料更新待辦清單、空狀態提示與未完成數量。
function render() {
  list.replaceChildren();

  const filteredTodos = todos.filter((todo) => {
    if (currentFilter === 'active') {
      return !todo.completed;
    }

    if (currentFilter === 'completed') {
      return todo.completed;
    }

    return true;
  });

  filteredTodos.forEach((todo) => {
    const item = document.createElement('li');
    item.className = todo.completed ? 'todo-item completed' : 'todo-item';
    item.dataset.id = todo.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.setAttribute('aria-label', `標記「${todo.text}」為完成`);

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'btn-delete';
    deleteButton.type = 'button';
    deleteButton.textContent = '刪除';
    deleteButton.setAttribute('aria-label', `刪除「${todo.text}」`);

    item.append(checkbox, text, deleteButton);
    list.append(item);
  });

  emptyState.hidden = filteredTodos.length > 0;
  if (currentFilter === 'active') {
    emptyState.textContent = '沒有未完成的待辦事項。';
  } else if (currentFilter === 'completed') {
    emptyState.textContent = '目前沒有符合「已完成」篩選的事項；清單資料並未刪除，切換至「全部」即可查看所有項目。';
  } else {
    emptyState.textContent = '還沒有任何待辦事項，新增一個吧！';
  }

  remainingCount.textContent = `未完成:${todos.filter((todo) => !todo.completed).length} 項`;
  const hasCompletedTodos = todos.some((todo) => todo.completed);
  clearCompletedButton.disabled = !hasCompletedTodos;
}

// 切換佈景主題並記住使用者的選擇。
themeToggle.addEventListener('click', () => {
  selectedTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_STORAGE_KEY, selectedTheme);
  applyTheme();
});

// 沒有手動選擇佈景主題時，作業系統設定變更會即時生效。
systemTheme.addEventListener('change', () => {
  if (!selectedTheme) {
    applyTheme();
  }
});

// 切換目前顯示的待辦事項篩選條件。
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isSelected = filterButton === button;
      filterButton.classList.toggle('active', isSelected);
      filterButton.setAttribute('aria-pressed', String(isSelected));
    });

    render();
  });
});

// 新增表單送出時建立一筆待辦事項。
form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    return;
  }

  todos.push({
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    text,
    completed: false,
  });

  saveTodos();
  render();
  form.reset();
  input.focus();
});

// 確認後一次刪除所有已完成的待辦事項。
clearCompletedButton.addEventListener('click', () => {
  const completedCount = todos.filter((todo) => todo.completed).length;
  if (completedCount === 0) {
    return;
  }

  if (!window.confirm(`確定要清除 ${completedCount} 個已完成的待辦事項嗎？`)) {
    return;
  }

  todos = todos.filter((todo) => !todo.completed);
  saveTodos();
  render();
});

// 以事件委派處理待辦事項的勾選與刪除。
list.addEventListener('click', (event) => {
  const item = event.target.closest('.todo-item');
  if (!item) {
    return;
  }

  const todo = todos.find((entry) => entry.id === item.dataset.id);
  if (!todo) {
    return;
  }

  if (event.target.matches('input[type="checkbox"]')) {
    todo.completed = event.target.checked;
  } else if (event.target.matches('.btn-delete')) {
    todos = todos.filter((entry) => entry.id !== todo.id);
  } else {
    return;
  }

  saveTodos();
  render();
});

applyTheme();
render();
