<script lang="ts">
	import InfoPage from '$lib/components/InfoPage.svelte';
</script>

<InfoPage
	path="/status"
	title="Status and incidents"
	description="smrt is a library with no hosted service; where to check dependencies and report problems."
>
	<p>
		smrt is a library, not a hosted service. There is no application to be up or down. The things
		that can fail for you are this documentation site, the package registries and GitHub.
	</p>
	<h2>Check</h2>
	<ul>
		<li><a href="https://www.githubstatus.com">GitHub status</a></li>
		<li><a href="https://status.npmjs.org">npm status</a></li>
	</ul>
	<h2>Report a problem</h2>
	<p>
		If this site or a package download fails, open an
		<a href="https://github.com/happyvertical/smrt/issues">issue</a>. A bad release is announced in
		the <a href="https://github.com/happyvertical/smrt/releases">release notes</a> and on the affected
		issue, and fixed by a new patch release.
	</p>
</InfoPage>
