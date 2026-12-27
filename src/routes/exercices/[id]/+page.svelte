<script lang="ts">
	import { page } from '$app/state';
	import AccessoryArt from '#lib/components/AccessoryArt.svelte';
	import Describe from '#lib/components/Describe.svelte';
	import ExerciseList from '#lib/components/ExerciseList.svelte';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import Listen from '#lib/components/Listen.svelte';
	import MoreDetails from '#lib/components/MoreDetails.svelte';
	import Reasons from '#lib/components/Reasons.svelte';
	import Tempo from '#lib/components/Tempo.svelte';
	import SetDetail from '#lib/components/SetDetail.svelte';
	import { ACCESSORIES, accessoriesFor } from '#lib/data/accessories.ts';
	import { core, findExercise, variantsOf } from '#lib/data/catalog.ts';
	import type { Exercise } from '#lib/data/types.ts';
	import { assess } from '#lib/engine/assess.ts';
	import { checkExercise, safeExercises } from '#lib/engine/health.ts';
	import { isAid } from '#lib/engine/types.ts';
	import { adviceDose } from '#lib/engine/dose.ts';
	import { nextTarget } from '#lib/engine/progress.ts';
	import { atTempo, paceOf, stepAt } from '#lib/engine/tempo.ts';
	import { alternatives, isAvailable, isDuo, traitsOf } from '#lib/engine/select.ts';
	import { accessoriesText } from '#lib/i18n/accessories.ts';
	import { catalogText, exerciseText } from '#lib/i18n/catalog.ts';
	import { formatDay } from '#lib/i18n/day.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { reasonText } from '#lib/i18n/reason.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { programText } from '#lib/i18n/program.ts';
	import { pathTo } from '#lib/path.ts';
	import MuscleMap from '#lib/silhouette/MuscleMap.svelte';
	import Silhouette from '#lib/silhouette/Silhouette.svelte';
	import { isVisible } from '#lib/silhouette/anatomy.ts';
	import { endPose } from '#lib/silhouette/skeleton.ts';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';
	import { plan } from '#lib/state/program.svelte.ts';
	import { settings } from '#lib/state/settings.svelte.ts';

	const VIEWS = ['motion', 'start', 'end'] as const;
	const SIDES = ['face', 'dos'] as const;

	const t = $derived(catalogText());
	const labels = $derived(profileText());
	const profile = $derived(profiles.active);
	const exercise = $derived(findExercise(page.params.id));
	const text = $derived(exercise && exerciseText(exercise.id));
	const highlight = $derived(
		exercise && { primary: exercise.primary, secondary: exercise.secondary }
	);
	const blocked = $derived(profile ? assess(profile, today()).blocks.length > 0 : true);
	const verdict = $derived(exercise && profile ? checkExercise(exercise, profile, today()) : undefined);
	const forbidden = $derived(verdict?.status === 'interdit');
	const pool = $derived(
		profile ? safeExercises(core, profile, today()).map((item) => item.exercise) : []
	);
	const usable = $derived(profile ? pool.filter((item) => isAvailable(item, profile)) : []);
	const swaps = $derived(exercise ? alternatives(exercise, usable, 4, profile) : []);
	/** Autres façons de faire cet exercice, sûres et faisables avec le matériel de la personne. */
	const versions = $derived(
		exercise && profile && !blocked
			? safeExercises(variantsOf(exercise), profile, today()).flatMap(({ exercise: other }) => (isAvailable(other, profile) ? [other] : []))
			: []
	);
	const variants = $derived(
		exercise
			? (['easier', 'harder'] as const).flatMap((kind) => {
					const other = findExercise(exercise[`${kind}Id`]);
					return other && !other.variantOf && other.id !== exercise.variantOf && pool.includes(other) ? [{ kind, other }] : [];
				})
			: []
	);
	const tips = $derived(
		profile && text?.tips
			? traitsOf(profile).flatMap((trait) => (text.tips![trait] ? [text.tips![trait]] : []))
			: []
	);
	const young = $derived(profile && !forbidden && verdict?.reasons.some((item) => item.from === 'age'));

	$effect(() => {
		if (profile) void plan.load(profile);
	});
	/** Série prévue dans la prochaine séance qui contient l'exercice, sinon un dosage conseillé. */
	const dose = $derived.by(() => {
		if (!exercise || !profile || blocked || forbidden) return undefined;
		const now = today();
		const mine = plan.ready(profile) ? plan.sessions : [];
		const next = mine.find((session) => !session.done && session.date >= now && [...(session.balance ?? []), ...session.main].some((item) => item.exerciseId === exercise.id));
		const week = mine.find((session) => !session.done && session.date >= now)?.week ?? 1;
		const notes = new Set(verdict?.reasons.flatMap(({ note }) => (note ? [note] : [])));
		const item =
			[...(next?.balance ?? []), ...(next?.main ?? [])].find((one) => one.exerciseId === exercise.id) ??
			adviceDose(exercise, notes, { goal: profile.goal, level: profile.level, week, limits: assess(profile, now) });
		const progresses = exercise.category !== 'mobilite' && exercise.category !== 'equilibre' && item.amount[0] !== item.amount[1];
		const target = progresses ? nextTarget(item, exercise, plan.ready(profile) ? plan.logs : [], next?.light) : undefined;
		return { item, target, session: next };
	});

	/** Rythme conseillé : la silhouette bouge à ce tempo, et le temps en cours s'allume. */
	const pace = $derived(exercise && dose && paceOf(exercise, dose.item, findExercise));
	const paced = $derived(exercise && pace && atTempo(exercise.illustration, pace));
	let step = $state<number>();
	const follow = (time: number) => {
		if (pace?.kind === 'tempo') step = stepAt(pace.steps, time);
	};

	let chosen = $state<(typeof VIEWS)[number]>('motion');
	const view = $derived(settings.advanced ? chosen : 'motion');
	/** Côté où les muscles principaux se voient le mieux. */
	const bestSide = (item: Exercise) =>
		item.primary.filter((muscle) => isVisible(muscle, 'dos')).length >
		item.primary.filter((muscle) => isVisible(muscle, 'face')).length
			? 'dos'
			: 'face';
	let side = $derived<(typeof SIDES)[number]>(exercise ? bestSide(exercise) : 'face');
	/** Assis dans son propre fauteuil : pas besoin de chaise. */
	const sits = $derived(profile?.health.conditions.includes('fauteuil') && exercise?.posture.startsWith('assis'));
	const needs = $derived(
		exercise
			? [
					...exercise.equipment.map((item) => labels.equipment[item]),
					...exercise.props.map((item) => (item === 'chaise' && sits ? t.wheelchair : t.props[item])),
					...(exercise.aids?.length === 1 && isAid(exercise.aids[0]!) ? [labels.conditions[exercise.aids[0]!]] : [])
				]
			: []
	);
</script>

<svelte:head><title>{text?.name ?? i18n.t.nav.exercises} · {i18n.t.app.name}</title></svelte:head>

{#if !exercise || !text}
	<h1 class="mt-2">{t.unknown}</h1>
{:else if profile && blocked}
	<h1 class="mt-2">{text.name}</h1>
	<div class="mt-6 space-y-4"><HealthSummary person={profile} link /></div>
{:else if profile}
	<div class="mt-3 grid items-start gap-6">
		<div class="min-w-0">
			<div class="stage" data-morph={exercise.id}>
				{#key `${exercise.id} ${view}`}
					<Silhouette
						illustration={(view === 'motion' && paced) || exercise.illustration}
						ontime={paced && follow}
						sex={profile.sex}
						{highlight}
						pose={view === 'motion' ? undefined : view === 'start' ? 0 : endPose(exercise.illustration)}
						label={view === 'motion'
							? t.animated(text.name)
							: view === 'start'
								? t.beginning(text.name)
								: t.arrival(text.name)}
					/>
				{/key}
			</div>
			{#if settings.advanced}<fieldset class="mt-2 grid grid-cols-3 gap-2">
				<legend class="sr-only">{t.view}</legend>
				{#each VIEWS as value (value)}
					<label class="tab">
						<input type="radio" name="view" class="sr-only" {value} bind:group={chosen} />{t[value]}
					</label>
				{/each}
			</fieldset>{/if}
			<h1 class="mt-5">{text.name}</h1>
			<p class="mt-3 flex flex-wrap gap-2">
				<span class="chip">{t.categories[exercise.category]}</span>
				{#if settings.advanced && t.patterns[exercise.pattern] !== t.categories[exercise.category]}
					<span class="chip">{t.patterns[exercise.pattern]}</span>
				{/if}
				{#if exercise.yoga}<span class="chip">{t.kinds.yoga}</span>{/if}
				<span class="chip">{t.levels[exercise.level]}</span>
				{#if settings.advanced && exercise.unilateral}<span class="chip">{t.unilateral}</span>{/if}
			</p>
			{#if pace}
				<section class="mt-4">
					<h2 class="mb-2 text-base">{programText().pace.title}</h2>
					<Tempo {pace} hint step={view === 'motion' && paced ? step : undefined} />
				</section>
			{/if}
		</div>

		<div class="min-w-0 space-y-6">
			{#if forbidden}
				<div class="card border-danger p-5" role="note">
					<h2 class="text-danger">{t.forbidden}</h2>
					<div class="mt-2"><Reasons reasons={verdict!.reasons} /></div>
					<p class="mt-3">{t.forbiddenText}</p>
				</div>
			{:else if verdict?.reasons.length}
				<div class="card border-mark p-5" role="note">
					<h2>{t.safety}</h2>
					<div class="mt-2"><Reasons reasons={verdict.reasons} /></div>
					{#if young}<p class="mt-2">{t.young}</p>{/if}
				</div>
			{/if}
			{#if isDuo(exercise)}
				<section class="card p-5">
					<h2>{t.duo.title}</h2>
					{#each t.duo.text as line (line)}<p class="mt-2">{line}</p>{/each}
				</section>
			{/if}
			{#if dose}
				<section class="card p-5">
					<h2>{programText().set.title}</h2>
					<p class="mt-1 mb-3 text-sm text-muted">
						{#if dose.session}
							<a href={pathTo(`/programme/${dose.session.id}`)} class="underline underline-offset-4">
								{programText().set.from(formatDay(dose.session.date))}</a
							>
						{:else}{programText().set.advice}{/if}
					</p>
					<SetDetail item={dose.item} {exercise} {profile} target={dose.target} paced />
				</section>
			{/if}
			<section>
				<h2>{t.steps}</h2>
				<div class="mt-3 empty:hidden"><Listen lines={[...(verdict?.reasons.map(reasonText) ?? []), ...text.steps, text.breathing]} /></div>
				<ol class="mt-3 space-y-3">
					{#each text.steps as step, i (i)}
						<li class="flex gap-3">
							<span class="chip h-7 flex-none text-mark" aria-hidden="true">{i + 1}</span>{step}
						</li>
					{/each}
				</ol>
			</section>
			<section>
				<h2>{t.breathing}</h2>
				<p class="mt-2">{text.breathing}</p>
			</section>
			<Describe {exercise} />
			<section>
				<h2>{t.mistakes}</h2>
				<ul class="mt-2 list-disc space-y-1 pl-5 marker:text-danger">
					{#each text.mistakes as mistake (mistake)}<li>{mistake}</li>{/each}
				</ul>
			</section>
			{#if tips.length}
				<section>
					<h2>{t.tips}</h2>
					{#each tips as tip (tip)}<p class="mt-2">{tip}</p>{/each}
				</section>
			{/if}
			<section>
				<h2>{t.need}</h2>
				<p class="mt-2">{needs.join(' · ') || t.nothing}</p>
				{#if !forbidden}
					{#each accessoriesFor(exercise) as id (id)}
						<a href={pathTo(`/accessoires/${id}`)} class="card mt-3 flex min-h-14 items-center gap-3 px-3 py-2">
							<AccessoryArt {id} class="size-12 flex-none" />
							<span class="min-w-0 flex-1"><span class="block text-sm text-muted">{accessoriesText().make} · {accessoriesText().minutes(ACCESSORIES[id].minutes)}</span><strong>{accessoriesText().items[id].name}</strong></span>
						</a>
					{/each}
				{/if}
			</section>
			{#if !settings.advanced}<section>
				<h2>{t.targets}</h2>
				<p class="mt-2">{exercise.primary.map((muscle) => t.muscles[muscle]).join(', ')}</p>
			</section>{:else}<section class="card p-4">
				<div class="flex items-center justify-between gap-3">
					<h2>{t.targets}</h2>
					<fieldset class="flex gap-1">
						<legend class="sr-only">{t.side}</legend>
						{#each SIDES as value (value)}
							<label class="tab min-w-16">
								<input type="radio" name="side" class="sr-only" {value} bind:group={side} />{t.sides[value]}
							</label>
						{/each}
					</fieldset>
				</div>
				<div class="mt-3 grid grid-cols-2 items-center gap-4">
					<div class="stage">
						<MuscleMap {side} sex={profile.sex} {highlight} label={t.mapLabel(t.sides[side].toLowerCase())} />
					</div>
					<dl class="space-y-3 text-sm">
						<div>
							<dt class="flex items-center gap-2 text-muted">
								<span class="size-3 flex-none bg-linear-to-br from-(--accent-2) to-(--accent-1)"></span>{t.primary}
							</dt>
							{#each exercise.primary as muscle (muscle)}<dd class="mt-1 font-semibold">{t.muscles[muscle]}</dd>{/each}
						</div>
						{#if exercise.secondary.length}
							<div>
								<dt class="flex items-center gap-2 text-muted">
									<span class="size-3 flex-none bg-(--muscle-2)"></span>{t.secondary}
								</dt>
								{#each exercise.secondary as muscle (muscle)}<dd class="mt-1">{t.muscles[muscle]}</dd>{/each}
							</div>
						{/if}
					</dl>
				</div>
			</section>{/if}
		</div>
	</div>

	{#if versions.length}
		<details class="card mt-10 p-4">
			<summary class="min-h-8 cursor-pointer font-semibold">{t.versions} ({versions.length})</summary>
			<p class="mt-2 mb-3 text-sm text-muted">{t.versionsText}</p>
			<ExerciseList items={versions} sex={profile.sex} />
		</details>
	{/if}
	{#if settings.advanced && variants.length && !forbidden}
		<h2 class="mt-10">{t.variants}</h2>
		<ul class="mt-3 grid gap-2">
			{#each variants as { kind, other } (kind)}
				<li>
					<a href={pathTo(`/exercices/${other.id}`)} class="card flex min-h-14 h-full flex-col justify-center px-4 py-2">
						<span class="text-sm text-muted">{t[kind]}</span>
						<strong>{exerciseText(other.id).name}</strong>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
	<!-- Un exercice écarté propose toujours autre chose. -->
	{#if settings.advanced || forbidden}
		<h2 class="mt-10 mb-3">{t.alternatives}</h2>
		{#if swaps.length}<ExerciseList items={swaps} sex={profile.sex} />{:else}<p>{t.noAlternative}</p>{/if}
	{/if}
	<MoreDetails text={labels.display.exercise} />
{:else if profiles.ready}
	<h1 class="mt-2">{text.name}</h1>
	<a href={pathTo('/questionnaire')} class="btn btn-primary mt-6">{labels.manage.create}</a>
{/if}
