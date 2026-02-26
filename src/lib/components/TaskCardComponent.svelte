<script lang="ts">
	import CheckboxComponent from './CheckboxComponent.svelte';
	import FocusToggleComponent from './FocusToggleComponent.svelte';
	import { toggleTask, editTask, deleteTask, toggleFocusedTask } from '$lib/stores/taskStore';

	export let taskText: string;
	export let completed: boolean = false;
	export let isFocused: boolean = false;
	export let id: string;

	let editing: boolean = false;
	let editText: string = taskText;

	function saveEdit() {
		if (editText.trim() === '') return;
		editTask(id, editText.trim());
		editing = false;
	}
</script>

<div
	class="group my-2 cursor-pointer rounded-xl border border-border bg-bg-primary p-3 hover:border-border-hover
  {completed ? 'opacity-60' : ''}"
>
	<div class="flex justify-between">
		<div class="flex">
			<CheckboxComponent checked={completed} on:click={() => toggleTask(id)} />
			{#if editing}
				<input
					bind:value={editText}
					on:keydown={(e) => e.key === 'Enter' && saveEdit()}
					class=" ml-2 flex-1 rounded-lg border border-border px-2 py-1 text-sm outline-none"
				/>
			{:else}
				<p class="pl-2 {completed ? 'text-text-muted line-through' : 'text-text-primary'}">
					{taskText}
				</p>
			{/if}
		</div>
		<div>
			{#if editing}
				<i
					class="fa-solid fa-check mx-1 cursor-pointer text-lg text-accent-success"
					on:click={() => saveEdit()}
				></i>
			{/if}
			{#if !editing}
				<i
					class="fa-solid fa-pen mx-1 cursor-pointer text-accent-success md:opacity-0 md:group-hover:opacity-100"
					on:click={() => {
						editing = true;
						editText = taskText;
					}}
				></i>
			{/if}
			<i
				class="fa-solid fa-trash mx-1 text-accent-warning md:opacity-0 md:group-hover:opacity-100"
				on:click={() => deleteTask(id)}
			></i>
			<FocusToggleComponent checked={isFocused} on:click={() => toggleFocusedTask(id)}
			></FocusToggleComponent>
		</div>
	</div>
</div>
