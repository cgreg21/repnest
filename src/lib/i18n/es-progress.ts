import type { ProgressMessages } from './fr-progress.ts';

const plural = (count: number, one: string, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;
const number = (value: number) => String(Math.round(value * 10) / 10).replace('.', ',');
const reps = (count: number) => plural(count, 'repetición', 'repeticiones');

export const esProgress: ProgressMessages = {
	number,
	empty: 'Tu progreso aparecerá aquí desde tu primera sesión o minisesión.',
	emptyAction: 'Ver mi día',
	level: (level) => `Nivel ${level}`,
	points: (points, to) => `${points} de ${to} puntos`,
	levelText: 'Una sesión da 10 puntos, una minisesión 3. Un día de descanso nunca los quita.',
	totals: { sessions: 'Sesiones', minis: 'Minisesiones', hours: 'Horas' },
	muscles: {
		title: 'Músculos trabajados',
		text: 'En los últimos 7 días, en series.',
		none: 'Nada en los últimos 7 días. El descanso también cuenta.',
		front: 'Músculos trabajados, vistos por delante',
		back: 'Músculos trabajados, vistos por detrás',
		legend: 'Vivo: músculo principal. Oscuro: músculo que ayuda.'
	},
	range: 'Periodo',
	ranges: { 13: '3 meses', 26: '6 meses' },
	weekOf: (day) => `Semana del ${day}`,
	thisWeek: 'Esta semana',
	review: {
		span: (from, to) => `Del ${from} al ${to}`,
		done: (count) => (count === 1 ? 'sesión terminada' : 'sesiones terminadas'),
		time: 'de entrenamiento',
		minis: (count) => `y ${plural(count, 'minisesión', 'minisesiones')}`
	},
	regularity: 'Constancia',
	activeDays: (count) => plural(Math.round(count), 'día activo', 'días activos'),
	volume: 'Volumen',
	volumeBy: 'Medida del volumen',
	sets: 'Series',
	minutes: 'Minutos',
	setsValue: (count) => `${plural(Math.round(count), 'serie')} de fuerza`,
	minutesValue: (count) => `${plural(Math.round(count), 'minuto')} de actividad`,
	numbers: 'Ver las cifras',
	week: 'Semana',
	date: 'Fecha',
	value: 'Valor',
	exercise: {
		title: 'Evolución por ejercicio',
		last: 'Última vez',
		curve: 'Toda la gráfica',
		recent: (name) => `Últimas veces, ${name}`,
		choose: 'Ejercicio',
		none: 'La gráfica aparece cuando un ejercicio se ha hecho dos veces con la aplicación.',
		reps: (value) => reps(Math.round(value)),
		since: (first) => `Al principio: ${first}`,
		chart: (name) => `Evolución, ${name}`
	},
	records: {
		title: 'Récords',
		none: 'Tu primer récord llegará cuando superes la primera vez.',
		before: (value) => `Antes: ${value}`,
		more: (count) => `Ver ${plural(count, 'récord más', 'récords más')}`
	},
	tests: {
		title: 'Pruebas',
		text: 'Medidas en las semanas 1, 13 y 26, siempre con margen.',
		none: 'Los resultados de tu primera prueba aparecerán aquí.',
		change: (value) => `${value} desde la primera`,
		same: 'Igual que la primera'
	},
	best: ({ amount, load }, unit, duration) => {
		const value = unit === 'reps' ? reps(amount) : duration(amount);
		return load ? `${unit === 'reps' ? `${amount} ×` : `${value},`} ${load}` : value;
	}
};
