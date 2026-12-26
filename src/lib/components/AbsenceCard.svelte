<script lang="ts">
	import { absence } from '#lib/engine/absence.ts';
	import type { Profile } from '#lib/engine/types.ts';
	import { homeText } from '#lib/i18n/home.ts';
	import { today } from '#lib/state/profiles.svelte.ts';
	import { plan } from '#lib/state/program.svelte.ts';

	/** Propose la bonne reprise après une absence. Rien ne change sans l'accord de la personne. */
	let { profile, quiet = false }: { profile: Profile; quiet?: boolean } = $props();
	const away = $derived(absence(plan.sessions, today()));
	const all = $derived(homeText().absences);
	const text = $derived(away.kind === 'aucune' ? undefined : all[away.kind]);
	let busy = $state(false);
	const run = async (task: () => Promise<unknown>) => {
		busy = true;
		await task().finally(() => (busy = false));
	};
</script>

{#if away.kind !== 'aucune' && text}
	<section class="card border-mark p-5">
		<h2>{text.title}</h2>
		<p class="mt-2">{text.text(away.days)}</p>
		<div class="mt-4 flex flex-wrap gap-2">
			<button
				class={['btn', quiet ? 'btn-quiet' : 'btn-primary']}
				disabled={busy}
				onclick={() =>
					run(() =>
						away.kind === 'recommencer' ? plan.create(profile, today()) : plan.shift(profile, away.kind === 'alleger')
					)}>{text.action}</button
			>
			{#if away.kind === 'recommencer'}
				<button class="btn btn-quiet" disabled={busy} onclick={() => run(() => plan.shift(profile, true))}>
					{all.alleger.action}
				</button>
			{/if}
		</div>
	</section>
{/if}
