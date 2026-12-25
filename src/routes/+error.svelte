<script lang="ts">
	import { page } from '$app/state';
	import { i18n } from '#lib/i18n/index.svelte.ts';
	import { pathTo } from '#lib/path.ts';
</script>

<h1>
	{page.status === 404 ? i18n.t.error.notFound : i18n.t.error.generic}
</h1>
<a class="btn btn-primary mt-6" href={pathTo('/')}>{i18n.t.error.home}</a>
