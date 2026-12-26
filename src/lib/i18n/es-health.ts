import type { HealthMessages } from './fr-health.ts';

/** Blocages et conseils de santé en espagnol. */
export const esHealth: HealthMessages = {
	blocks: {
		'trop-jeune': {
			title: 'Vuelve un poco más adelante',
			text: 'La aplicación está hecha a partir de los 13 años. Mientras tanto, muévete jugando y haciendo deporte en un club o en la escuela.'
		},
		incomplet: { title: 'Cuestionario por completar', text: 'Faltan respuestas sobre tu salud.' },
		'a-refaire': {
			title: 'Tus respuestas de salud tienen más de un año',
			text: 'Comprueba que siguen siendo correctas antes de continuar.'
		},
		accord: {
			title: 'Hace falta el visto bueno médico',
			text: 'No se propondrá ningún ejercicio hasta que confirmes el visto bueno de un médico.'
		},
		'urgence-dos': {
			title: 'Consulta pronto',
			text: 'Estos signos necesitan una opinión médica rápida. Si te cuesta orinar, notas entumecimiento entre las piernas o pierdes fuerza de repente, llama al 112, al 911 o al número de emergencias de tu país.'
		},
		asthme: {
			title: 'Asma por estabilizar',
			text: 'Acude a tu médico para adaptar el tratamiento. Cuando tu asma esté controlada, cambia tu respuesta.'
		},
		poussee: {
			title: 'Articulación en reposo',
			text: 'Durante un brote de artrosis, la articulación debe descansar. Cuando se haya deshinchado, cambia tu respuesta.'
		},
		'terme-depasse': {
			title: 'Embarazo por actualizar',
			text: 'La fecha prevista del parto ya ha pasado. Actualiza tu situación en el apartado de salud.'
		}
	},
	advice: {
		ado: 'La técnica es lo primero. Nada de pesos máximos, y guarda siempre al menos 2 repeticiones en reserva.',
		'ado-charge': 'Para los ejercicios con peso, pide que te acompañe un adulto cualificado.',
		lombaires:
			'Moverte ayuda a tu espalda: quédate en un recorrido sin dolor. Pérdida de fuerza, dificultad para orinar o entumecimiento entre las piernas: llama al 112, al 911 o al número de emergencias de tu país.',
		cervicales: 'Mira al frente y mantén el cuello largo, sin tirar de la cabeza.',
		hypertension:
			'Suelta el aire durante el esfuerzo, no aguantes nunca la respiración y levántate despacio. Con 180/110 o más en reposo, nada de sesión: contacta con tu médico.',
		asthme: 'Ten tu inhalador de rescate a mano y no te saltes nunca el calentamiento. Evita el esfuerzo con aire frío.',
		diabete:
			'Usa buen calzado y vigila tus pies. Glucosa por encima de 250 mg/dL (14 mmol/L) antes de la sesión: nada de esfuerzo intenso.',
		'diabete-hypo':
			'Mide tu glucosa antes y después de la sesión, y lleva azúcar contigo. Una hipoglucemia puede aparecer varias horas después.',
		surpoids: 'Alarga primero la duración y luego sube la intensidad. Los ejercicios sin impacto cuidan tus articulaciones.',
		arthrose: 'Si una articulación se hincha o está caliente, déjala descansar y cambia tu respuesta aquí.',
		osteoporose: 'La fuerza y el equilibrio son tus aliados. Mantén la espalda recta para inclinarte y para levantar cosas.',
		grossesse:
			'Bebe con regularidad y evita el calor. Para y consulta si tienes sangrado, pérdida de líquido, contracciones regulares y dolorosas, mareo, dolor de cabeza o un gemelo hinchado. Dolor en el pecho: 112, 911 o el número de emergencias de tu país.',
		'post-partum':
			'Vuelve poco a poco, después de tu revisión posparto. Para y consulta si tienes un sangrado inusual, dolor en el vientre o en la cicatriz, o un gemelo hinchado.',
		canne: 'Ten tu bastón y un apoyo sólido a mano. Para los brazos, siéntate.',
		deambulateur: 'Haz los ejercicios de pie frente a una encimera, no solo con el apoyo del andador.',
		bequilles: 'Respeta el apoyo que te permita tu médico o tu fisioterapeuta. Ante la duda, quédate en la silla.',
		fauteuil:
			'Frenos puestos, salvo para rodar. Tus hombros trabajan todo el día: estíralos, tira tanto como empujas y para si te duelen. Alivia a menudo tus puntos de apoyo.',
		moelle:
			'Vacía la vejiga antes de la sesión y evita el calor. Dolor de cabeza muy fuerte, sudores o cara enrojecida: para, quédate con el tronco bien erguido y llama al 112, al 911 o al número de emergencias de tu país. Mide el esfuerzo por tu habla, no por tu pulso.',
		'un-bras':
			'Tu brazo hábil trabaja todo el día: varía los gestos, usa poco peso y déjalo descansar si duele. Fortalece también la espalda y el abdomen, para mantener el tronco erguido.',
		'amputation-jambe':
			'Túmbate boca abajo cada día si puedes, para mantener la cadera flexible. Mira la piel antes y después de la sesión: si hay rojez, herida o hinchazón, déjala descansar y enséñasela a tu equipo médico.',
		hemiplegie:
			'Mueve también el lado débil, sin tirar del hombro. Cara caída, brazo sin fuerza o dificultad para hablar de repente: llama enseguida al 112, al 911 o al número de emergencias de tu país.',
		senior: 'Ten un apoyo estable a mano para los ejercicios de equilibrio.',
		chute: 'Cuéntale tu caída a tu médico: puede proponerte un programa supervisado. Aquí, mantén siempre una mano en un apoyo.',
		reprise: 'Sigue primero las indicaciones de tu médico: van antes que las de la aplicación.'
	},
	summary: {
		health: 'Reglas de seguridad',
		allowed: 'Puedes empezar',
		maxIntensity: 'Esfuerzo máximo',
		intensities: { legere: 'Ligero', moderee: 'Moderado', elevee: 'Alto' },
		reserve: 'Repeticiones en reserva',
		reserveValue: (value) => `Al menos ${value}`,
		loads: 'Pesos',
		loadValues: { aucune: 'Ninguno', legeres: 'Ligeros', normales: 'Según tu nivel' },
		advice: 'Para recordar',
		update: 'Actualizar mis respuestas'
	}
};
