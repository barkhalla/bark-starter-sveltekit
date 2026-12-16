<script lang="ts">
	import '#lib/site.css';

	let { data, children } = $props();
</script>

<header class="bar"><a href="/">{data.site}</a><a href="/admin">Edit</a></header>
<main>
	{@render children()}
</main>
