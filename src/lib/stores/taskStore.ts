import { writable } from 'svelte/store';
import type { Task } from '$lib/types/types';

let stored: Task[] = [];

if (typeof localStorage !== 'undefined') {
	const saved = localStorage.getItem('tasks');
	if (saved) {
		stored = JSON.parse(saved);
	}
}

export const tasks = writable<Task[]>(stored);

// save to localstorage when tasks changes
tasks.subscribe((value) => {
	if (typeof localStorage !== 'undefined') {
		localStorage.setItem('tasks', JSON.stringify(value));
	}
});

// add a new task
export function addTask(text: string) {
	tasks.update((list) => [
		...list,
		{
			id: crypto.randomUUID(),
			text,
			completed: false,
			isFocus: false,
			createdAt: new Date()
		}
	]);
}

// toggle task to completed and uncompleted
export function toggleTask(id: string) {
	tasks.update((list) =>
		list.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task))
	);
}
