<script lang="ts">
	let { post }: { post: { slug: string; title: string; date: string; author?: string; summary?: string } } = $props();
</script>

<li>
	<a href="/posts/{post.slug}/">{post.title}</a>
	<p class="meta">{post.date}{post.author ? ` · ${post.author}` : ''}</p>
	{#if post.summary}<p>{post.summary}</p>{/if}
</li>
