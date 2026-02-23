<script lang="ts">
	import CardComponent from '$lib/components/CardComponent.svelte';
	import TaskCardComponent from '$lib/components/TaskCardComponent.svelte';
	import TaskFormComponent from '$lib/components/TaskFormComponent.svelte';
	import FilterTagsComponent from '$lib/components/FilterTagsComponent.svelte';
	import DragAndDropComponent from '$lib/components/DragAndDropComponent.svelte';

	let taskText: string = '';
	let placeholderDnD: string = 'Drag a task here that you want to focus extra on';
</script>

<div class="mx-auto max-w-2xl px-6">
	<div class="flex justify-between py-6">
		<h1 class="text-3xl font-bold text-accent-primary">Taskify</h1>
		<p class="text-text-muted">February 23, 2026</p>
	</div>
	<CardComponent>
		<p class="my-3 py-3 font-bold text-accent-primary">Today I want to focus extra on</p>
		<TaskCardComponent {taskText}></TaskCardComponent>
		<DragAndDropComponent placeholder={placeholderDnD}></DragAndDropComponent>
	</CardComponent>
	<div class="my-4 border-t-2 border-border"></div>

	<TaskFormComponent></TaskFormComponent>
	<div class="my-7">
		<FilterTagsComponent></FilterTagsComponent>
	</div>
	<TaskCardComponent {taskText}></TaskCardComponent>
	<p class="mt-10 pb-8 text-center text-sm font-semibold text-text-muted">
		Your tasks reset every day at midnight
	</p>
</div>
