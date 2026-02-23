<script lang="ts">
	import CheckboxComponent from './CheckboxComponent.svelte';
	let checked = false;
	export let taskText: string;
</script>

<div
	class="group cursor-pointer rounded-xl border border-border bg-bg-primary p-3 hover:border-border-hover
  {checked ? 'opacity-60' : ''}"
>
	<div class="flex justify-between">
		<div>
			<CheckboxComponent {checked} on:click={() => (checked = !checked)} />
			<p>{taskText}</p>
		</div>
		<div>
			<i
				class=" fa-solid fa-pen mx-1 text-accent-success opacity-0 transition-opacity group-hover:opacity-100"
			></i>
			<i
				class="fa-solid fa-trash mx-1 text-accent-warning opacity-0 transition-opacity group-hover:opacity-100"
			></i>
		</div>
	</div>
</div>
