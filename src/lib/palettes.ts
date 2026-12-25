/** Palettes de couleurs, définies dans src/app.css sous `[data-palette]`. La première est celle d'origine. */
export const PALETTES = ['turquoise', 'bleu', 'violet', 'rose', 'orange', 'vert'] as const;
export type Palette = (typeof PALETTES)[number];
