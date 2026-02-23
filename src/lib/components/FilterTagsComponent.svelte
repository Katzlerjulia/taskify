<script lang="ts">
	export let active: string = 'all';
</script>

<div class="flex gap-2">
	<button
		class="rounded-full px-4 py-1.5 text-sm font-medium transition-all
      {active === 'all'
			? 'bg-text-primary text-white'
			: 'border border-border bg-transparent text-text-secondary hover:border-border-hover'}"
		on:click={() => (active = 'all')}
	>
		All
	</button>
	<button
		class="rounded-full px-4 py-1.5 text-sm font-medium transition-all
      {active === 'pending'
			? 'bg-text-primary text-white'
			: 'border border-border bg-transparent text-text-secondary hover:border-border-hover'}"
		on:click={() => (active = 'pending')}
	>
		Pending
	</button>
	<button
		class="rounded-full px-4 py-1.5 text-sm font-medium transition-all
      {active === 'completed'
			? 'bg-text-primary text-white'
			: 'border border-border bg-transparent text-text-secondary hover:border-border-hover'}"
		on:click={() => (active = 'completed')}
	>
		Completed
	</button>
</div>
