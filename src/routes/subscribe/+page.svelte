<script lang="ts">
	import InfoPage from '$lib/components/InfoPage.svelte';
</script>

<InfoPage
	path="/subscribe"
	title="Subscribe to releases"
	description="Follow smrt releases through a feed or GitHub notifications."
>
	<p>There is no mailing list and no tracking. Pick the channel you already use.</p>
	<h2>Feed</h2>
	<p>
		<a href="https://github.com/happyvertical/smrt/releases.atom">Releases Atom feed</a>
		works in any feed reader.
	</p>
	<h2>GitHub</h2>
	<p>
		On the <a href="https://github.com/happyvertical/smrt">repository</a>, choose Watch, then
		Custom, then Releases.
	</p>
	<h2>Packages</h2>
	<p>
		Run <code>pnpm outdated "@happyvertical/*"</code> in your project to see newer versions.
	</p>
</InfoPage>
