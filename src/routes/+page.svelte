<script lang="ts">
	import CardComponent from '$lib/components/CardComponent.svelte';
	import TaskFormComponent from '$lib/components/TaskFormComponent.svelte';
	import TaskListComponent from '$lib/components/TaskListComponent.svelte';
	import FocusedTaskListComponent from '$lib/components/FocusedTaskListComponent.svelte';
</script>

<div class="m-auto flex min-h-screen max-w-2xl flex-col justify-between px-6">
	<div>
		<div class="flex items-end justify-between py-6">
			<h1 class="rounded-lg bg-bg-primary p-2 text-3xl font-bold text-accent-primary">
				todays<span class="italic"> todos.</span>
			</h1>
			<p class="hidden text-text-muted md:block">
				{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
			</p>
		</div>
		<CardComponent>
			<p class="my-3 py-3 font-bold text-accent-primary">Today I want to focus extra on</p>
			<FocusedTaskListComponent></FocusedTaskListComponent>
		</CardComponent>
		<div class="my-4 border-t-2 border-border"></div>

		<TaskFormComponent></TaskFormComponent>
		<TaskListComponent></TaskListComponent>
	</div>
	<div class="text-center">
		<p class="text-sm text-text-muted md:hidden">
			{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
		</p>
		<p class="mt-1 pb-8 text-sm font-semibold text-text-muted">
			Your tasks reset every day at midnight
		</p>
	</div>
</div>
