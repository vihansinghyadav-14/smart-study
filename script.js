/* =========================================================
   StudyMate — Smart Student Planner
   Phase 4: Core JavaScript — Data Model, LocalStorage & Task Creation
   ========================================================= */

const TASKS_STORAGE_KEY = 'studentTasks';
const THEME_STORAGE_KEY = 'studentTheme';

let tasks = loadTasks();
let currentFilter = 'all';
let lastGeneratedId = 0;

// DOM Elements
const themeToggleBtn = document.getElementById('themeToggle');
const sidebarNavEl = document.querySelector('.sidebar-nav');
const navLinks = document.querySelectorAll('.nav-link');
const greetingMessageEl = document.getElementById('greetingMessage');
const currentDateEl = document.getElementById('currentDate');
const totalTasksCountEl = document.getElementById('totalTasksCount');
const completedTasksCountEl = document.getElementById('completedTasksCount');
const pendingTasksCountEl = document.getElementById('pendingTasksCount');
const progressPercentageEl = document.getElementById('progressPercentage');
const progressBarFillEl = document.getElementById('progressBarFill');
const progressBarTrackEl = progressBarFillEl.parentElement;
const filterGroupEl = document.querySelector('.filter-group');
const emptyStateTextEl = document.querySelector('.empty-state-text');
const taskForm = document.getElementById('taskForm');
const taskTitleInput = document.getElementById('taskTitle');
const taskTypeSelect = document.getElementById('taskType');
const taskDateInput = document.getElementById('taskDate');
const formFeedback = document.getElementById('formFeedback');
const taskListEl = document.getElementById('taskList');
const emptyStateEl = document.getElementById('emptyState');

/**
 * Generate a unique numeric task ID even if called multiple times in the same millisecond.
 */
function generateTaskId() {
  const now = Date.now();
  lastGeneratedId = now > lastGeneratedId ? now : lastGeneratedId + 1;
  return lastGeneratedId;
}

/**
 * Safely load tasks from LocalStorage, falling back to [] if missing or corrupted.
 */
function loadTasks() {
  try {
    const raw = localStorage.getItem(TASKS_STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item) =>
        item &&
        typeof item === 'object' &&
        typeof item.id === 'number' &&
        typeof item.title === 'string' &&
        item.title.trim().length > 0 &&
        typeof item.type === 'string' &&
        typeof item.date === 'string' &&
        typeof item.completed === 'boolean'
    );
  } catch (error) {
    return [];
  }
}

/**
 * Save current tasks array to LocalStorage.
 */
function saveTasks() {
  try {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    showFormFeedback('Unable to save tasks to browser storage.', 'error');
  }
}

/**
 * Format YYYY-MM-DD date string into a readable display format (e.g., Dec 20, 2026).
 */
function formatDate(dateString) {
  if (!dateString || typeof dateString !== 'string') return 'No due date';

  const parts = dateString.split('-');
  if (parts.length !== 3) return dateString;

  const year = Number(parts[0]);
  const month = Number(parts[1]) - 1;
  const day = Number(parts[2]);
  const dateObj = new Date(year, month, day);

  if (Number.isNaN(dateObj.getTime())) return dateString;

  return dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Display validation or status feedback under the task form.
 */
function showFormFeedback(message, type = 'error') {
  formFeedback.textContent = message;
  formFeedback.className = 'form-feedback';
  if (message) {
    formFeedback.classList.add(
      type === 'success' ? 'form-feedback--success' : 'form-feedback--error'
    );
  }
}

/**
 * Set dynamic time-based greeting and formatted current date in the header.
 */
function updateHeader() {
  const now = new Date();
  const hour = now.getHours();

  let greeting = 'Good Evening, Student!';
  if (hour < 12) {
    greeting = 'Good Morning, Student!';
  } else if (hour < 17) {
    greeting = 'Good Afternoon, Student!';
  }

  greetingMessageEl.textContent = greeting;
  currentDateEl.textContent = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  currentDateEl.setAttribute('datetime', now.toISOString().split('T')[0]);
}

/**
 * Return tasks matching the active filter.
 */
function getFilteredTasks() {
  if (currentFilter === 'pending') {
    return tasks.filter((task) => !task.completed);
  }
  if (currentFilter === 'completed') {
    return tasks.filter((task) => task.completed);
  }
  return tasks;
}

/**
 * Render tasks safely using DOM creation and textContent (XSS-safe).
 */
function displayTasks() {
  const filteredTasks = getFilteredTasks();
  taskListEl.textContent = '';

  if (filteredTasks.length === 0) {
    if (tasks.length === 0) {
      emptyStateTextEl.textContent =
        'No tasks yet. Add your first study task above to get started!';
    } else if (currentFilter === 'pending') {
      emptyStateTextEl.textContent = 'Great job! You have no pending tasks.';
    } else if (currentFilter === 'completed') {
      emptyStateTextEl.textContent = 'No completed tasks yet. Keep going!';
    }
    emptyStateEl.classList.remove('hidden');
    return;
  }

  emptyStateEl.classList.add('hidden');

  const fragment = document.createDocumentFragment();

  filteredTasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = task.completed ? 'task-item task-item--completed' : 'task-item';
    li.dataset.id = String(task.id);

    const infoDiv = document.createElement('div');
    infoDiv.className = 'task-info';

    const titleEl = document.createElement('span');
    titleEl.className = 'task-title';
    titleEl.textContent = task.title;

    const metaDiv = document.createElement('div');
    metaDiv.className = 'task-meta';

    const categorySpan = document.createElement('span');
    categorySpan.className = 'task-category';
    categorySpan.textContent = task.type;

    const dateSpan = document.createElement('span');
    dateSpan.className = 'task-date';
    dateSpan.textContent = `Due: ${formatDate(task.date)}`;

    metaDiv.append(categorySpan, dateSpan);
    infoDiv.append(titleEl, metaDiv);

    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'task-actions';

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = task.completed ? 'btn btn-undo' : 'btn btn-complete';
    toggleBtn.dataset.action = 'toggle';
    toggleBtn.textContent = task.completed ? 'Undo' : 'Complete';

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn btn-delete';
    deleteBtn.dataset.action = 'delete';
    deleteBtn.textContent = 'Delete';

    actionsDiv.append(toggleBtn, deleteBtn);
    li.append(infoDiv, actionsDiv);
    fragment.appendChild(li);
  });

  taskListEl.appendChild(fragment);
}

/**
 * Validate form inputs and create a new task.
 */
function handleTaskFormSubmit(event) {
  event.preventDefault();

  const title = taskTitleInput.value.trim();
  const type = taskTypeSelect.value;
  const date = taskDateInput.value;

  if (!title) {
    showFormFeedback('Please enter a task name.', 'error');
    taskTitleInput.focus();
    return;
  }

  if (!date) {
    showFormFeedback('Please select a due date.', 'error');
    taskDateInput.focus();
    return;
  }

  const newTask = {
    id: generateTaskId(),
    title,
    type,
    date,
    completed: false,
  };

  tasks.unshift(newTask);
  saveTasks();
  taskForm.reset();
  showFormFeedback('Task added successfully!', 'success');
  updateApp();
}

/**
 * Calculate and update dashboard statistics and progress bar.
 */
function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  totalTasksCountEl.textContent = String(total);
  completedTasksCountEl.textContent = String(completed);
  pendingTasksCountEl.textContent = String(pending);
  progressPercentageEl.textContent = `${percentage}%`;
  progressBarFillEl.style.width = `${percentage}%`;
  progressBarTrackEl.setAttribute('aria-valuenow', String(percentage));
}

/**
 * Refresh both the task list and dashboard statistics.
 */
function updateApp() {
  displayTasks();
  updateStats();
}

/**
 * Handle task Complete/Undo and Delete actions via event delegation.
 */
function handleTaskAction(event) {
  const actionBtn = event.target.closest('button[data-action]');
  if (!actionBtn) return;

  const taskItem = actionBtn.closest('.task-item');
  if (!taskItem) return;

  const taskId = Number(taskItem.dataset.id);
  const action = actionBtn.dataset.action;

  if (action === 'toggle') {
    tasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    updateApp();
  } else if (action === 'delete') {
    tasks = tasks.filter((task) => task.id !== taskId);
    saveTasks();
    updateApp();
  }
}

/**
 * Handle filter button clicks.
 */
function handleFilterClick(event) {
  const filterBtn = event.target.closest('.filter-btn');
  if (!filterBtn) return;

  const selectedFilter = filterBtn.dataset.filter;
  if (!selectedFilter || selectedFilter === currentFilter) return;

  currentFilter = selectedFilter;

  filterGroupEl.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.classList.toggle('active', btn === filterBtn);
  });

  displayTasks();
}

/**
 * Apply light or dark theme to the document and update toggle button state.
 */
function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark-mode', isDark);
  themeToggleBtn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  themeToggleBtn.setAttribute('aria-pressed', String(isDark));
}

/**
 * Restore saved theme preference from LocalStorage on load.
 */
function loadTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
  } catch (error) {
    applyTheme('light');
  }
}

/**
 * Toggle between light and dark mode and persist preference.
 */
function handleThemeToggle() {
  const isCurrentlyDark = document.body.classList.contains('dark-mode');
  const nextTheme = isCurrentlyDark ? 'light' : 'dark';
  applyTheme(nextTheme);

  try {
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch (error) {
    // Ignore storage errors in restricted browsing modes
  }
}

/**
 * Handle sidebar navigation clicks with smooth scroll and active link highlight.
 */
function handleNavClick(event) {
  const link = event.target.closest('.nav-link');
  if (!link) return;

  event.preventDefault();

  navLinks.forEach((item) => {
    item.classList.toggle('active', item === link);
  });

  const targetId = link.dataset.section;
  const targetSection = targetId ? document.getElementById(targetId) : null;

  if (targetSection) {
    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (targetId === 'add-task') {
      taskTitleInput.focus({ preventScroll: true });
    }
  }
}

// Event Listeners
taskForm.addEventListener('submit', handleTaskFormSubmit);
taskListEl.addEventListener('click', handleTaskAction);
filterGroupEl.addEventListener('click', handleFilterClick);
themeToggleBtn.addEventListener('click', handleThemeToggle);
sidebarNavEl.addEventListener('click', handleNavClick);

// Initial Render
loadTheme();
updateHeader();
updateApp();

// Register Service Worker for PWA / Offline Support
if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      // Service worker registration failed or unsupported in current context
    });
  });
}
