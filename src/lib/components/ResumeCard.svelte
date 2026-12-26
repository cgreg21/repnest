<script lang="ts">
	import { findExercise } from '#lib/data/catalog.ts';
	import { fillOf, flowOf, secondsLeft, upcoming, type Run } from '#lib/engine/player.ts';
	import { dailyText } from '#lib/i18n/daily.ts';
	import { flowsText } from '#lib/i18n/flows.ts';
	import { homeText } from '#lib/i18n/home.ts';
	import { playerText } from '#lib/i18n/player.ts';
	import { pathTo } from '#lib/path.ts';
	import { plan } from '#lib/state/program.svelte.ts';
	import Icon from './Icon.svelte';

	/** Séance en cours : la seule action principale de l'accueil. */
	let { run }: { run: Run } = $props();
	const t = $derived(dailyText().idle);
	const title = $derived.by(() => {
		const { source } = run;
		if (source.kind === 'perso') return source.name;
		const flow = flowOf(run);
		if (flow) return flowsText().names[flow].name;
		if (source.kind === 'mini') return playerText().mini;
		const session = plan.sessions.find((item) => item.programId === source.programId && item.id === source.sessionId);
		return session ? homeText().focuses[session.focus] : playerText().title;
	});
	/** Au repos, la séance reprend sur l'exercice qui suit : même numéro que dans la séance. */
	const place = $derived(run.items.indexOf((run.phase === 'repos' ? upcoming(run)?.item : undefined) ?? run.items[run.index]!) + 1);
	const left = $derived(Math.ceil(secondsLeft(run, findExercise) / 60));
</script>

<section class="card hero p-5">
	<h2 class="text-mark">{t.resumeTitle}</h2>
	<p class="name mt-2">{title}</p>
	<p class="mt-1 text-sm text-muted">{t.resumeText(place, run.items.length)}{#if run.phase !== 'fin'}{' · '}{t.left(left)}{/if}</p>
	<div class="steps mt-4" aria-hidden="true">
		{#each fillOf(run) as part, i (i)}<i data-part style:--fill={part}></i>{/each}
	</div>
	<a href={pathTo('/seance')} class="btn btn-primary mt-4 min-h-14 w-full"><Icon name="play" size={20} />{t.resume}</a>
</section>
