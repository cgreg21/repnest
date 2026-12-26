import { defineConfig } from '@playwright/test';

// Les tests portent sur le dossier build/ : lancer `npm run build` avant.
/** Un autre port si 4173 est déjà pris : PORT=4180 npm run test:e2e */
const port = Number(process.env.PORT ?? 4173);

export default defineConfig({
	testDir: 'tests/e2e',
	fullyParallel: true,
	workers: 3,
	// Les machines de GitHub sont plus lentes et moins régulières.
	timeout: process.env.CI ? 60_000 : 20_000,
	retries: process.env.CI ? 1 : 0,
	forbidOnly: !!process.env.CI,
	// Sur GitHub, chaque échec devient aussi une annotation, lisible sans ouvrir le journal.
	reporter: process.env.CI ? [['line'], ['github']] : 'line',
	outputDir: 'test-results',
	// Les tests lisent les textes français ; langues.test.ts choisit les autres langues.
	use: { locale: 'fr-FR', actionTimeout: process.env.CI ? 15_000 : 5_000, baseURL: `http://127.0.0.1:${port}`, viewport: { width: 360, height: 800 } },
	webServer: {
		command: `node scripts/serve.mjs ${port}`,
		url: `http://127.0.0.1:${port}`,
		reuseExistingServer: true
	}
});
