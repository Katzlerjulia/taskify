<script lang="ts">
	import { tasks } from '$lib/stores/taskStore';
	export let active: string = 'all';
</script>

<div class="flex gap-2">
	<button
		class="cursor-pointer rounded-full px-4 py-1.5 text-sm transition-all
      {active === 'all'
			? 'bg-text-primary text-white'
			: 'border border-border bg-bg-primary  text-text-secondary hover:border-border-hover'}"
		on:click={() => (active = 'all')}
	>
		All <span class="font-bold">{$tasks.filter((task) => !task.isFocused).length}</span>
	</button>
	<button
		class="cursor-pointer rounded-full px-4 py-1.5 text-sm transition-all
      {active === 'pending'
			? 'bg-text-primary text-white'
			: 'border border-border bg-bg-primary text-text-secondary hover:border-border-hover'}"
		on:click={() => (active = 'pending')}
	>
		Pending <span class="font-bold"
			>{$tasks.filter((task) => !task.isFocused && !task.completed).length}</span
		>
	</button>
	<button
		class="cursor-pointer rounded-full px-4 py-1.5 text-sm transition-all
      {active === 'completed'
			? 'bg-text-primary text-white'
			: 'border border-border bg-bg-primary text-text-secondary hover:border-border-hover'}"
		on:click={() => (active = 'completed')}
	>
		Completed <span class="font-bold"
			>{$tasks.filter((task) => !task.isFocused && task.completed).length}</span
		>
	</button>
</div>
