<script lang="ts">
	let { data } = $props();
	const post = $derived(data.post);
</script>

<svelte:head><title>{post.title} · {data.site}</title></svelte:head>

<article>
	<h1>{post.title}</h1>
	<p class="meta">{post.date}{post.author ? ` · ${post.author}` : ''}</p>
	{#if post.cover}<img src={post.cover} alt="" />{/if}
	{@html post.html}
</article>
