import type { FlowId } from '#lib/data/flows.ts';
import type { Custom, CustomPlan } from '#lib/engine/custom.ts';
import type { MiniLog, MiniPlace } from '#lib/engine/mini.ts';
import type { Alarm } from '#lib/engine/pain.ts';
import { act, painStop, reopen, startRun, tick, toLogs, type Action, type Run, type RunContext } from '#lib/engine/player.ts';
import type { Rating, Session } from '#lib/engine/program-types.ts';
import type { Profile } from '#lib/engine/types.ts';
import { profiles, today } from './profiles.svelte.ts';
import { plan } from './program.svelte.ts';
import { current as state } from './run.svelte.ts';

const minutesOf = (done: Run) => Math.max(1, Math.round((Date.now() - done.startedAt) / 60_000));

export const player = {
	async startSession(profile: Profile, session: Session, context: RunContext) {
		await state.load(profile);
		const source = { kind: 'seance', programId: session.programId, sessionId: session.id } as const;
		state.set(startRun(profile.id, source, $state.snapshot(session), context, today(), Date.now()));
		await state.saved();
	},
	/** `flow` : séance guidée, dont les exercices se suivent seuls. */
	async startMini(
		profile: Profile,
		mini: { place: MiniPlace; minutes: number; items: Session['main']; flow?: FlowId },
		context: RunContext
	) {
		await state.load(profile);
		const source = { kind: 'mini', place: mini.place, date: today(), minutes: mini.minutes, ...(mini.flow ? { flow: mini.flow } : {}) } as const;
		// Sans saisie ni progression : ces gestes suivent les mêmes règles qu'un échauffement.
		const content = { warmup: $state.snapshot(mini.items), tests: [], main: [], cooldown: [] };
		state.set(startRun(profile.id, source, content, context, today(), Date.now()));
		await state.saved();
	},
	async startCustom(profile: Profile, { id, name }: Pick<Custom, 'id' | 'name'>, content: CustomPlan['content'], context: RunContext) {
		await state.load(profile);
		const source = { kind: 'perso', customId: id, name } as const;
		state.set(startRun(profile.id, source, $state.snapshot(content), context, today(), Date.now()));
		await state.saved();
	},
	act(action: Action) {
		const now = Date.now();
		if (state.run) state.set(act(tick(state.run, now), action, now));
	},
	tick() {
		if (state.run) state.set(tick(state.run, Date.now()));
	},
	pain(...args: Parameters<typeof painStop> extends [Run, ...infer Rest] ? Rest : never) {
		if (state.run) state.set(painStop(state.run, ...args));
	},
	/** Écran ouvert ou quitté : une série chronométrée que personne n'a suivie est à refaire. */
	settle() {
		if (state.latest) state.set(reopen(state.latest, Date.now()));
	},
	/** Retire de la suite ce qui n'est plus sûr, si le profil a changé depuis le début. */
	keepSafe(safe: (exerciseId: string) => boolean) {
		const { run } = state;
		if (!run || run.phase === 'fin') return;
		const { index } = run;
		if (run.items.every((item, i) => i < index || item.left || safe(item.item.exerciseId))) return;
		const items = run.items.map((item, i) => (i >= index && !safe(item.item.exerciseId) ? { ...item, left: 'passe' as const } : item));
		state.set(items[index]!.left ? act({ ...run, items }, { type: 'passer' }, Date.now()) : { ...run, items });
	},
	/** Enregistre ce qui a été fait et ferme la séance. Sans série faite, rien n'est gardé. */
	async finish(rating: Rating = 'bien') {
		const done = state.run && $state.snapshot(state.run);
		if (!done) return;
		await state.saved();
		if (done.source.kind === 'mini') {
			if (done.results.length > 0) {
				const row: MiniLog = {
					profileId: done.profileId, date: today(), place: done.source.place as MiniPlace, minutes: minutesOf(done),
					exerciseIds: [...new Set(done.results.map((result) => done.items[result.index]!.item.exerciseId))],
					...(done.source.flow ? { flow: done.source.flow } : {})
				};
				await state.addMini(row);
			}
		} else if (done.source.kind === 'perso') {
			if (done.results.length > 0) {
				await plan.keep(toLogs(done, rating, today()));
				await state.addMini({
					profileId: done.profileId, date: today(), place: 'maison', minutes: minutesOf(done), exerciseIds: [], custom: done.source.name
				});
			}
		} else if (done.results.length > 0) {
			await plan.finish(done.source, rating, toLogs(done, rating, today()), minutesOf(done));
		}
		await state.drop(done.profileId);
	},
	/** Arrêt pour raison de santé : les séries faites sont gardées, la séance reste à faire. */
	async abandon() {
		const done = state.run && $state.snapshot(state.run);
		if (!done) return;
		await plan.keep(toLogs(done, 'dur', today()));
		await state.drop(done.profileId);
	},
	/** Bloque les séances, comme une réponse positive au questionnaire de santé. */
	alarm: (profile: Profile, alarm: Alarm | 'grossesse') => {
		const current = $state.snapshot(profile);
		const screening = alarm === 'grossesse' ? current.health.screening : { ...current.health.screening, [alarm]: true };
		return profiles.save({ ...current, health: { ...current.health, screening, clearedOn: undefined } });
	},
	restore: (profile: Profile, health: Profile['health']) =>
		profiles.save({ ...$state.snapshot(profile), health: $state.snapshot(health) })
};
