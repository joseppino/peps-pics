<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import "@picocss/pico";

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<main>
	{@render children()}
</main>

<style>
	main {
		padding: 1rem;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}
</style>