/** Palettes de couleurs, définies dans src/app.css sous `[data-palette]`. La première est celle d'origine. */
export const PALETTES = ['turquoise', 'bleu', 'indigo', 'violet', 'fuchsia', 'rose', 'cerise', 'cuivre', 'orange', 'jaune', 'citron', 'vert', 'menthe', 'argent'] as const;
export type Palette = (typeof PALETTES)[number];
