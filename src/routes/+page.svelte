<script lang="ts">
	import PostCard from './PostCard.svelte';

	let { data } = $props();
</script>

<svelte:head><title>{data.title}</title></svelte:head>

<h1>{data.title}</h1>
{#if data.intro}<p class="intro">{data.intro}</p>{/if}

{#each data.sections as section, i (i)}
	{#if section.type === 'posts'}
		<section class="posts">
			{#if section.heading}<h2>{section.heading}</h2>{/if}
			<ul>
				{#each section.posts as post (post.slug)}<PostCard {post} />{/each}
			</ul>
		</section>
	{:else}
		<section class="text">
			{#if section.heading}<h2>{section.heading}</h2>{/if}
			{@html section.html}
			{#if section.image}<img src={section.image} alt="" />{/if}
		</section>
	{/if}
{/each}
