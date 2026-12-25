// Mesure le dossier build/ avec un processeur quatre fois plus lent : npm run build && npm run measure
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { gzipSync } from 'node:zlib';

const port = 4245;
const base = `http://127.0.0.1:${port}`;
const server = spawn('node', [new URL('./serve.mjs', import.meta.url).pathname, String(port)]);
process.on('exit', () => server.kill());
await new Promise((resolve) => server.stdout.once('data', resolve));
const browser = await chromium.launch();
const open = async () => {
	const context = await browser.newContext({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' });
	return context.newPage();
};
const slow = async (page) => (await page.context().newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: 4 });
/** JavaScript reçu à l'ouverture, compressé. */
const weigh = async (page) => {
	const sizes = [];
	const count = (response) => /\.js(\?|$)/.test(response.url()) && sizes.push(response.body().then((body) => gzipSync(body).length));
	page.on('response', count);
	await page.goto(base);
	await page.waitForTimeout(800);
	page.off('response', count);
	return (await Promise.all(sizes)).reduce((sum, size) => sum + size, 0) / 1000;
};
/** Pire profil : tous les lieux, tout le matériel, six séances d'une heure et quart. */
const addProfile = (page) =>
	page.evaluate(async () => {
		const request = indexedDB.open('repnest');
		const db = await new Promise((resolve) => (request.onsuccess = () => resolve(request.result)));
		const now = new Date();
		const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
		const no = Object.fromEntries(['coeur', 'poitrine', 'malaise', 'souffle', 'operation', 'avis'].map((key) => [key, false]));
		const write = db.transaction('profiles', 'readwrite');
		write.objectStore('profiles').put({
			id: 'mesure', name: 'Mesure', createdAt: 1, birth: '1990-01', sex: 'neutre', build: 'intermediaire', legs: 'moyennes', arms: 'moyennes',
			level: 3, goal: 'forme', places: ['maison', 'salle', 'exterieur'], sessions: 6, minutes: 75, days: [],
			equipment: ['elastiques', 'halteres', 'kettlebell', 'barre-banc', 'barre-traction', 'machines', 'velo', 'rameur', 'elliptique', 'batons', 'chien'],
			health: { screening: no, answeredOn: today, conditions: [], details: {} }
		});
		await new Promise((resolve) => (write.oncomplete = resolve));
		db.close();
	});
/** Intervalle entre deux images pendant quatre secondes. */
const frames = (page) =>
	page.evaluate(
		() =>
			new Promise((resolve) => {
				const gaps = [];
				let last = performance.now();
				const start = last;
				const step = (now) => {
					gaps.push(now - last);
					last = now;
					if (now - start < 4000) requestAnimationFrame(step);
					else {
						gaps.sort((a, b) => a - b);
						resolve({ rate: (gaps.length / (now - start)) * 1000, slow: gaps.filter((gap) => gap > 25).length, count: gaps.length });
					}
				};
				requestAnimationFrame(step);
			})
	);

const page = await open();
console.log(`JavaScript au premier lancement : ${(await weigh(page)).toFixed(1)} Ko gzip`);
// La base n'existe qu'après le premier écran.
await page.getByRole('button', { name: 'C’est parti' }).click();
await page.waitForFunction(async () => (await indexedDB.databases()).some(({ name, version }) => name === 'repnest' && version > 1));
await addProfile(page);
console.log(`JavaScript de l'accueil avec un profil : ${(await weigh(page)).toFixed(1)} Ko gzip`);
await page.goto(`${base}/programme`);
const create = page.getByRole('button', { name: 'Créer mon programme' });
await create.waitFor();
await slow(page);
const took = await page.evaluate(
	() =>
		new Promise((resolve) => {
			const button = [...document.querySelectorAll('button')].find((item) => item.textContent.includes('Créer mon programme'));
			const start = performance.now();
			new MutationObserver((_, observer) => {
				if (!document.body.textContent.includes('Semaine 1 sur 26')) return;
				observer.disconnect();
				resolve(performance.now() - start);
			}).observe(document.body, { subtree: true, childList: true, characterData: true });
			button.click();
		})
);
console.log(`Programme de 26 semaines, du bouton à l'affichage : ${Math.round(took)} ms`);
await page.goto(`${base}/programme/w1s1`);
await page.getByRole('button', { name: 'Commencer la séance' }).click();
await page.getByRole('button', { name: 'Démarrer' }).click();
await page.waitForTimeout(500);
const { rate, slow: late, count } = await frames(page);
console.log(`Silhouette animée pendant une série : ${rate.toFixed(1)} images/s, ${late} image(s) en retard sur ${count}`);
await browser.close();
server.kill();
