import { enDescribe } from './en-describe.ts';
import { esDescribe } from './es-describe.ts';
import { frDescribe, type DescribeMessages } from './fr-describe.ts';
import { i18n, type Locale } from './index.svelte.ts';

const texts: Record<Locale, DescribeMessages> = { fr: frDescribe, en: enDescribe, es: esDescribe };
export const describeText = (): DescribeMessages => texts[i18n.locale];
