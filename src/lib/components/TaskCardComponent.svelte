<script lang="ts">
	import CheckboxComponent from './CheckboxComponent.svelte';
	import { toggleTask } from '$lib/stores/taskStore';

	export let taskText: string;
	export let completed: boolean = false;
	export let id: string;
</script>

<div
	class="group my-2 cursor-pointer rounded-xl border border-border bg-bg-primary p-3 hover:border-border-hover
  {completed ? 'opacity-60' : ''}"
>
	<div class="flex justify-between">
		<div class="flex">
			<CheckboxComponent checked={completed} on:click={() => toggleTask(id)} />
			<p class="pl-2 {completed ? '&& text-text-muted line-through' : 'text-text-primary'}">
				{taskText}
			</p>
		</div>
		<div>
			<i
				class=" fa-solid fa-pen mx-1 text-accent-success opacity-0 transition-opacity group-hover:opacity-100"
			></i>
			<i
				class="fa-solid fa-trash mx-1 text-accent-warning opacity-0 transition-opacity group-hover:opacity-100"
			></i>
		</div>
	</div>
</div>
