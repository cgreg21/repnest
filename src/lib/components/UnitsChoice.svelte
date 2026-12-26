<script lang="ts">
	import { profileText } from '#lib/i18n/profile.ts';
	import { settings } from '#lib/state/settings.svelte.ts';
	import { units } from '#lib/state/units.svelte.ts';
	import { UNITS } from '#lib/units.ts';
</script>

<div class="grid grid-cols-2 gap-2">
	{#each UNITS as value (value)}
		<label class="tab">
			<input type="radio" name="units" class="sr-only" {value} checked={units.system === value} onchange={() => settings.set('units', value)} />
			{profileText().settings.unitNames[value]}
		</label>
	{/each}
</div>
