// Applique le thème avant le premier affichage pour éviter un flash.
(function () {
	var theme = 'dark';
	var palette = 'turquoise';
	try {
		theme = localStorage.getItem('theme') || 'dark';
		palette = localStorage.getItem('palette') || palette;
	} catch (e) {}
	var dark =
		theme === 'dark' || (theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
	document.documentElement.dataset.theme = dark ? 'dark' : 'light';
	document.documentElement.dataset.palette = palette;
})();
