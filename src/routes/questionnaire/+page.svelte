<script lang="ts">
	import { onMount, tick, untrack } from 'svelte';
	import { page } from '$app/state';
	import HealthSummary from '#lib/components/HealthSummary.svelte';
	import LanguageChoice from '#lib/components/LanguageChoice.svelte';
	import { addDays, ageOn, weeksSince } from '#lib/engine/dates.ts';
	import { askedConditions, assess, isTeen } from '#lib/engine/assess.ts';
	import { settleHealth } from '#lib/engine/health.ts';
	import { LIMITS } from '#lib/engine/limits.ts';
	import {
		allowedEquipment,
		finish,
		firstMissing,
		HEIGHT,
		isAnswered,
		newDraft,
		PHASES,
		stepsFor,
		WEIGHT,
		type Draft,
		type Phase,
		type StepId
	} from '#lib/engine/questionnaire.ts';
	import {
		AIDS,
		BUILDS,
		EQUIPMENT,
		GOALS,
		isAid,
		isPaired,
		JOINTS,
		LEVELS,
		LIMBS,
		PLACES,
		PROPORTIONS,
		SCREENING,
		SEXES,
		SIDES,
		type Condition,
		type Health,
		type Joint,
		type PairedJoint,
		type ScreeningQuestion,
		type Side
	} from '#lib/engine/types.ts';
	import { healthText } from '#lib/i18n/health.ts';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { profileText } from '#lib/i18n/profile.ts';
	import { questionText } from '#lib/i18n/questions.ts';
	import { go, onBack } from '#lib/shell.svelte.ts';
	import Art from '#lib/silhouette/Art.svelte';
	import JointMap from '#lib/silhouette/JointMap.svelte';
	import MuscleMap from '#lib/silhouette/MuscleMap.svelte';
	import { units } from '#lib/state/units.svelte.ts';
	import { centimetersOf, feetOf, inchesOf, inside, kilosOf, poundsOf } from '#lib/units.ts';
	import UnitsChoice from '#lib/components/UnitsChoice.svelte';
	import { profiles, today } from '#lib/state/profiles.svelte.ts';

	const t = $derived({ ...profileText(), ...questionText() });
	const day = today();
	const months = $derived(Array.from({ length: 12 }, (_, i) => new Date(2000, i, 1).toLocaleDateString(i18n.region, { month: 'long' })));

	let draft = $state<Draft>();
	let step = $state<StepId>('avertissement');
	/** Partie à modifier ; sans valeur, on construit un nouveau profil. */
	let editing = $state<Phase>();
	let error = $state('');
	let saving = false;
	let heading = $state<HTMLHeadingElement>();
	let birthMonth = $state('');
	let birthYear = $state<number | null>(null);

	const all = $derived(draft ? stepsFor(draft, day) : []);
	const steps = $derived(
		editing ? all.filter((item) => item.phase === editing && item.id !== 'avertissement') : all
	);
	const index = $derived(Math.max(0, steps.findIndex((item) => item.id === step)));
	const phase = $derived(all.find((item) => item.id === step)?.phase ?? 'toi');
	const tooYoung = $derived(
		step === 'naissance' && draft?.birth !== undefined && ageOn(draft.birth, day) < LIMITS.minAge
	);
	const teen = $derived(draft?.birth ? isTeen({ birth: draft.birth }, day) : false);
	const noLoad = $derived(draft?.birth ? ageOn(draft.birth, day) < LIMITS.loadAge : false);
	const person = $derived(
		draft?.birth && draft.sex ? { birth: draft.birth, sex: draft.sex, health: draft.health } : undefined
	);
	const asked = $derived(person ? askedConditions(person, day) : []);
	const aid = $derived(draft?.health.conditions.find(isAid));
	/** Avancement de chaque partie, de 0 à 1. */
	const fills = $derived(
		PHASES.map((item) => {
			if (step === 'bilan') return 1;
			const own = steps.filter((other) => other.phase === item);
			const done = own.filter((other) => steps.indexOf(other) < index).length;
			return own.length ? done / own.length : editing ? 1 : 0;
		})
	);
	const measures = $derived(
		teen
			? [{ key: 'height' as const, range: HEIGHT }]
			: [
					{ key: 'height' as const, range: HEIGHT },
					{ key: 'weight' as const, range: WEIGHT }
				]
	);
	const imperial = $derived(units.system === 'imperial');
	const TALL = inside(HEIGHT, inchesOf, centimetersOf);
	const HEAVY = inside(WEIGHT, poundsOf, kilosOf);
	/** Pieds et pouces tapés : la taille n'est connue qu'avec les pieds. */
	let feet = $state<number | null>(null);
	let inches = $state<number | null>(null);
	const setHeight = () => (draft!.height = feet ? centimetersOf(feet * 12 + (inches ?? 0)) : undefined);
	$effect(() => {
		if (step !== 'taille' || !imperial) return;
		const height = untrack(() => draft?.height);
		[feet, inches] = height ? feetOf(inchesOf(height)) : [null, null];
	});
	const result = $derived(person ? assess(person, day) : undefined);
	const weeks = $derived.by(() => {
		const start = draft?.health.details['grossesse-semaine'];
		return start ? weeksSince(start, day) : '';
	});
	const isLast = $derived(index === steps.length - 1);
	const isQuestion = $derived(
		(SCREENING as readonly string[]).includes(step) ||
			[
				'dos-alerte',
				'hypertension-stable',
				'asthme-controle',
				'diabete-hypo',
				'diabete-complication',
				'arthrose-poussee',
				'osteoporose-fracture',
				'cesarienne',
				'perinee',
				'chute',
				'appui-jambes',
				'jambes-actives',
				'debout-appui',
				'moelle',
				'prothese-jambe',
				'main-active'
			].includes(step)
	);

	onMount(async () => {
		await profiles.load();
		const part = page.url.searchParams.get('partie') as Phase | null;
		const active = profiles.active;
		if (part && PHASES.includes(part) && active) {
			editing = part;
			draft = structuredClone($state.snapshot(active)) as Draft;
			step = steps[0]!.id;
		} else {
			const saved = await profiles.loadDraft();
			draft = saved?.draft ?? newDraft(crypto.randomUUID());
			const known = stepsFor(draft, day).some((item) => item.id === saved?.step);
			step = known ? (saved!.step as StepId) : 'avertissement';
		}
		if (draft.birth) {
			birthYear = Number(draft.birth.slice(0, 4));
			birthMonth = draft.birth.slice(5);
		}
	});

	// Une réponse saisie est gardée tout de suite : on reprend au même endroit après une fermeture.
	$effect(() => {
		if (!draft || editing || saving) return;
		// Rien à garder tant qu'on n'a pas commencé : le premier écran s'ouvre sans charger la base.
		if (step === 'avertissement' && !draft.name) return;
		void profiles.saveDraft($state.snapshot(draft) as Draft, step);
	});

	// Le bouton retour du téléphone recule d'une question. Sans profil, il n'y a rien derrière.
	onBack(() => (index > 0 ? () => void back() : editing || profiles.active ? () => void cancel() : 'quitter'));

	interface Choice {
		value: string | number;
		label: string;
		hint?: string;
	}
	function options<T extends string | number>(
		values: readonly T[],
		labels: Record<T, Omit<Choice, 'value'>>
	): Choice[] {
		return values.map((value) => ({ value, ...labels[value] }));
	}

	async function show(id: StepId) {
		// L'écran suivant n'arrive qu'une fois la réponse écrite : on peut fermer juste après.
		if (!editing) await profiles.saveDraft($state.snapshot(draft!) as Draft, id).catch(console.warn);
		step = id;
		error = '';
		await tick();
		scrollTo(0, 0);
		heading?.focus({ preventScroll: true });
	}

	function setBirth() {
		draft!.birth =
			birthMonth && birthYear && birthYear > 1900 ? `${birthYear}-${birthMonth}` : undefined;
		if (draft!.birth && draft!.sex) updateHealth({});
	}

	/** Toute réponse de santé passe par ici : un nouveau risque annule l'accord médical. */
	function updateHealth(change: Partial<Health>) {
		const now = $state.snapshot(draft!) as Draft;
		const base = { birth: now.birth!, sex: now.sex! };
		draft!.health = settleHealth(
			{ ...base, health: now.health },
			{ ...base, health: { ...now.health, ...change } },
			day
		);
	}
	function toggle<T>(list: readonly T[] | undefined, item: T): T[] {
		return list?.includes(item) ? list.filter((other) => other !== item) : [...(list ?? []), item];
	}

	const pickSide = (joint: PairedJoint, side: Side | undefined) => {
		const { [joint]: _old, ...others } = draft!.health.sides ?? {};
		updateHealth({ sides: side ? { ...others, [joint]: side } : others });
	};
	/** Toucher un point de la silhouette : ce côté s'ajoute ou s'enlève, l'autre ne change pas. */
	function pickSpot(joint: Joint, side: Side | undefined) {
		const { conditions, sides } = draft!.health;
		if (!side || !isPaired(joint)) return updateHealth({ conditions: toggle(conditions, joint) });
		const { [joint]: known, ...others } = sides ?? {};
		const sore = SIDES.filter((item) => (conditions.includes(joint) && (!known || known === item)) !== (item === side));
		updateHealth({
			conditions: sore.length > 0 ? [...new Set([...conditions, joint])] : conditions.filter((item) => item !== joint),
			sides: sore.length === 1 ? { ...others, [joint]: sore[0]! } : others
		});
	}

	function answer(value: boolean) {
		if ((SCREENING as readonly string[]).includes(step)) {
			updateHealth({
				screening: { ...draft!.health.screening, [step as ScreeningQuestion]: value }
			});
		} else {
			updateHealth({ details: { ...draft!.health.details, [step]: value } });
		}
		void next();
	}
	const answered = (value: boolean) =>
		draft!.health.screening[step as ScreeningQuestion] === value ||
		draft!.health.details[step as 'chute'] === value;

	async function next(event?: SubmitEvent) {
		event?.preventDefault();
		if (tooYoung) return;
		if (!isAnswered(step, draft!, day)) {
			error = ['taille', 'naissance'].includes(step) ? t.form.invalid : t.form.missing;
			return;
		}
		if (!isLast) return show(steps[index + 1]!.id);
		const missing = firstMissing(draft!, day);
		if (missing) {
			// Une réponse modifiée peut en demander d'autres : on les pose avant d'enregistrer.
			if (editing) editing = missing.phase;
			return show(missing.id);
		}
		await save();
	}

	async function save() {
		const ready = finish($state.snapshot(draft!) as Draft, day, Date.now())!;
		if (!editing || editing === 'sante') ready.health.answeredOn = day;
		ready.health = settleHealth(undefined, ready, day);
		saving = true;
		try {
			await profiles.save(ready);
			await go(editing ? '/profil' : '/');
		} catch (cause) {
			console.warn(cause);
			saving = false;
			error = t.form.saveError;
		}
	}

	function back() {
		if (index > 0) void show(steps[index - 1]!.id);
		else void cancel();
	}
	async function cancel() {
		saving = true;
		if (!editing) await profiles.dropDraft();
		await go('/profil');
	}
</script>

<svelte:head><title>{t.form.title} · {i18n.t.app.name}</title></svelte:head>

{#snippet imperialFields()}
	<fieldset>
		<legend class="mb-2 font-semibold">{t.form.height('ft, in')}</legend>
		<div class="grid grid-cols-2 gap-3">
			<label class="block"><span class="mb-1 block text-sm text-muted">{t.form.feet}</span><input class="field" type="number" inputmode="numeric" min="3" max="7" bind:value={feet} oninput={setHeight} /></label>
			<label class="block"><span class="mb-1 block text-sm text-muted">{t.form.inches}</span><input class="field" type="number" inputmode="numeric" min="0" max="11" bind:value={inches} oninput={setHeight} /></label>
		</div>
		<p class="mt-1 text-sm text-muted">{t.form.range(units.height(centimetersOf(TALL.min)), units.height(centimetersOf(TALL.max)))}</p>
	</fieldset>
	{#if !teen}
		<label class="block">
			<span class="mb-2 block font-semibold">{t.form.weight('lb')}</span>
			<input
				class="field"
				type="number"
				inputmode="numeric"
				min={HEAVY.min}
				max={HEAVY.max}
				value={draft?.weight === undefined ? '' : poundsOf(draft.weight)}
				oninput={(event) => (draft!.weight = event.currentTarget.value ? kilosOf(event.currentTarget.valueAsNumber) : undefined)}
			/>
			<span class="mt-1 block text-sm text-muted">{t.form.range(String(HEAVY.min), String(HEAVY.max))}</span>
		</label>
	{/if}
{/snippet}

{#if draft}
	<header>
		<div class="flex items-center justify-between gap-3">
			<p class="title text-xs">{t.phases[phase]}</p>
			<span class="chip">{t.form.progress(index + 1, steps.length)}</span>
		</div>
		<div class="steps mt-3" aria-hidden="true">
			{#each fills as fill, i (i)}<i data-part style:--fill={fill}></i>{/each}
		</div>
	</header>

	<form
		class="mt-6 pb-24"
		onsubmit={next}
		novalidate
	>
		{#key step}
		<div class="enter min-w-0">
			<h1 bind:this={heading} tabindex="-1" class="outline-none">{t.questions[step].title}</h1>
			{#if t.questions[step].help}<p id="help" class="mt-3 text-muted">{t.questions[step].help}</p>{/if}

			<div class="mt-6 space-y-3">
				{#if step === 'avertissement'}
					<div class="stage crew">
						<Art scene="exercices" seated />
						<Art scene="progres" seated={false} />
						<Art scene="yoga" seated={false} />
					</div>
					<fieldset>
						<legend class="sr-only">{t.settings.language}</legend>
						<LanguageChoice auto={false} />
					</fieldset>
					<p class="text-lg">{t.form.introLead}</p>
					<p>{t.form.introLocal}</p>
					<div class="card border-mark p-5">
						<h2>{profileText().medical.title}</h2>
						<p class="mt-2">{t.form.introMedical}</p>
					</div>
				{:else if step === 'prenom'}
					<label class="block">
						<span class="mb-2 block font-semibold">{t.form.name}</span>
						<input class="field" maxlength="40" autocomplete="off" bind:value={draft.name} />
					</label>
				{:else if step === 'naissance'}
					<div class="grid grid-cols-2 gap-3">
						<label class="block">
							<span class="mb-2 block font-semibold">{t.form.month}</span>
							<select class="field capitalize" bind:value={birthMonth} onchange={setBirth}>
								<option value="" disabled></option>
								{#each months as month, i (month)}
									<option value={String(i + 1).padStart(2, '0')}>{month}</option>
								{/each}
							</select>
						</label>
						<label class="block">
							<span class="mb-2 block font-semibold">{t.form.year}</span>
							<input
								class="field"
								type="number"
								inputmode="numeric"
								bind:value={birthYear}
								oninput={setBirth}
							/>
						</label>
					</div>
					{#if tooYoung}
						<div class="card border-danger p-5" role="alert">
							<h2>{healthText().blocks['trop-jeune'].title}</h2>
							<p class="mt-2">{healthText().blocks['trop-jeune'].text}</p>
						</div>
					{/if}
				{:else if step === 'silhouette'}
					<fieldset class="grid grid-cols-3 gap-2">
						<legend class="sr-only">{t.questions[step].title}</legend>
						{#each SEXES as value (value)}
							<label class="pick stage cursor-pointer">
								<input
									type="radio"
									name="sex"
									class="sr-only"
									{value}
									checked={draft.sex === value}
									onchange={() => {
										draft!.sex = value;
										if (draft!.birth) updateHealth({});
									}}
								/>
								<span class="block aspect-square" aria-hidden="true">
									<MuscleMap side="face" sex={value} label="" />
								</span>
								<span class="block bg-control px-1 py-3 text-center text-sm font-semibold">
									{t.sexes[value]}
								</span>
							</label>
						{/each}
					</fieldset>
				{:else if step === 'taille'}
					<div class="grid gap-4">
						<!-- La question ne se pose que là où les deux s'emploient. -->
						{#if i18n.locale === 'en' || imperial}
							<fieldset><legend class="sr-only">{t.settings.units}</legend><UnitsChoice /></fieldset>
						{/if}
						{#if imperial}{@render imperialFields()}
						{:else}{#each measures as { key, range } (key)}
							<label class="block">
								<span class="mb-2 block font-semibold">{t.form[key](key === 'height' ? 'cm' : 'kg')}</span>
								<input
									class="field"
									type="number"
									inputmode="numeric"
									min={range.min}
									max={range.max}
									value={draft[key] ?? ''}
									oninput={(event) =>
										(draft![key] = event.currentTarget.value
											? event.currentTarget.valueAsNumber
											: undefined)}
								/>
								<span class="mt-1 block text-sm text-muted">{t.form.range(String(range.min), String(range.max))}</span>
							</label>
						{/each}{/if}
					</div>
				{:else if step === 'morphologie'}
					{@render choices('build', options(BUILDS, t.builds))}
				{:else if step === 'niveau'}
					{@render choices('level', options(LEVELS, t.levels))}
				{:else if step === 'objectif'}
					{@render choices('goal', options(GOALS, t.goals))}
				{:else if step === 'proportions'}
					{#each ['legs', 'arms'] as const as key (key)}
						<fieldset class="card p-5">
							<legend class="float-left font-semibold">{t.form[key]}</legend>
							<p class="clear-both text-sm text-muted">{t.form[`${key}Hint`]}</p>
							<div class="mt-3 grid grid-cols-3 gap-2">
								{#each PROPORTIONS as value (value)}
									<label class="tab">
										<input type="radio" name={key} class="sr-only" {value} bind:group={draft[key]} />
										{t.proportions[key][value]}
									</label>
								{/each}
							</div>
						</fieldset>
					{/each}
				{:else if step === 'rythme'}
					<fieldset class="card p-5">
						<legend class="float-left mb-3 font-semibold">{t.form.sessions}</legend>
						<div class="clear-both grid grid-cols-5 gap-2">
							{#each [2, 3, 4, 5, 6] as value (value)}
								<label class="tab">
									<input type="radio" name="sessions" class="sr-only" {value} bind:group={draft.sessions} />
									{value}
								</label>
							{/each}
						</div>
					</fieldset>
					<fieldset class="card p-5">
						<legend class="float-left mb-3 font-semibold">{t.form.minutes}</legend>
						<div class="clear-both grid grid-cols-3 gap-2">
							{#each [15, 20, 30, 45, 60, 75] as value (value)}
								<label class="tab">
									<input type="radio" name="minutes" class="sr-only" {value} bind:group={draft.minutes} />
									{t.form.minutesValue(value)}
								</label>
							{/each}
						</div>
					</fieldset>
				{:else if step === 'jours'}
					<fieldset class="grid grid-cols-4 gap-2">
						<legend class="sr-only">{t.questions[step].title}</legend>
						{#each t.form.days as label, i (label)}
							<label class="tab min-h-14">
								<input
									type="checkbox"
									class="sr-only"
									aria-label={t.form.dayNames[i]}
									checked={draft.days?.includes(i + 1)}
									onchange={() => (draft!.days = toggle(draft!.days, i + 1))}
								/>
								{label}
							</label>
						{/each}
					</fieldset>
				{:else if step === 'lieux'}
					<fieldset class="space-y-3">
						<legend class="sr-only">{t.questions[step].title}</legend>
						{#each PLACES as value (value)}
							<label class="option">
								<input
									type="checkbox"
									class="sr-only"
									checked={draft.places?.includes(value)}
									onchange={() => (draft!.places = toggle(draft!.places, value))}
								/>
								{t.places[value]}
							</label>
						{/each}
					</fieldset>
				{:else if step === 'materiel'}
					{#if noLoad}<p class="card border-mark p-4">{t.form.youngEquipment}</p>{/if}
					<fieldset class="grid gap-3">
						<legend class="sr-only">{t.questions[step].title}</legend>
						{#each draft.birth ? allowedEquipment(EQUIPMENT, draft.birth, day) : EQUIPMENT as value (value)}
							<label class="option">
								<input
									type="checkbox"
									class="sr-only"
									checked={draft.equipment?.includes(value)}
									onchange={() => (draft!.equipment = toggle(draft!.equipment, value))}
								/>
								{t.equipment[value]}
							</label>
						{/each}
					</fieldset>
				{:else if isQuestion}
					<div class="grid grid-cols-2 gap-3">
						{#each [true, false] as value (value)}
							<button
								type="button"
								class="btn btn-quiet min-h-20 border border-line text-base aria-pressed:border-mark"
								aria-pressed={answered(value)}
								aria-describedby={t.questions[step].help ? 'help' : undefined}
								onclick={() => answer(value)}
							>
								{value ? t.form.yes : t.form.no}
							</button>
						{/each}
					</div>
				{:else if step === 'aide'}
					<fieldset class="space-y-3">
						<legend class="sr-only">{t.questions[step].title}</legend>
						{#each [undefined, ...AIDS] as value (value)}
							<label class="option">
								<input
									type="radio"
									name="aid"
									class="sr-only"
									checked={aid === value}
									onchange={() => {
										const others = draft!.health.conditions.filter((item) => !isAid(item));
										updateHealth({ conditions: value ? [...others, value] : others });
									}}
								/>
								{value ? t.conditions[value] : t.form.noAid}
							</label>
						{/each}
					</fieldset>
				{:else if step === 'membres'}
					{@render conditions([...LIMBS])}
				{:else if step === 'articulations'}
					<div class="stage mx-auto aspect-square max-w-72">
						<JointMap
							sex={draft.sex}
							selected={draft.health.conditions}
							label={t.form.joints}
							sides={draft.health.sides}
							marks={t.sides}
							onpick={pickSpot}
						/>
					</div>
					<p class="text-sm text-muted">{t.form.sideText}</p>
					{@render conditions(asked.filter((item) => (JOINTS as readonly string[]).includes(item)))}
				{:else if step === 'general'}
					{@render conditions(asked.filter((item) => !([...JOINTS, ...LIMBS] as readonly string[]).includes(item) && !isAid(item)))}
				{:else if step === 'grossesse-semaine'}
					<label class="block">
						<span class="mb-2 block font-semibold">{t.form.weeks}</span>
						<input
							class="field"
							type="number"
							inputmode="numeric"
							min="1"
							max={LIMITS.pregnancyWeeks}
							value={weeks}
							onchange={(event) => {
								const typed = event.currentTarget.valueAsNumber;
								const valid = typed >= 1 && typed <= LIMITS.pregnancyWeeks;
								updateHealth({
									details: {
										...draft!.health.details,
										'grossesse-semaine': valid ? addDays(day, -7 * Math.floor(typed)) : undefined
									}
								});
							}}
						/>
						<span class="mt-1 block text-sm text-muted">{t.form.range(String(1), String(LIMITS.pregnancyWeeks))}</span>
					</label>
				{:else if step === 'accouchement-date'}
					<label class="block">
						<span class="mb-2 block font-semibold">{t.form.birthDate}</span>
						<input
							class="field"
							type="date"
							min={addDays(day, -7 * LIMITS.postpartumWeeks)}
							max={day}
							value={draft.health.details['accouchement-date'] ?? ''}
							onchange={(event) => {
								const field = event.currentTarget;
								updateHealth({
									details: {
										...draft!.health.details,
										'accouchement-date': field.value && field.validity.valid ? field.value : undefined
									}
								});
							}}
						/>
					</label>
				{:else if step === 'accord' && result}
					{#if result.blocks.includes('urgence-dos')}
						<div class="card border-danger p-5" role="alert">
							<h2 class="text-danger">{healthText().blocks['urgence-dos'].title}</h2>
							<p class="mt-2">{healthText().blocks['urgence-dos'].text}</p>
						</div>
					{/if}
					<div class="card p-5">
						<h2>{t.form.clearanceFor}</h2>
						<ul class="mt-3 list-disc space-y-2 pl-5 marker:text-mark">
							{#each result.needsClearance as item (item)}
								<li>
									{item in t.conditions
										? t.conditions[item as Condition]
										: t.questions[item as ScreeningQuestion].title}
								</li>
							{/each}
						</ul>
					</div>
					<label class="option">
						<input
							type="checkbox"
							class="sr-only"
							checked={Boolean(draft.health.clearedOn)}
							onchange={(event) =>
								(draft!.health.clearedOn = event.currentTarget.checked ? day : undefined)}
						/>
						{t.form.clearance}
					</label>
					<p class="text-muted">{t.form.clearanceLater}</p>
				{:else if step === 'bilan' && person}
					<p>{t.form.readyText}</p>
					<HealthSummary person={{ ...person, health: { ...person.health, answeredOn: day } }} />
				{/if}
			</div>
			{#if error}<p class="mt-4 font-semibold text-danger" role="alert">{error}</p>{/if}
		</div>
		{/key}

		<div
			class="glass fixed inset-x-0 bottom-0 z-10 border-t border-line pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
		>
			<div class="mx-auto flex max-w-md justify-between gap-3 px-4">
				{#if index > 0}
					<button type="button" class="btn btn-quiet" onclick={back}>{t.form.back}</button>
				{:else if editing || profiles.active}
					<button type="button" class="btn btn-quiet" onclick={cancel}>{t.form.cancel}</button>
				{/if}
				{#if !tooYoung && (!isQuestion || isAnswered(step, draft, day))}
					<button type="submit" class="btn btn-primary ml-auto min-w-40">
						{step === 'avertissement'
							? t.form.start
							: !isLast
								? t.form.next
								: editing
									? t.form.save
									: t.form.finish}
					</button>
				{/if}
			</div>
		</div>
	</form>
{/if}

{#snippet choices(key: 'build' | 'level' | 'goal', items: Choice[])}
	<fieldset class="space-y-3">
		<legend class="sr-only">{t.questions[step].title}</legend>
		{#each items as { value, label, hint } (value)}
			<label class="option">
				<input
					type="radio"
					name={key}
					class="sr-only"
					checked={draft?.[key] === value}
					onchange={() => Object.assign(draft!, { [key]: value })}
				/>
				<span>
					<span class="block font-semibold">{label}</span>
					<span class="block text-sm text-muted">{hint}</span>
				</span>
			</label>
		{/each}
	</fieldset>
{/snippet}

{#snippet conditions(values: Condition[])}
	<fieldset class="grid gap-3">
		<legend class="sr-only">{t.questions[step].title}</legend>
		{#each values as value (value)}
			<label class="option">
				<input
					id="condition-{value}"
					type="checkbox"
					class="sr-only"
					aria-label={t.conditions[value]}
					checked={draft?.health.conditions.includes(value)}
					onchange={() => updateHealth({ conditions: toggle(draft!.health.conditions, value) })}
				/>
				{t.conditions[value]}
			</label>
			{#if isPaired(value) && draft?.health.conditions.includes(value)}
				<fieldset class="appear -mt-1 grid grid-cols-3 gap-2">
					<legend class="sr-only">{t.conditions[value]}{i18n.t.colon} {t.form.whichSide}</legend>
					{#each [...SIDES, 'deux'] as const as side (side)}
						<label class="tab">
							<input
								type="radio"
								name="side-{value}"
								class="sr-only"
								checked={(draft.health.sides?.[value] ?? 'deux') === side}
								onchange={() => pickSide(value, side === 'deux' ? undefined : side)}
							/>{t.sides[side]}
						</label>
					{/each}
				</fieldset>
			{/if}
		{/each}
	</fieldset>
{/snippet}

<style>
	.pick:has(:checked) {
		border-color: var(--mark);
		box-shadow: 0 0 0 1px var(--mark);
	}
	.pick:has(:focus-visible) {
		outline: 2px solid var(--mark);
		outline-offset: 3px;
	}
</style>
