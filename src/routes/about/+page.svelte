<script lang="ts">
	import InfoPage from '$lib/components/InfoPage.svelte';
</script>

<InfoPage
	path="/about"
	title="About and contact"
	description="Who builds smrt, how it is licensed, and how to reach the maintainers."
>
	<p>
		smrt is an open source TypeScript framework for building applications whose business objects
		generate their own database layer, REST API, CLI, MCP tools and AI operations. It is built by
		<a href="https://happyvertical.com">HappyVertical</a> and released under the MIT license.
	</p>
	<h2>Get help</h2>
	<p>
		Support is community best effort through
		<a href="https://github.com/happyvertical/smrt/discussions">GitHub Discussions</a> and
		<a href="https://github.com/happyvertical/smrt/issues">Issues</a>. There is no public response
		time.
	</p>
	<h2>Report a security problem</h2>
	<p>
		Use <a href="https://github.com/happyvertical/smrt/security/advisories/new"
			>private vulnerability reporting</a
		>
		instead of a public issue. See the
		<a href="https://github.com/happyvertical/smrt/blob/main/SECURITY.md">security policy</a>.
	</p>
	<h2>Contribute</h2>
	<p>
		Read <a href="https://github.com/happyvertical/smrt/blob/main/CONTRIBUTING.md">CONTRIBUTING</a>
		and open a pull request.
	</p>
</InfoPage>
