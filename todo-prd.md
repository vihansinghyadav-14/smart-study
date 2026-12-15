# Smart Student Planner (StudyMate) — Phase-Wise Build Prompts (`todo-prd.md`)

This document breaks down the **Smart Student Planner** project (from `doc-prd.md`, `design-prd.md`, and `tech-prd.md`) into **7 sequential phases**.  
Copy and run **one prompt at a time** in order to build, style, and test the entire application step by step.

---

## Project Overview & Quick Reference
- **App Name:** Smart Student Planner (Logo: `StudyMate`)
- **Tech Stack:** HTML5, CSS3, Vanilla JavaScript (ES6+), Browser `localStorage`
- **Target Files:** `index.html`, `style.css`, `script.js`
- **LocalStorage Keys:** `studentTasks` (JSON array), `studentTheme` (`"light"` | `"dark"`)

---

## Phase 1: Project Setup & Semantic HTML Structure

### Checklist
- [ ] Create `index.html` with proper HTML5 boilerplate and meta viewport tag
- [ ] Build Sidebar (`StudyMate` logo, `Dashboard`, `My Tasks`, `Add Task`, `Dark Mode Toggle`)
- [ ] Build Dashboard Header (dynamic greeting, current date, dashboard title)
- [ ] Build 3 Statistics Cards (`Total Tasks`, `Completed Tasks`, `Pending Tasks`)
- [ ] Build Study Progress Section (heading, horizontal progress bar, completion percentage)
- [ ] Build Add Task Form (Task Name, Task Category: Homework/Assignment/Study/Exam, Due Date, Add Task button)
- [ ] Build Task List Section (Filter buttons: All / Pending / Completed, task list container, empty state message)
- [ ] Link `style.css` and `script.js`

### Prompt 1
```text
Read doc-prd.md, design-prd.md, and tech-prd.md in this workspace, then execute Phase 1:

Create `index.html` for the Smart Student Planner ("StudyMate") using semantic HTML5. Do not write CSS or JS yet—only link `style.css` in `<head>` and `script.js` (with `defer`) before `</body>`.

Include the following sections and elements with clean, descriptive IDs and classes:
1. Sidebar (`<aside>`):
   - App logo/brand: "StudyMate"
   - Navigation links: Dashboard, My Tasks, Add Task
   - Dark Mode Toggle button
2. Main Content (`<main>`):
   - Dashboard Header: Greeting message (e.g., "Good Morning, Student!"), current date placeholder, and dashboard title
   - Statistics Cards section: 3 cards for Total Tasks, Completed Tasks, and Pending Tasks (each with a label and a numeric value element)
   - Study Progress section: "Study Progress" heading, horizontal progress bar container + fill bar, and completion percentage text (`0%`)
   - Add Task section: A `<form>` with:
     - Task Name text input (required)
     - Task Category `<select>` with options: Homework, Assignment, Study, Exam
     - Due Date `<input type="date">` (required)
     - "Add Task" submit button
     - Feedback/error message container for form validation
   - My Tasks / Task List section:
     - Filter buttons: All Tasks, Pending Tasks, Completed Tasks
     - Task list container (`<ul>` or `<div>`)
     - Empty state message container when no tasks exist
```

---

## Phase 2: Design System, Styling & Desktop Layout

### Checklist
- [ ] Define CSS custom properties (colors, typography, radii, shadows)
- [ ] Style typography (`Arial` / `Inter`, sizes: `28px`, `20px`, `16px`, `14px`, `12px`)
- [ ] Style Desktop layout (240px left sidebar + flexible main content)
- [ ] Style Statistics Cards (3-column grid, `14px` radius, `20px–25px` padding, subtle shadow)
- [ ] Style Study Progress bar (`#22C55E` green fill, smooth width transition)
- [ ] Style Add Task form inputs (`8px` radius, clear focus state) & primary blue buttons (`#2563EB`)
- [ ] Style Task List items, category badges, completed state, and action buttons (Complete, Undo, Delete)

### Prompt 2
```text
Read design-prd.md and index.html, then execute Phase 2:

Create `style.css` implementing the complete design system and desktop layout (above 850px) for StudyMate:
1. CSS Variables & Color Palette:
   - Primary Blue: #2563EB, Dark Navy: #172554, Secondary Blue: #3B82F6
   - Light Background: #F4F6FB, White Surface: #FFFFFF
   - Status Colors: Success #22C55E, Warning #F59E0B, Danger #DC2626
   - Text Colors: Primary #222222, Secondary #777777
2. Typography:
   - Font family: 'Inter', Arial, sans-serif
   - Hierarchy: Page Heading 28px, Section Heading 20px, Card Heading 16px, Body Text 14px, Small Labels 12px
3. Desktop Layout (> 850px):
   - Fixed or sticky left Sidebar (width: 240px) with clean nav items and active/hover states
   - Main content area taking remaining space with consistent spacing
4. Components:
   - Cards: white background, 14px border-radius, subtle box-shadow, 20px–25px padding
   - Statistics: 3 equal columns with large numerical values
   - Progress Bar: horizontal track with #22C55E green fill bar and percentage label
   - Inputs & Select: 8px border-radius, comfortable padding, clear #2563EB focus outline/border
   - Buttons: rounded corners, comfortable click area, clear hover states, consistent #2563EB primary color, #22C55E for complete, #DC2626 for delete
   - Task Cards: clean row/card layout showing title, category badge, due date, Complete/Undo button, Delete button, and a clear visual distinction (e.g., strikethrough/muted opacity) for completed tasks
   - Empty state styling and validation feedback styling
```

---

## Phase 3: Responsive Design (Tablet & Mobile) + Dark Mode CSS

### Checklist
- [ ] Add Tablet media query (`600px` to `850px`): compact sidebar, responsive form layout
- [ ] Add Mobile media query (below `600px`): top navigation bar, stacked stats cards, single-column form, adaptive task cards
- [ ] Add Dark Mode CSS rules (`body.dark` or `[data-theme="dark"]`) using exact colors from `design-prd.md`

### Prompt 3
```text
Read design-prd.md and update `style.css` to execute Phase 3:

1. Responsive Design:
   - Tablet (600px to 850px): Make the sidebar compact, adjust grid/form layout so inputs and stats fit comfortably without horizontal overflow.
   - Mobile (below 600px): Convert the sidebar into a clean top navigation bar, stack the 3 Statistics Cards vertically (1 column), make the Add Task form single-column, and adapt task cards so title, category, due date, and action buttons wrap neatly on narrow screens.
2. Dark Mode Theme:
   - Implement dark mode styles (e.g., using `body.dark-mode`) with these exact colors from design-prd.md:
     - Background: #0F172A
     - Cards / Surfaces: #1E293B
     - Task Cards: #334155
     - Primary Text: #FFFFFF
     - Secondary Text: #CBD5E1
   - Ensure inputs, borders, buttons, sidebar, and progress bar track remain high-contrast and visually consistent in dark mode.
```

---

## Phase 4: Core JavaScript — Data Model, LocalStorage & Task Creation

### Checklist
- [ ] Initialize state from `localStorage` key `studentTasks` with safe `try/catch` JSON parsing
- [ ] Implement `saveTasks()` to persist tasks to `localStorage`
- [ ] Implement `formatDate(dateString)` for readable due dates
- [ ] Implement Task Form Handler (validate non-empty title and required due date, generate unique `id`, create task object `{ id, title, type, date, completed: false }`)
- [ ] Implement `displayTasks()` using `textContent` (no `innerHTML` for user input) and show empty state when needed

### Prompt 4
```text
Read tech-prd.md, doc-prd.md, and index.html, then execute Phase 4:

Create `script.js` with the core task state, LocalStorage persistence, and task creation/rendering:
1. Data Model & Storage:
   - Use LocalStorage key `studentTasks`.
   - Load tasks safely on startup using `try/catch` so invalid or corrupted LocalStorage data falls back to an empty array `[]` without crashing.
   - Each task object must match: `{ id: Number (e.g., Date.now()), title: String, type: String, date: String, completed: Boolean }`.
   - Implement `saveTasks()` to save the tasks array as JSON in `localStorage`.
2. Helpers & Rendering:
   - Implement `formatDate(dateString)` to format `YYYY-MM-DD` dates into a clean, student-friendly display format.
   - Implement `displayTasks()` to render tasks into the task list container and toggle the empty state when there are no matching tasks.
   - Security requirement: Use `document.createElement` and `textContent` for user-provided task titles and values—never insert untrusted user input via `innerHTML`.
3. Task Form Handler:
   - Handle form submission: trim title, validate that title is not empty and due date is provided (show clear inline feedback if invalid).
   - Add the new task, save via `saveTasks()`, reset the form, and re-render the list.
```

---

## Phase 5: Task Actions, Filtering, Live Stats & Header

### Checklist
- [ ] Implement Task Action Handler using event delegation (Complete, Undo, Delete)
- [ ] Implement Task Filtering (`All`, `Pending`, `Completed`) with active filter button state
- [ ] Implement `updateStats()` (Total, Completed, Pending counts + Progress bar width & percentage)
- [ ] Implement `updateApp()` to coordinate `displayTasks()` and `updateStats()`
- [ ] Set dynamic greeting ("Good Morning/Afternoon/Evening, Student!") and formatted current date in the Dashboard Header

### Prompt 5
```text
Read tech-prd.md and doc-prd.md, then execute Phase 5 in `script.js`:

1. Dynamic Dashboard Header:
   - Display a time-appropriate greeting ("Good Morning, Student!", "Good Afternoon, Student!", or "Good Evening, Student!") and the current formatted date in the header.
2. Task Action Handler (Event Delegation):
   - Attach a single click listener on the task list container (event delegation) to handle:
     - Complete / Undo button: toggle `task.completed` (`true` <-> `false`), save, and update the UI.
     - Delete button: remove the task by `id`, save, and update the UI.
3. Task Filtering:
   - Track the active filter (`all`, `pending`, `completed`).
   - Clicking a filter button updates the active button style and re-renders the filtered task list (with an appropriate empty state message if a filter has 0 tasks).
4. Statistics & Progress (`updateStats()` & `updateApp()`):
   - Implement `updateStats()` to calculate and display Total Tasks, Completed Tasks, Pending Tasks, and completion percentage (`0%` when total is 0, rounded percentage otherwise), and update the green progress bar width.
   - Implement `updateApp()` to call `displayTasks()` and `updateStats()` whenever tasks or filters change, and call it on initial page load.
```

---

## Phase 6: Dark Mode Toggle & Sidebar Navigation

### Checklist
- [ ] Persist theme preference in `localStorage` under key `studentTheme` (`"light"` | `"dark"`)
- [ ] Restore saved theme immediately on page load
- [ ] Wire Dark Mode Toggle button with updated label/icon text
- [ ] Wire Sidebar navigation links (`Dashboard`, `My Tasks`, `Add Task`) for smooth navigation and active state

### Prompt 6
```text
Read design-prd.md and tech-prd.md, then execute Phase 6 in `script.js` (and `index.html` / `style.css` if small adjustments are needed):

1. Dark Mode Persistence:
   - Use LocalStorage key `studentTheme` with values `"light"` or `"dark"`.
   - On page load, read `studentTheme` and apply dark mode class if `"dark"`.
   - When the user clicks the Dark Mode Toggle button, toggle dark mode, update the button text/label (e.g., "Light Mode" / "Dark Mode"), and save the preference to `localStorage`.
2. Sidebar Navigation:
   - Make the sidebar links (`Dashboard`, `My Tasks`, `Add Task`) smoothly scroll to or focus their respective sections and update the active navigation link highlight.
```

---

## Phase 7: Testing, Edge Cases & Final QA

### Checklist
- [ ] Functional tests: Add, Complete, Undo, Delete, Filter, Dark Mode toggle
- [ ] Storage tests: Refresh browser and verify tasks & theme persist
- [ ] Edge cases: Empty title, missing due date, 0 tasks empty state, all tasks completed (100%), corrupted `localStorage` data
- [ ] Security check: Test `<script>alert(1)</script>` as a task title to verify it renders safely as plain text
- [ ] Responsive check: Desktop (>850px), Tablet (600–850px), Mobile (<600px)

### Prompt 7
```text
Read tech-prd.md Section 11 (Testing Requirements) and audit the entire codebase (`index.html`, `style.css`, `script.js`) for Phase 7:

1. Check and fix any bugs or edge cases:
   - Empty or whitespace-only task title rejected with clear feedback
   - Missing due date rejected with clear feedback
   - Empty state displayed when 0 tasks exist or filter returns 0 tasks
   - 100% completion when all tasks are completed; 0% when 0 tasks exist
   - Corrupted JSON in `localStorage` (`studentTasks` or `studentTheme`) handled gracefully
   - XSS safety: verify no untrusted input is passed to `innerHTML`
   - Zero console errors
2. Open/serve the app or run a quick verification test script to verify all functional, storage, and responsive requirements from `tech-prd.md` and `design-prd.md`, and summarize any fixes made.
```
