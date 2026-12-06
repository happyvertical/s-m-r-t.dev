<script lang="ts">
	import InfoPage from '$lib/components/InfoPage.svelte';
</script>

<InfoPage
	path="/changelog"
	title="Changelog"
	description="Where to read release notes for each smrt version."
>
	<p>
		Each release has generated notes on GitHub, listing the merged pull requests since the previous
		version.
	</p>
	<p><a href="https://github.com/happyvertical/smrt/releases">Read the release notes</a></p>
	<p>
		Packages release together at one version. While the version is below 1.0, a breaking change
		raises the minor version. To follow releases, see <a href="/subscribe">Subscribe</a>.
	</p>
</InfoPage>
