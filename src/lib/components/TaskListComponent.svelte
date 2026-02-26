<script lang="ts">
	import { tasks } from '$lib/stores/taskStore';
	import FilterTagsComponent from './FilterTagsComponent.svelte';
	import TaskCardComponent from './TaskCardComponent.svelte';

	let active: string;
</script>

<div class="my-7">
	<FilterTagsComponent bind:active></FilterTagsComponent>
</div>
{#if $tasks.length > 0}
	<ul class="list-none">
		{#each $tasks as task (task.id)}
			{#if (!task.isFocused && active === 'all') || (active === 'pending' && !task.completed && !task.isFocused) || (active === 'completed' && task.completed && !task.isFocused)}
				<li>
					<TaskCardComponent
						id={task.id}
						completed={task.completed}
						isFocused={task.isFocused}
						taskText={task.text}
					/>
				</li>
			{/if}
		{/each}
	</ul>
{:else}
	<div class="text-center">
		<p class="my-1 text-sm text-text-muted">
			No tasks here! Enjoy the calm or add a task you want to work on today
		</p>
		<i class="fa-solid fa-star text-4xl text-text-disabled"></i>
	</div>
{/if}
