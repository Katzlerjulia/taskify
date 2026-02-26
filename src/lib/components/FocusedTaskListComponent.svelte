<script lang="ts">
	import { tasks } from '$lib/stores/taskStore';
	import TaskCardComponent from './TaskCardComponent.svelte';
</script>

{#if $tasks.length > 0}
	{#if $tasks.filter((task) => task.isFocused)}
		<ul class="list-none">
			{#each $tasks as task (task.id)}
				{#if task.isFocused}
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
		<p class="my-1 text-center text-sm text-text-muted">
			No focused tasks yet! Click on the star on any task you want to focus extra hard on
			<i class="fa-solid fa-star text-text-disabled"></i>
		</p>
	{/if}
{/if}
