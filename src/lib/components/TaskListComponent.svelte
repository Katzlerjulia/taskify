<script lang="ts">
	import { tasks } from '$lib/stores/taskStore';
	import TaskCardComponent from './TaskCardComponent.svelte';
</script>

{#if $tasks.length > 0}
	<ul class="list-none">
		{#each $tasks as task (task.id)}
			<li>
				<TaskCardComponent id={task.id} completed={task.completed} taskText={task.text} />
			</li>
		{/each}
	</ul>
{/if}
