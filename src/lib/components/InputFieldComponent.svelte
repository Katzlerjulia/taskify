<script lang="ts">
	export let value: string = '';
	export let placeholder: string = '';
</script>

<input
	type="text"
	bind:value
	{placeholder}
	class="mr-2 w-full rounded-xl border border-border bg-bg-primary px-4 py-3 text-sm text-text-primary outline-none placeholder:text-text-disabled focus:border-accent-primary"
	on:keydown
/>
