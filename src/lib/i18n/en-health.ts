import type { HealthMessages } from './fr-health.ts';

/** Blocages et conseils de santé en anglais. */
export const enHealth: HealthMessages = {
	blocks: {
		'trop-jeune': {
			title: 'Come back a little later',
			text: 'The app is made for ages 13 and up. Until then, move by playing and doing sports at a club or at school.'
		},
		incomplet: { title: 'Questionnaire to complete', text: 'Some answers about your health are missing.' },
		'a-refaire': {
			title: 'Your health answers are over a year old',
			text: 'Check that they are still right before you continue.'
		},
		accord: {
			title: 'Medical clearance needed',
			text: 'No exercise will be offered until you confirm a doctor’s clearance.'
		},
		'urgence-dos': {
			title: 'See a doctor soon',
			text: 'These signs need prompt medical advice. If you have trouble urinating, numbness between your legs or sudden loss of strength, call 112, 911 or your local emergency number.'
		},
		asthme: {
			title: 'Asthma to get under control',
			text: 'See your doctor to adjust your treatment. Once your asthma is controlled, change your answer.'
		},
		poussee: {
			title: 'Joint at rest',
			text: 'During an osteoarthritis flare-up, the joint needs rest. Once the swelling has gone down, change your answer.'
		},
		'terme-depasse': {
			title: 'Pregnancy to update',
			text: 'Your due date has passed. Update your situation in the health section.'
		}
	},
	advice: {
		ado: 'Technique comes first. No maximal weights, and always keep at least 2 reps in reserve.',
		'ado-charge': 'For exercises with weights, have a qualified adult with you.',
		lombaires:
			'Moving helps your back: stay in a pain-free range. Loss of strength, trouble urinating or numbness between your legs: call 112, 911 or your local emergency number.',
		cervicales: 'Look straight ahead and keep your neck long, without pulling on your head.',
		hypertension:
			'Breathe out during the effort, never hold your breath, and get up slowly. At 180/110 or more at rest, no session: contact your doctor.',
		asthme: 'Keep your rescue inhaler within reach and never skip the warm-up. Avoid exercising in cold air.',
		diabete:
			'Wear good shoes and check your feet. Blood sugar above 250 mg/dL (14 mmol/L) before the session: no intense effort.',
		'diabete-hypo':
			'Check your blood sugar before and after the session, and keep sugar on you. A low can happen several hours later.',
		surpoids: 'Increase the duration first, then the intensity. Low-impact exercises are easier on your joints.',
		arthrose: 'If a joint swells or feels hot, rest it and change your answer here.',
		osteoporose: 'Strength and balance work are your allies. Keep your back straight to bend over and to lift.',
		grossesse:
			'Drink regularly and avoid heat. Stop and see a doctor if you have bleeding, fluid loss, regular and painful contractions, dizziness, a headache or a swollen calf. Chest pain: 112, 911 or your local emergency number.',
		'post-partum':
			'Get back into it gently, after your postnatal check-up. Stop and see a doctor if you have unusual bleeding, pain in your belly or scar, or a swollen calf.',
		canne: 'Keep your cane and a solid support within reach. For arm exercises, sit down.',
		deambulateur: 'Do standing exercises facing a countertop, not leaning on the walker alone.',
		bequilles: 'Follow the weight-bearing limits set by your doctor or physical therapist. If in doubt, stay seated.',
		fauteuil:
			'Brakes on, unless you are rolling. Your shoulders work all day: stretch them, pull as much as you push, and stop if they hurt. Relieve your pressure points often.',
		moelle:
			'Empty your bladder before the session and avoid heat. Severe headache, sweating or flushed face: stop, stay sitting upright and call 112, 911 or your local emergency number. Judge the effort by your speech, not your pulse.',
		'un-bras':
			'Your working arm is busy all day: vary the movements, keep the weight light and rest it if it hurts. Strengthen your back and belly too, to stay upright.',
		'amputation-jambe':
			'Lie on your front every day if you can, to keep your hip flexible. Check your skin before and after the session: if you see redness, a sore or swelling, rest it and show it to your care team.',
		hemiplegie:
			'Move your weaker side too, without pulling on the shoulder. Sudden drooping face, arm weakness or trouble speaking: call 112, 911 or your local emergency number right away.',
		senior: 'Keep a sturdy support within reach for balance exercises.',
		chute: 'Tell your doctor about your fall: they can suggest a supervised program. Here, always keep one hand on a support.',
		reprise: 'Follow your doctor’s instructions first: they come before the app’s.'
	},
	summary: {
		health: 'Safety rules',
		allowed: 'You can start',
		maxIntensity: 'Maximum effort',
		intensities: { legere: 'Light', moderee: 'Moderate', elevee: 'High' },
		reserve: 'Reps in reserve',
		reserveValue: (value) => `At least ${value}`,
		loads: 'Weights',
		loadValues: { aucune: 'None', legeres: 'Light', normales: 'Based on your level' },
		advice: 'Keep in mind',
		update: 'Update my answers'
	}
};
