import { writable } from 'svelte/store';
import type { Task } from '$lib/types/types';

let storedTasks: Task[] = [];

if (typeof localStorage !== 'undefined') {
	const savedTasks = localStorage.getItem('tasks');
	if (savedTasks) {
		storedTasks = JSON.parse(savedTasks);
	}
}

export const tasks = writable<Task[]>(storedTasks);

// save to localstorage when tasks changes
tasks.subscribe((value) => {
	if (typeof localStorage !== 'undefined') {
		localStorage.setItem('tasks', JSON.stringify(value));
	}
});

// add a new task
export function addTask(text: string) {
	tasks.update((allTasks) => [
		...allTasks,
		{
			id: crypto.randomUUID(),
			text,
			completed: false,
			isFocused: false,
			createdAt: new Date()
		}
	]);
}

// toggle task to completed and uncompleted
export function toggleTask(id: string) {
	tasks.update((allTasks) =>
		allTasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
	);
}

export function toggleFocusedTask(id: string) {
	tasks.update((allTasks) =>
		allTasks.map((task) => (task.id === id ? { ...task, isFocused: !task.isFocused } : task))
	);
}

// editTask
export function editTask(id: string, newText: string) {
	tasks.update((allTasks) =>
		allTasks.map((task) => (task.id === id ? { ...task, text: newText } : task))
	);
}
export function deleteTask(id: string) {
	tasks.update((allTasks) => allTasks.filter((task) => task.id !== id));
}
