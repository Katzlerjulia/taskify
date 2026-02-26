<script lang="ts">
	import InputFieldComponent from './InputFieldComponent.svelte';
	import ButtonComponent from './ButtonComponent.svelte';
	import { addTask } from '$lib/stores/taskStore';
	let taskText: string = '';
	let placeholderText: string = 'Add a task...';

	const handleAddTask = () => {
		if (taskText.trim() === '') return;
		addTask(taskText.trim());
		console.log('added task', taskText);

		taskText = '';
	};
</script>

<form on:submit|preventDefault={handleAddTask} class="my-2.5 flex">
	<InputFieldComponent bind:value={taskText} placeholder={placeholderText}></InputFieldComponent>
	<ButtonComponent type="submit">+ Add Task</ButtonComponent>
</form>
