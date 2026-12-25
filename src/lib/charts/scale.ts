/** Graduations rondes qui couvrent les valeurs, quatre intervalles au plus. */
export function ticks(min: number, max: number, whole = true): number[] {
	const span = max - min || Math.max(1, Math.abs(max) * 0.1);
	const raw = span / 4;
	const power = 10 ** Math.floor(Math.log10(raw));
	const step = [1, 2, 5, 10].map((unit) => unit * power).find((unit) => unit >= raw - 1e-9)!;
	const size = whole ? Math.max(1, Math.round(step)) : step;
	const from = Math.floor(min / size) * size;
	const to = Math.max(from + size, Math.ceil(max / size - 1e-9) * size);
	return Array.from({ length: Math.round((to - from) / size) + 1 }, (_, i) => Math.round((from + i * size) * 1000) / 1000);
}
