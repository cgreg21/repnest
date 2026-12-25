// Produit les icônes PNG à partir de static/icons/icon.svg : node scripts/icons.mjs
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const dir = new URL('../static/icons/', import.meta.url);
const svg = await readFile(new URL('icon.svg', dir), 'utf8');
const square = svg.replace(' rx="112"', '');
const maskable = square.replace('<g ', '<g transform="translate(51 51) scale(.8)" ').replace(
	'<circle ',
	'<circle transform="translate(51 51) scale(.8)" '
);
const browser = await chromium.launch();
const jobs = [
	['icon-192.png', svg, 192],
	['icon-512.png', svg, 512],
	['maskable-512.png', maskable, 512],
	['apple-touch-icon.png', square, 180]
];
await Promise.all(
	jobs.map(async ([name, source, size]) => {
		const page = await browser.newPage({ viewport: { width: size, height: size } });
		await page.setContent(`<style>*{margin:0}svg{display:block;width:100vw}</style>${source}`);
		await page.screenshot({ path: new URL(name, dir).pathname, omitBackground: true });
	})
);
await browser.close();
