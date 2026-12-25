// Sert le dossier build/ comme un hébergeur statique : node scripts/serve.mjs [port]
// Après `npm run build:pages`, il imite GitHub Pages : sous-dossier BASE_PATH, et 404.html (statut 404)
// pour toute adresse inconnue.
import { existsSync } from 'node:fs';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { gzipSync } from 'node:zlib';

const root = new URL('../build/', import.meta.url).pathname;
const base = process.env.BASE_PATH ?? '';
const pages = existsSync(join(root, '404.html'));
const port = Number(process.argv[2] ?? 4173);
const types = {
	'.html': 'text/html; charset=utf-8',
	'.js': 'text/javascript',
	'.css': 'text/css',
	'.json': 'application/json',
	'.svg': 'image/svg+xml',
	'.png': 'image/png',
	'.woff': 'font/woff',
	'.woff2': 'font/woff2',
	'.webmanifest': 'application/manifest+json'
};

createServer(async (request, response) => {
	const asked = normalize(decodeURIComponent(new URL(request.url, 'http://x').pathname));
	if (!asked.startsWith(`${base}/`)) return void response.writeHead(404).end();
	const path = asked.slice(base.length);
	const send = async (file, status = 200) => {
		// Compressé comme chez un vrai hébergeur. Les polices et les images le sont déjà.
		const zip = !/\.(woff2?|png)$/.test(file) && /\bgzip\b/.test(request.headers['accept-encoding'] ?? '');
		const content = await readFile(join(root, file));
		const body = zip ? gzipSync(content) : content;
		response.writeHead(status, {
			...(zip ? { 'content-encoding': 'gzip' } : {}),
			vary: 'accept-encoding',
			'content-type': types[extname(file)] ?? 'application/octet-stream',
			'cache-control': file.startsWith('/_app/immutable/')
				? 'public, max-age=31536000, immutable'
				: 'no-cache'
		});
		response.end(body);
	};
	try {
		if (extname(path)) await send(path);
		else if (pages && path !== '/') await send('/404.html', 404);
		else await send('/index.html');
	} catch {
		response.writeHead(404).end();
	}
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}`));
