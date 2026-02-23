<script lang="ts">
	export let variant: 'primary' | 'ghost' = 'primary';
	export let disabled: boolean = false;
	export let type: 'button' | 'submit' = 'button';
</script>

<button
	{type}
	{disabled}
	class="{variant === 'primary'
		? 'bg-accent-primary text-white hover:opacity-90'
		: 'border border-border bg-transparent text-text-secondary hover:border-text-primary'}
    cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold transition-all
    {disabled ? 'pointer-events-none opacity-50' : ''}"
	on:click
>
	<slot />
</button>
