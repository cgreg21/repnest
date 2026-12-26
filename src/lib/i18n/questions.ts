import { enQuestions } from './en-questions.ts';
import { esQuestions } from './es-questions.ts';
import { frQuestions, type QuestionMessages } from './fr-questions.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, QuestionMessages> = { fr: frQuestions, en: enQuestions, es: esQuestions };
export const questionText = (): QuestionMessages => texts[i18n.locale];
