<script lang="ts">
	import Banner from '#lib/components/Banner.svelte';
	import { REFERENCE_IDS, REFERENCES, SOURCE_GROUPS } from '#lib/data/sources.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { sourcesText } from '#lib/i18n/sources.ts';

	const t = $derived(sourcesText());
</script>

<svelte:head><title>{t.title} · {i18n.t.app.name}</title></svelte:head>
<Banner scene="exercices"><h1>{t.title}</h1></Banner>
<p class="mt-4">{t.lead}</p>
<p class="mt-1 text-sm text-muted">{t.online}</p>

{#each SOURCE_GROUPS as group (group)}
	<h2 class="mt-8">{t.groups[group]}</h2>
	<ul class="card mt-3 divide-y divide-line px-5">
		{#each REFERENCE_IDS.filter((id) => REFERENCES[id].group === group) as id (id)}
			{const reference = $derived(REFERENCES[id])}
			<li class="py-4">
				<!-- Nouvel onglet : l'application reste ouverte derrière. Le site ne sait pas d'où l'on vient. -->
				<a href={reference.url} target="_blank" rel="noopener noreferrer" class="flex min-h-11 items-end font-semibold text-mark underline underline-offset-4">
					{t.references[id].title}
				</a>
				<p class="mt-1">{t.references[id].text}</p>
				<p class="mt-1 text-sm text-muted">{reference.by}</p>
			</li>
		{/each}
	</ul>
{/each}

<section class="card mt-8 p-5">
	<h2>{t.limits.title}</h2>
	{#each t.limits.text as line (line)}<p class="mt-2 text-muted">{line}</p>{/each}
</section>
