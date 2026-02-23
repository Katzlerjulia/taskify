<script lang="ts">
	export let checked: boolean = false;
</script>

<button
	type="button"
	class="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md border-2 transition-all
    {checked
		? 'border-accent-success bg-accent-success text-white'
		: 'border-border-hover bg-transparent hover:border-accent-success'}"
	on:click
>
	{#if checked}
		✓
	{/if}
</button>
