import { defineConfig } from '@playwright/test';
import common from './playwright.config.ts';

// Contrôle du site tel que GitHub Pages le sert : npm run build:pages && npm run test:pages, avec BASE_PATH.
export default defineConfig({
	...common,
	testDir: 'tests/pages',
	use: { ...common.use, baseURL: 'http://127.0.0.1:4174' },
	webServer: { command: 'node scripts/serve.mjs 4174', url: `http://127.0.0.1:4174${process.env.BASE_PATH ?? ''}/`, reuseExistingServer: false }
});
