<script lang="ts">
	export let checked: boolean = false;
</script>

{#if !checked}
	<i class="fa-regular fa-star mx-1 text-accent-primary" on:click></i>
{:else}
	<i class="fa-solid fa-star mx-1 text-accent-primary" on:click></i>
{/if}
