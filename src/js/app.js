'use strict';

// ---------------------------------------------------------------------------
// Settings
// ---------------------------------------------------------------------------
const settings = {
	maxInputLength: 100,
	counterFrom: 20,          // the character counter appears only near the limit
	taskLimit: 200,
	storageKey: 'task',       // same key as the previous version: existing tasks are kept
	filterKey: 'todo-filter',
};

// Icons inlined (Font Awesome, viewBox 0 0 640 640): an external <use href="icons.svg#..."> is blocked
// by Chrome/Edge when the page is opened from a file:// URL, so the icons would not show.
const iconPaths = {
	modify: 'M100.4 417.2C104.5 402.6 112.2 389.3 123 378.5L304.2 197.3L338.1 163.4C354.7 180 389.4 214.7 442.1 267.4L476 301.3L442.1 335.2L260.9 516.4C250.2 527.1 236.8 534.9 222.2 539L94.4 574.6C86.1 576.9 77.1 574.6 71 568.4C64.9 562.2 62.6 553.3 64.9 545L100.4 417.2zM156 413.5C151.6 418.2 148.4 423.9 146.7 430.1L122.6 517L209.5 492.9C215.9 491.1 221.7 487.8 226.5 483.2L155.9 413.5zM510 267.4C493.4 250.8 458.7 216.1 406 163.4L372 129.5C398.5 103 413.4 88.1 416.9 84.6C430.4 71 448.8 63.4 468 63.4C487.2 63.4 505.6 71 519.1 84.6L554.8 120.3C568.4 133.9 576 152.3 576 171.4C576 190.5 568.4 209 554.8 222.5C551.3 226 536.4 240.9 509.9 267.4z',
	'trash-can': 'M262.2 48C248.9 48 236.9 56.3 232.2 68.8L216 112L120 112C106.7 112 96 122.7 96 136C96 149.3 106.7 160 120 160L520 160C533.3 160 544 149.3 544 136C544 122.7 533.3 112 520 112L424 112L407.8 68.8C403.1 56.3 391.2 48 377.8 48L262.2 48zM128 208L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 208L464 208L464 512C464 520.8 456.8 528 448 528L192 528C183.2 528 176 520.8 176 512L176 208L128 208zM288 280C288 266.7 277.3 256 264 256C250.7 256 240 266.7 240 280L240 456C240 469.3 250.7 480 264 480C277.3 480 288 469.3 288 456L288 280zM400 280C400 266.7 389.3 256 376 256C362.7 256 352 266.7 352 280L352 456C352 469.3 362.7 480 376 480C389.3 480 400 469.3 400 456L400 280z',
};

// ---------------------------------------------------------------------------
// Language: Italian if the browser is in Italian, English otherwise
// ---------------------------------------------------------------------------
const messages = {
	en: {
		docTitle: 'To-do list',
		docDescription: 'A simple to-do list that lives in your browser: add, edit, complete and filter your tasks. Nothing is sent anywhere.',
		title: 'My list',
		newTaskLabel: 'New task',
		placeholder: 'What needs doing?',
		placeholderLimit: (n) => `Limit of ${n} tasks reached`,
		add: 'Add',
		filterLabel: 'Show',
		filterAll: 'All',
		filterActive: 'To do',
		filterDone: 'Done',
		clear: 'Clear list',
		listLabel: 'Tasks',
		privacy: 'Your tasks stay only in this browser. Nothing is sent anywhere.',
		builtBy: 'Built by',
		source: 'Source code',
		icons: 'Icons by',
		confirmTitle: 'Tear off the note?',
		confirmText: (n) => (n === 1 ? 'The task will be deleted.' : `All ${n} tasks will be deleted.`) + ' You won’t be able to get them back.',
		cancel: 'Cancel',
		confirmClear: 'Clear',
		save: 'Save',
		editTask: (text) => `Edit “${text}”`,
		deleteTask: (text) => `Delete “${text}”`,
		editLabel: 'Edit task',
		summary: (todo, done) => `${todo} to do, ${done} done`,
		summaryEmpty: 'Nothing on it yet',
		emptyAll: 'Nothing to do. Write the first thing above.',
		emptyActive: 'All done. Nothing left to do.',
		emptyDone: 'Nothing done yet.',
		errorEmpty: 'Write something before adding it.',
		errorLimit: (n) => `You've reached the limit of ${n} tasks. Delete some to add new ones.`,
		errorStorage: 'Your browser isn’t saving data: tasks will be lost when you close the page.',
		charsLeft: 'characters left',
	},
	it: {
		docTitle: 'Lista delle cose da fare',
		docDescription: 'Una lista delle cose da fare che vive nel tuo browser: aggiungi, modifica, completa e filtra le attività. Nessun dato viene inviato.',
		title: 'La mia lista',
		newTaskLabel: 'Nuova attività',
		placeholder: 'Cosa devi fare?',
		placeholderLimit: (n) => `Raggiunto il limite di ${n} attività`,
		add: 'Aggiungi',
		filterLabel: 'Mostra',
		filterAll: 'Tutte',
		filterActive: 'Da fare',
		filterDone: 'Fatte',
		clear: 'Svuota lista',
		listLabel: 'Attività',
		privacy: 'Le attività restano solo in questo browser. Nessun dato viene inviato.',
		builtBy: 'Realizzato da',
		source: 'Codice sorgente',
		icons: 'Icone di',
		confirmTitle: 'Strappare il foglietto?',
		confirmText: (n) => (n === 1 ? 'L’attività verrà eliminata.' : `Le ${n} attività verranno eliminate.`) + ' Non potrai recuperarle.',
		cancel: 'Annulla',
		confirmClear: 'Svuota',
		save: 'Salva',
		editTask: (text) => `Modifica “${text}”`,
		deleteTask: (text) => `Elimina “${text}”`,
		editLabel: 'Modifica attività',
		summary: (todo, done) => `${todo} da fare, ${done} ${done === 1 ? 'fatta' : 'fatte'}`,
		summaryEmpty: 'Ancora niente',
		emptyAll: 'Niente da fare. Scrivi qui sopra la prima cosa.',
		emptyActive: 'Tutto fatto. Non resta niente da fare.',
		emptyDone: 'Ancora niente di fatto.',
		errorEmpty: 'Scrivi qualcosa prima di aggiungerla.',
		errorLimit: (n) => `Hai raggiunto il limite di ${n} attività. Eliminane qualcuna per aggiungerne di nuove.`,
		errorStorage: 'Il browser non sta salvando i dati: le attività andranno perse chiudendo la pagina.',
		charsLeft: 'caratteri rimasti',
	},
};

const browserLang = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
const lang = browserLang.toLowerCase().startsWith('it') ? 'it' : 'en';
const t = messages[lang];

// ---------------------------------------------------------------------------
// Elements
// ---------------------------------------------------------------------------
const elements = {
	summary: document.getElementById('summary'),
	addForm: document.getElementById('addForm'),
	taskInput: document.getElementById('taskInput'),
	addTaskBtn: document.getElementById('addTaskBtn'),
	counter: document.getElementById('counter'),
	formError: document.getElementById('formError'),
	toolbar: document.getElementById('toolbar'),
	filterBtns: document.querySelectorAll('[data-filter]'),
	clearBtn: document.getElementById('clearBtn'),
	tasksList: document.getElementById('tasksList'),
	emptyState: document.getElementById('emptyState'),
	confirmDialog: document.getElementById('confirmDialog'),
	confirmText: document.getElementById('confirmText'),
};

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------
let tasks = [];
let filter = 'all';
let editingId = null;
const taskEls = new Map(); // id -> <li>, so elements are reused and transitions can run

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

// The previous version stored HTML entities (e.g. "&amp;amp;"): turn them back into characters.
function decodeEntities(str) {
	const map = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': '\'' };
	let out = str;
	for (let i = 0; i < 5; i++) {
		const next = out.replace(/&(amp|lt|gt|quot|#39);/g, (m) => map[m]);
		if (next === out) break;
		out = next;
	}
	return out;
}

// Text is always inserted with textContent, so no HTML escaping is needed here.
function cleanText(str) {
	const text = String(str || '').replace(/\s+/g, ' ').trim().slice(0, settings.maxInputLength);
	return text ? text.charAt(0).toUpperCase() + text.slice(1) : '';
}

function createId() {
	return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function iconSvg(name) {
	return `<svg class="size-5" viewBox="0 0 640 640" aria-hidden="true" focusable="false"><path fill="currentColor" d="${iconPaths[name]}"/></svg>`;
}

// ---------------------------------------------------------------------------
// Storage (wrapped in try/catch: private mode or blocked storage must not break the app)
// ---------------------------------------------------------------------------
let storageWarned = false;

function warnStorage() {
	if (storageWarned) return;
	storageWarned = true;
	showError(t.errorStorage);
}

function normalizeTask(raw) {
	if (!raw || typeof raw.text !== 'string') return null;
	const text = cleanText(decodeEntities(raw.text));
	if (!text) return null;
	return {
		id: String(raw.id || createId()),
		text,
		completed: raw.completed === true || raw.completed === 'true',
		date: raw.date || '',
		updated: raw.updated || '',
		type: 'task',
	};
}

function loadTasks() {
	try {
		const raw = JSON.parse(localStorage.getItem(settings.storageKey));
		if (!Array.isArray(raw)) return [];
		const seen = new Set();
		return raw.map(normalizeTask).filter((task) => {
			if (!task || seen.has(task.id)) return false;
			seen.add(task.id);
			return true;
		});
	} catch {
		return [];
	}
}

function saveTasks() {
	try {
		localStorage.setItem(settings.storageKey, JSON.stringify(tasks));
	} catch {
		warnStorage();
	}
}

function loadFilter() {
	try {
		const saved = localStorage.getItem(settings.filterKey);
		return ['all', 'active', 'done'].includes(saved) ? saved : 'all';
	} catch {
		return 'all';
	}
}

function saveFilter() {
	try {
		localStorage.setItem(settings.filterKey, filter);
	} catch {
		/* the filter is only a convenience: nothing to do */
	}
}

// ---------------------------------------------------------------------------
// Translations in the static page
// ---------------------------------------------------------------------------
function applyTranslations() {
	document.documentElement.lang = lang;
	document.querySelectorAll('[data-i18n]').forEach((el) => {
		const value = t[el.dataset.i18n];
		if (typeof value === 'string') el.textContent = value;
	});
	document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
		el.placeholder = t[el.dataset.i18nPlaceholder];
	});
	document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
		el.setAttribute('aria-label', t[el.dataset.i18nAriaLabel]);
	});
	document.querySelectorAll('[data-i18n-content]').forEach((el) => {
		el.setAttribute('content', t[el.dataset.i18nContent]);
	});
}

// ---------------------------------------------------------------------------
// Form feedback
// ---------------------------------------------------------------------------
function showError(message) {
	elements.formError.textContent = message;
	elements.formError.hidden = false;
	elements.addForm.classList.add('is-invalid');
}

function clearError() {
	if (elements.formError.hidden) return;
	elements.formError.hidden = true;
	elements.formError.textContent = '';
	elements.addForm.classList.remove('is-invalid');
}

function updateCounter() {
	const left = settings.maxInputLength - elements.taskInput.value.length;
	const show = left <= settings.counterFrom;
	elements.counter.hidden = !show;
	if (show) {
		elements.counter.innerHTML = `${left}<span class="sr-only"> ${t.charsLeft}</span>`;
	}
}

// ---------------------------------------------------------------------------
// Task elements
// ---------------------------------------------------------------------------
function createTaskEl(task) {
	const li = document.createElement('li');
	li.className = 'task flex items-start gap-3 border-b border-dashed border-ink/25 py-2.5';
	li.dataset.id = task.id;
	const textId = `task-text-${task.id}`;
	li.innerHTML = `
		<label class="check-btn">
			<input type="checkbox" class="sr-only" data-action="toggle" aria-labelledby="${textId}">
			<span class="check" aria-hidden="true"></span>
		</label>
		<p class="task-text" id="${textId}"><span></span></p>
		<div class="actions -my-2 -mr-2 flex flex-none">
			<button type="button" class="icon-btn" data-action="edit">${iconSvg('modify')}</button>
			<button type="button" class="icon-btn is-danger" data-action="delete">${iconSvg('trash-can')}</button>
		</div>`;
	return li;
}

function updateTaskEl(li, task) {
	li.classList.toggle('is-done', task.completed);
	li.querySelector('.task-text span').textContent = task.text;
	li.querySelector('[data-action="toggle"]').checked = task.completed;
	li.querySelector('[data-action="edit"]').setAttribute('aria-label', t.editTask(task.text));
	li.querySelector('[data-action="delete"]').setAttribute('aria-label', t.deleteTask(task.text));
}

// Order shown on screen: most recent first
function displayOrder() {
	return [...tasks].reverse();
}

function isVisible(task) {
	if (filter === 'active') return !task.completed;
	if (filter === 'done') return task.completed;
	return true;
}

// ---------------------------------------------------------------------------
// Render: reuses existing <li> elements, so the pen stroke animation can run
// ---------------------------------------------------------------------------
function render({ newId = null } = {}) {
	const todo = tasks.filter((task) => !task.completed).length;
	const done = tasks.length - todo;
	elements.summary.textContent = tasks.length ? t.summary(todo, done) : t.summaryEmpty;
	elements.toolbar.hidden = tasks.length === 0;

	elements.filterBtns.forEach((btn) => {
		btn.setAttribute('aria-pressed', String(btn.dataset.filter === filter));
	});

	// Remove elements of deleted tasks
	const ids = new Set(tasks.map((task) => task.id));
	taskEls.forEach((li, id) => {
		if (!ids.has(id)) {
			li.remove();
			taskEls.delete(id);
		}
	});

	// Create, update and order the remaining ones: most recent first.
	// Storage stays in chronological order (oldest first, as in the previous version),
	// so existing lists also show their newest tasks at the top.
	let visibleCount = 0;
	displayOrder().forEach((task, position) => {
		let li = taskEls.get(task.id);
		if (!li) {
			li = createTaskEl(task);
			taskEls.set(task.id, li);
			if (task.id === newId) li.classList.add('is-new');
		}
		if (task.id !== editingId) updateTaskEl(li, task);
		li.hidden = !isVisible(task);
		if (!li.hidden) visibleCount++;
		// Move an element only when it is out of place, so running transitions are not interrupted
		const current = elements.tasksList.children[position];
		if (current !== li) elements.tasksList.insertBefore(li, current || null);
	});

	// Empty state, outside the list (a <ul> may only contain <li>)
	let empty = '';
	if (tasks.length === 0) empty = t.emptyAll;
	else if (visibleCount === 0) empty = filter === 'active' ? t.emptyActive : t.emptyDone;
	elements.emptyState.textContent = empty;
	elements.emptyState.hidden = !empty;

	// Task limit
	const full = tasks.length >= settings.taskLimit;
	elements.addTaskBtn.disabled = full;
	elements.taskInput.placeholder = full ? t.placeholderLimit(settings.taskLimit) : t.placeholder;
}

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------
function addTask() {
	const text = cleanText(elements.taskInput.value);
	if (!text) {
		showError(t.errorEmpty);
		elements.taskInput.focus();
		return;
	}
	if (tasks.length >= settings.taskLimit) {
		showError(t.errorLimit(settings.taskLimit));
		return;
	}
	const task = { id: createId(), text, completed: false, date: new Date().toISOString(), updated: '', type: 'task' };
	tasks.push(task);
	saveTasks();
	// A new task is "to do": if only completed tasks are shown, switch to all
	if (filter === 'done') {
		filter = 'all';
		saveFilter();
	}
	render({ newId: task.id });
	elements.taskInput.value = '';
	updateCounter();
	elements.taskInput.focus();
}

function toggleTask(id, completed) {
	const task = tasks.find((item) => item.id === id);
	if (!task) return;
	task.completed = completed;
	task.updated = new Date().toISOString();
	saveTasks();
	const li = taskEls.get(id);
	if (li) updateTaskEl(li, task);
	// With a filter active, leave time to see the pen stroke before the task disappears
	if (filter === 'all') render();
	else setTimeout(render, 450);
}

function deleteTask(id) {
	const index = tasks.findIndex((item) => item.id === id);
	if (index === -1) return;
	// Position in the list as the user sees it (most recent first)
	const shown = displayOrder();
	const position = shown.findIndex((item) => item.id === id);
	if (editingId === id) editingId = null;
	tasks.splice(index, 1);
	saveTasks();
	render();
	// Move focus to the task that took its place (the one below), otherwise the one above,
	// otherwise back to the input
	const rest = shown.filter((item) => item.id !== id);
	const next = rest.slice(position).concat(rest.slice(0, position).reverse())
		.map((task) => taskEls.get(task.id))
		.find((li) => li && !li.hidden);
	(next ? next.querySelector('[data-action="toggle"]') : elements.taskInput).focus();
}

function startEdit(id) {
	if (editingId && editingId !== id) stopEdit(editingId, { focus: false });
	if (editingId === id) return;
	const task = tasks.find((item) => item.id === id);
	const li = taskEls.get(id);
	if (!task || !li) return;
	editingId = id;
	li.querySelector('.task-text').hidden = true;
	li.querySelector('.actions').hidden = true;
	const form = document.createElement('form');
	form.className = 'edit-form flex min-w-0 flex-1 flex-wrap items-center gap-1.5';
	form.noValidate = true;
	form.innerHTML = `
		<label class="sr-only" for="edit-${id}">${t.editLabel}</label>
		<input type="text" id="edit-${id}" class="edit-input" maxlength="${settings.maxInputLength}" autocomplete="off">
		<button type="submit" class="pill bg-pen px-3 py-1.5 text-sm text-white hover:bg-pen-dark">${t.save}</button>
		<button type="button" class="pill px-2 py-1.5 text-sm underline underline-offset-2" data-action="cancel-edit">${t.cancel}</button>`;
	li.querySelector('.check-btn').after(form);
	const input = form.querySelector('input');
	input.value = task.text;
	input.focus();
	input.setSelectionRange(input.value.length, input.value.length);
}

function stopEdit(id, { focus = true } = {}) {
	const li = taskEls.get(id);
	if (editingId === id) editingId = null;
	if (!li) return;
	const form = li.querySelector('.edit-form');
	if (form) form.remove();
	li.querySelector('.task-text').hidden = false;
	li.querySelector('.actions').hidden = false;
	const task = tasks.find((item) => item.id === id);
	if (task) updateTaskEl(li, task);
	if (focus) li.querySelector('[data-action="edit"]').focus();
}

function saveEdit(id, form) {
	const input = form.querySelector('input');
	const text = cleanText(input.value);
	if (!text) {
		input.classList.add('is-invalid');
		input.focus();
		return;
	}
	const task = tasks.find((item) => item.id === id);
	if (!task) return;
	// Only the text changes: the completed state stays as it was
	if (text !== task.text) {
		task.text = text;
		task.updated = new Date().toISOString();
		saveTasks();
	}
	stopEdit(id);
	render();
}

function setFilter(value) {
	if (editingId) stopEdit(editingId, { focus: false });
	filter = value;
	saveFilter();
	render();
}

function askClearList() {
	if (!tasks.length) return;
	elements.confirmText.textContent = t.confirmText(tasks.length);
	if (typeof elements.confirmDialog.showModal === 'function') {
		elements.confirmDialog.showModal();
	} else if (window.confirm(`${t.confirmTitle}\n${t.confirmText(tasks.length)}`)) {
		clearList();
	}
}

function clearList() {
	tasks = [];
	editingId = null;
	saveTasks();
	render();
	elements.taskInput.focus();
}

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------
elements.addForm.addEventListener('submit', (e) => {
	e.preventDefault();
	addTask();
});

elements.taskInput.addEventListener('input', () => {
	clearError();
	updateCounter();
});

elements.taskInput.addEventListener('keydown', (e) => {
	if (e.key !== 'Escape' || !elements.taskInput.value) return;
	elements.taskInput.value = '';
	clearError();
	updateCounter();
});

elements.tasksList.addEventListener('change', (e) => {
	const checkbox = e.target.closest('[data-action="toggle"]');
	if (!checkbox) return;
	toggleTask(checkbox.closest('li').dataset.id, checkbox.checked);
});

elements.tasksList.addEventListener('click', (e) => {
	const button = e.target.closest('button[data-action]');
	if (!button) return;
	const id = button.closest('li').dataset.id;
	const action = button.dataset.action;
	if (action === 'edit') startEdit(id);
	else if (action === 'delete') deleteTask(id);
	else if (action === 'cancel-edit') stopEdit(id);
});

elements.tasksList.addEventListener('submit', (e) => {
	const form = e.target.closest('.edit-form');
	if (!form) return;
	e.preventDefault();
	saveEdit(form.closest('li').dataset.id, form);
});

elements.tasksList.addEventListener('input', (e) => {
	if (e.target.classList.contains('edit-input')) e.target.classList.remove('is-invalid');
});

elements.tasksList.addEventListener('keydown', (e) => {
	if (e.key !== 'Escape' || !e.target.classList.contains('edit-input')) return;
	e.preventDefault();
	stopEdit(e.target.closest('li').dataset.id);
});

elements.filterBtns.forEach((btn) => {
	btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

elements.clearBtn.addEventListener('click', askClearList);

// The dialog buttons act directly on click instead of waiting for the "close" event:
// that event is asynchronous and in testing arrived late, after the dialog had been reopened.
// Esc and "Cancel" only close it; the browser returns focus to the "Clear list" button.
elements.confirmDialog.addEventListener('click', (e) => {
	const button = e.target.closest('[data-dialog]');
	if (!button) return;
	elements.confirmDialog.close(button.dataset.dialog);
	if (button.dataset.dialog === 'confirm') clearList();
});


// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------
function initializeApp() {
	applyTranslations();
	elements.taskInput.maxLength = settings.maxInputLength;
	tasks = loadTasks();
	filter = loadFilter();
	// Rewrite storage once in the new, clean format (decoded text, boolean state)
	if (tasks.length) saveTasks();
	render();
	elements.taskInput.focus();
}

initializeApp();
