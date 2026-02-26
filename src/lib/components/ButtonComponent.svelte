<script lang="ts">
	export let type: 'button' | 'submit' = 'button';
</script>

<button
	{type}
	class="cursor-pointer rounded-xl bg-accent-primary from-accent-primary via-accent-primary to-accent-warning px-6 py-2 text-sm font-semibold text-white transition-all hover:bg-linear-to-bl"
	on:click
>
	<slot />
</button>
