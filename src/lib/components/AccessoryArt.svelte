<script lang="ts" module>
	import type { AccessoryId } from '#lib/data/accessories.ts';

	/** `corps` : l'objet. `plein` : ce qu'on y met ou ce qu'on ajoute. `trait` : un détail au trait. */
	type Part = readonly [role: 'corps' | 'plein' | 'trait', d: string];
	const bottle = (x: number): Part[] => [
		['corps', `M${x + 9} 18h8v9c0 5 7 7 7 15v8c0 3-3 4-3 6s3 3 3 6v18q0 5-5 5h-12q-5 0-5-5v-18c0-3 3-4 3-6s-3-3-3-6v-8c0-8 7-10 7-15z`],
		['plein', `M${x + 2} 44h22v6c0 3-3 4-3 6s3 3 3 6v18q0 5-5 5h-12q-5 0-5-5v-18c0-3 3-4 3-6s-3-3-3-6z`],
		['corps', `M${x + 8} 13h10v7h-10z`]
	];
	const bag = (x: number, y: number): Part[] => [
		['corps', `M${x} ${y + 3}q14-6 28 0q4 9 0 18q-14 5-28 0q-4-9 0-18z`],
		['plein', `M${x + 1} ${y + 11}q13-4 26 0q2 5-1 9q-12 3-24 0q-3-4-1-9z`],
		['trait', `M${x + 1} ${y + 6}q13-5 26 0`]
	];
	const tote = (x: number): Part[] => [
		['trait', `M${x + 9} 44c0-26 18-26 18 0`],
		['plein', `M${x + 8} 34h6v12h-6zM${x + 21} 37h6v10h-6z`],
		['corps', `M${x} 43h36l-3 43h-30z`],
		['trait', `M${x + 8} 62h20`]
	];
	const DRAWINGS: Record<AccessoryId, readonly Part[]> = {
		bouteilles: [...bottle(20), ...bottle(54)],
		bidon: [
			['corps', 'M34 14h14v8h-14z'],
			['corps', 'M30 24h22c20 0 26 8 26 20v38q0 6-6 6h-44q-6 0-6-6v-46q0-12 8-12zM50 34c10 0 16 3 16 12h-16z'],
			['plein', 'M22 54h56v28q0 6-6 6h-44q-6 0-6-6z'],
			['trait', 'M22 68h10M22 78h10']
		],
		sac: [
			['trait', 'M42 20c0-10 16-10 16 0'],
			['corps', 'M28 38c0-14 10-20 22-20s22 6 22 20v44q0 6-6 6h-32q-6 0-6-6z'],
			['plein', 'M35 58h30v22q0 3-3 3h-24q-3 0-3-3z'],
			['trait', 'M35 66h30M34 42q16 6 32 0'],
			['corps', 'M20 50q0-6 8-6v30q-8 0-8-6zM80 50q0-6-8-6v30q8 0 8-6z']
		],
		lest: [...bag(36, 18), ...bag(18, 48), ...bag(54, 48)],
		cabas: [...tote(10), ...tote(54)],
		baton: [
			['corps', 'M14 80l66-66 6 6-66 66z'],
			['plein', 'M26 68l12-12 6 6-12 12zM56 38l12-12 6 6-12 12z'],
			['plein', 'M11 83l5-5 6 6-5 5q-3 2-5-1t-1-5zM78 16l5-5q3-2 5 1t1 5l-5 5z']
		],
		glisseurs: [
			['corps', 'M8 66c0-9 10-14 22-14s22 5 22 14-10 14-22 14-22-5-22-14z'],
			['plein', 'M14 63c0-6 7-9 16-9s16 3 16 9-7 9-16 9-16-3-16-9z'],
			['corps', 'M48 40c0-9 10-14 22-14s22 5 22 14-10 14-22 14-22-5-22-14z'],
			['plein', 'M54 37c0-6 7-9 16-9s16 3 16 9-7 9-16 9-16-3-16-9z'],
			['trait', 'M10 88h28M62 66h26']
		],
		coussin: [
			['corps', 'M22 34h56c7 0 12 7 12 17s-5 17-12 17h-56z'],
			['corps', 'M22 34c7 0 12 7 12 17s-5 17-12 17-12-7-12-17 5-17 12-17z'],
			['trait', 'M22 42c4 0 6 4 6 9s-2 9-6 9-6-4-6-9q0-5 4-5t4 5'],
			['plein', 'M46 34h7q4 17 0 34h-7q4-17 0-34zM68 34h7q4 17 0 34h-7q4-17 0-34z']
		],
		serviette: [
			['corps', 'M22 44q28 10 56 0v14q-28 10-56 0z'],
			['trait', 'M34 50v10M66 50v10'],
			['plein', 'M12 51q0-10 9-10t9 10-9 10-9-10zM70 51q0-10 9-10t9 10-9 10-9-10z'],
			['corps', 'M14 58l-8 14 8-3 4 6 4-15zM86 58l8 14-8-3-4 6-4-15z']
		],
		corde: [
			['trait', 'M27 36c0 20-10 22-4 36M73 36c0 20 10 22 4 36'],
			['corps', 'M22 10h10v28h-10zM68 10h10v28h-10z'],
			['trait', 'M22 18h10M22 26h10M68 18h10M68 26h10'],
			['plein', 'M14 78a10 10 0 1 1 20 0a10 10 0 1 1-20 0zM66 78a10 10 0 1 1 20 0a10 10 0 1 1-20 0z']
		],
		ligne: [
			['corps', 'M4 88l22-62h48l22 62z'],
			['plein', 'M46 88l1.500-62h5l1.500 62z'],
			['trait', 'M20 68h18M62 68h18M28 48h12M60 48h12']
		],
		tapis: [
			['trait', 'M8 82h84M14 88h72'],
			['corps', 'M10 62h80v14h-80z'],
			['plein', 'M10 48h80v14h-80z'],
			['corps', 'M10 34h72q8 0 8 7t-8 7h-72z'],
			['trait', 'M18 41h58']
		],
		boudin: [
			['corps', 'M20 50l-12-9q-3 9 0 18zM80 50l12-9q3 9 0 18z'],
			['corps', 'M28 34h44q10 0 10 16t-10 16h-44q-10 0-10-16t10-16z'],
			['plein', 'M40 34h20q5 16 0 32h-20q5-16 0-32z'],
			['trait', 'M20 45v10M80 45v10M29 42q3 8 0 16M71 42q3 8 0 16']
		],
		chevilleres: [
			['corps', 'M34 8h20v46q0 6 6 8l18 8q8 4 8 14h-52z'],
			['plein', 'M29 34q15-5 30 0q3 8 0 17q-15 5-30 0q-3-9 0-17z'],
			['trait', 'M39 33v19M49 33v19M34 78h50']
		],
		balle: [
			['corps', 'M20 52a30 30 0 1 1 60 0a30 30 0 1 1-60 0z'],
			['plein', 'M26 34q24 14 48 0q6 8 6 18q-30 16-60 0q0-10 6-18z'],
			['trait', 'M30 74q20 9 40 0']
		],
		echelle: [
			['corps', 'M16 90l16-76h36l16 76z'],
			['plein', 'M22 62l3.500-17h49l3.500 17z'],
			['trait', 'M29 28h42M25.500 45h49M22 62h56M18.500 78h63']
		],
		obstacles: [
			['corps', 'M12 52h20v32h-20zM68 52h20v32h-20z'],
			['plein', 'M10 40h80q4 0 4 6t-4 6h-80q-4 0-4-6t4-6z'],
			['trait', 'M88 40q-4 6 0 12M12 68h20M68 68h20']
		],
		carre: [
			['corps', 'M8 58l36-22 48 14-34 26z'],
			['plein', 'M8 58l50 18v8l-50-18z'],
			['corps', 'M58 76l34-26v8l-34 26z'],
			['trait', 'M20 51l49 16M34 42l48 15']
		],
		sangle: [
			['trait', 'M26 30c-14 30 6 50 24 50s38-20 24-50'],
			['corps', 'M18 14h14q4 0 4 4v10q0 4-4 4h-14q-4 0-4-4v-10q0-4 4-4zM21 19v8h8v-8zM68 14h14q4 0 4 4v10q0 4-4 4h-14q-4 0-4-4v-10q0-4 4-4zM71 19v8h8v-8z'],
			['plein', 'M34 70q16 12 32 0l4 8q-20 15-40 0z']
		],
		brique: [
			['corps', 'M14 66h68q6 0 6 8t-6 8h-68q5-8 0-16z'],
			['plein', 'M18 50h66q6 0 6 8t-6 8h-66q5-8 0-16z'],
			['corps', 'M12 34h70q6 0 6 8t-6 8h-70q5-8 0-16z'],
			['trait', 'M34 34v48M66 34v48M42 28q8-10 8 6q0-16 8-6']
		],
		enrouleur: [
			['trait', 'M50 26v26'],
			['corps', 'M8 16h84q4 0 4 5t-4 5h-84q-4 0-4-5t4-5z'],
			['plein', 'M43 14h14v14h-14z'],
			['corps', 'M46 50h8v7c0 4 6 5 6 12v18q0 5-5 5h-10q-5 0-5-5v-18c0-7 6-8 6-12z'],
			['plein', 'M40 72h20v15q0 5-5 5h-10q-5 0-5-5z']
		]
	};
</script>

<script lang="ts">
	/** Décor : le texte à côté dit tout. */
	let { id, class: className = '' }: { id: AccessoryId; class?: string } = $props();
	const uid = $props.id();
</script>

<svg viewBox="0 0 100 100" class={className} aria-hidden="true">
	<defs>
		<linearGradient id="{uid}-fill" x1="0" y1="0" x2="1" y2="1">
			<stop class="from" offset="0" />
			<stop class="to" offset="1" />
		</linearGradient>
	</defs>
	{#each DRAWINGS[id] as [role, d], i (i)}<path class={role} {d} fill-rule="evenodd" fill={role === 'plein' ? `url(#${uid}-fill)` : undefined} />{/each}
</svg>

<style>
	svg {
		display: block;
	}
	path {
		stroke: var(--ink);
		stroke-width: 1.75;
		stroke-linejoin: round;
		stroke-linecap: round;
	}
	.corps {
		fill: var(--control);
	}
	.trait {
		fill: none;
	}
	.from {
		stop-color: var(--accent-2);
	}
	.to {
		stop-color: var(--accent-1);
	}
</style>
