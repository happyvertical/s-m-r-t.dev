<script lang="ts">
	import { asset } from '$app/paths';
	import { SITE_HOST, siteUrl } from '$lib/site';
	import SEO from '$lib/components/SEO.svelte';

	const lockups = [
		{
			name: 'Light lockup (default)',
			note: 'Use on warm parchment and light surfaces.',
			svg: '/brand/logo/smrt-lockup-light.svg',
			png: '/brand/logo/png/smrt-lockup-light.png',
			surface: 'light'
		},
		{
			name: 'Dark lockup',
			note: 'Use on charcoal and dark surfaces.',
			svg: '/brand/logo/smrt-lockup-dark.svg',
			png: '/brand/logo/png/smrt-lockup-dark.png',
			surface: 'dark'
		},
		{
			name: 'Monochrome lockup',
			note: 'One-color print and light monochrome layouts.',
			svg: '/brand/logo/smrt-lockup-mono.svg',
			png: '/brand/logo/png/smrt-lockup-mono.png',
			surface: 'light'
		},
		{
			name: 'Reversed monochrome lockup',
			note: 'One-color white lockup for dark backgrounds.',
			svg: '/brand/logo/smrt-lockup-mono-reversed.svg',
			png: '/brand/logo/png/smrt-lockup-mono-reversed.png',
			surface: 'dark'
		}
	];

	const marks = [
		{
			name: 'Flame mark',
			note: 'Standalone mark where the name is already nearby.',
			svg: '/brand/logo/smrt-mark.svg',
			png: '/brand/logo/png/smrt-mark.png',
			surface: 'light'
		},
		{
			name: 'Small flame (32 px and below)',
			note: 'Heavier ember and frame strokes stay crisp at 16 px.',
			svg: '/brand/logo/smrt-mark-small.svg',
			png: '/brand/logo/png/smrt-mark.png',
			surface: 'dark'
		},
		{
			name: 'Monochrome mark',
			note: 'Black mark for one-color print.',
			svg: '/brand/logo/smrt-mark-mono.svg',
			png: '/brand/logo/png/smrt-mark-mono.png',
			surface: 'light'
		},
		{
			name: 'Reversed monochrome mark',
			note: 'White mark for one-color dark placement.',
			svg: '/brand/logo/smrt-mark-mono-reversed.svg',
			png: '/brand/logo/png/smrt-mark-mono-reversed.png',
			surface: 'dark'
		}
	];

	const tokens = [
		{ token: 'bg', role: 'Page canvas', light: '#f5ecdc', dark: '#171311' },
		{ token: 'surface', role: 'Elevated cards and panels', light: '#fcf6ea', dark: '#211b18' },
		{ token: 'text', role: 'Primary body copy', light: '#4a3b30', dark: '#d2c6ba' },
		{ token: 'heading', role: 'Display and section headings', light: '#241812', dark: '#fbf3ea' },
		{ token: 'muted', role: 'Secondary labels and captions', light: '#6f5f52', dark: '#9c8f83' },
		{ token: 'accent', role: 'Primary interactive accent', light: '#8a5300', dark: '#f2a817' },
		{
			token: 'accent-soft',
			role: 'Soft highlight and dark button text',
			light: '#8a5300',
			dark: '#f8cf7a'
		},
		{ token: 'line', role: 'Hairline dividers', light: '#d3c3a8', dark: '#40352e' }
	];

	const contrast = [
		{ pair: 'Body text on page and surface', light: '9.1 : 1', dark: '10.2 : 1' },
		{ pair: 'Headings on page and surface', light: '14.8 : 1', dark: '15.5 : 1' },
		{ pair: 'Muted text on page and surface', light: '5.2 : 1', dark: '5.4 : 1' },
		{ pair: 'Accent text on page and surface', light: '5.4 : 1', dark: '8.4 : 1' },
		{ pair: 'Button text on filled button', light: '7.7 : 1', dark: '7.6 : 1' }
	];

	const fonts = [
		{
			role: 'Display',
			family: 'Space Grotesk',
			usage: 'Headlines and display titles. Wordmarks ship as SVG outlines.'
		},
		{
			role: 'Body',
			family: 'Inter',
			usage: 'UI controls, navigation, and documentation prose.'
		},
		{
			role: 'Code',
			family: 'JetBrains Mono',
			usage: 'CLI commands, schemas, package names, and tabular metrics.'
		}
	];
</script>

<SEO
	title="Brand kit"
	description="Official smrt Design Pack: flame-with-glasses lockups, charcoal-gold color tokens, Space Grotesk, Inter, and JetBrains Mono typography, social share cards, and copy rules."
	url={siteUrl('/brand')}
/>

<article class="brand-page">
	<header class="hero">
		<p class="kicker">Brand kit</p>
		<h1>smrt Design Pack</h1>
		<p class="sub">
			Everything that identifies <b>smrt</b> across docs, packages, and marketing surfaces: the flame-with-glasses
			mark, the charcoal-gold palette, self-hosted typography, and plain-voice copy rules.
		</p>
		<div class="downloads">
			<a class="btn" href={asset('/brand/tokens.json')} download="smrt-tokens.json">
				Download tokens.json
			</a>
			<a class="btn quiet" href={asset('/brand/tokens.css')} download="smrt-tokens.css">
				Download tokens.css
			</a>
		</div>
	</header>

	<section aria-labelledby="lockups">
		<div class="section-head">
			<h2 id="lockups">Lockups and marks</h2>
			<p>
				Keep clear space of at least one quarter of the flame height on every side. Minimum height
				is 24 px for lockups and 16 px for the small flame. Keep the orange and yellow flame
				untouched in every theme.
			</p>
		</div>
		<div class="asset-grid">
			{#each lockups as item (item.svg)}
				<div class="asset-card">
					<div class="preview" data-surface={item.surface}>
						<img src={asset(item.svg)} alt={item.name} height="48" />
					</div>
					<div class="asset-meta">
						<h3>{item.name}</h3>
						<p>{item.note}</p>
						<div class="asset-links">
							<a href={asset(item.svg)} download>SVG</a>
							<a href={asset(item.png)} download>PNG</a>
						</div>
					</div>
				</div>
			{/each}
			{#each marks as item (item.svg)}
				<div class="asset-card">
					<div class="preview" data-surface={item.surface}>
						<img src={asset(item.svg)} alt={item.name} height="48" />
					</div>
					<div class="asset-meta">
						<h3>{item.name}</h3>
						<p>{item.note}</p>
						<div class="asset-links">
							<a href={asset(item.svg)} download>SVG</a>
							<a href={asset(item.png)} download>PNG</a>
						</div>
					</div>
				</div>
			{/each}
		</div>
	</section>

	<section aria-labelledby="palette">
		<div class="section-head">
			<h2 id="palette">Charcoal-gold color system</h2>
			<p>
				Charcoal-gold belongs strictly to smrt brand surfaces. Applications built on smrt keep their
				own <code>@happyvertical/smrt-ui</code> presets. Light buttons always pair a tint fill or solid
				fill with text rather than relying on a border alone.
			</p>
		</div>
		<div class="token-table-wrap">
			<table>
				<thead>
					<tr>
						<th scope="col">Token</th>
						<th scope="col">Role</th>
						<th scope="col">Light</th>
						<th scope="col">Dark</th>
					</tr>
				</thead>
				<tbody>
					{#each tokens as row (row.token)}
						<tr>
							<td><code>--smrt-brand-{row.token}</code></td>
							<td>{row.role}</td>
							<td>
								<span class="swatch" style:background={row.light}></span>
								<code>{row.light}</code>
							</td>
							<td>
								<span class="swatch" style:background={row.dark}></span>
								<code>{row.dark}</code>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<div class="contrast-grid">
			{#each contrast as item (item.pair)}
				<div class="contrast-card">
					<p class="pair">{item.pair}</p>
					<p class="ratios">
						<span>Light <b>{item.light}</b></span>
						<span>Dark <b>{item.dark}</b></span>
					</p>
				</div>
			{/each}
		</div>
	</section>

	<section aria-labelledby="typography">
		<div class="section-head">
			<h2 id="typography">Typography and copy</h2>
			<p>
				All three typefaces are licensed under the SIL Open Font License (1.1) and self-hosted
				directly from <code>@happyvertical/smrt-ui</code> with zero external font requests.
			</p>
		</div>
		<div class="three-col">
			{#each fonts as font (font.family)}
				<div class="info-card">
					<p class="tag">{font.role}</p>
					<h3>{font.family}</h3>
					<p>{font.usage}</p>
				</div>
			{/each}
		</div>

		<div class="rules-card">
			<h3>Prose and naming rules</h3>
			<ul>
				<li>
					Write <strong>smrt</strong> in lowercase in prose, including at the start of a sentence.
					Code symbols keep their casing (<code>SmrtObject</code>, <code>@smrt()</code>,
					<code>SMRT_*</code>, <code>s-m-r-t.dev</code>).
				</li>
				<li>
					Print <code>{`${SITE_HOST}`}</code> as the public address. <code>s-m-r-t.dev</code>
					redirects there, and <code>happyvertical.github.io/smrt/</code> hosts repository reference docs.
				</li>
				<li>
					Keep copy plain, warm, and factual: lead with agentic software and application logic, and
					never invent unverified speed or adoption claims.
				</li>
			</ul>
		</div>
	</section>

	<section aria-labelledby="share-cards">
		<div class="section-head">
			<h2 id="share-cards">Social share cards and avatars</h2>
			<p>1200 × 630 OpenGraph cards (light default) and 1024 × 1024 square avatars.</p>
		</div>
		<div class="share-grid">
			<figure class="share-card">
				<img
					src={asset('/smrt-og-light.png')}
					alt="smrt light OpenGraph share card"
					width="1200"
					height="630"
				/>
				<figcaption>
					<span>Light OpenGraph card (default)</span>
					<span class="asset-links">
						<a href={asset('/brand/share/smrt-og-light.svg')} download>SVG</a>
						<a href={asset('/smrt-og-light.png')} download>PNG</a>
					</span>
				</figcaption>
			</figure>
			<figure class="share-card">
				<img
					src={asset('/smrt-og-dark.png')}
					alt="smrt dark OpenGraph share card"
					width="1200"
					height="630"
				/>
				<figcaption>
					<span>Dark OpenGraph card</span>
					<span class="asset-links">
						<a href={asset('/brand/share/smrt-og-dark.svg')} download>SVG</a>
						<a href={asset('/smrt-og-dark.png')} download>PNG</a>
					</span>
				</figcaption>
			</figure>
		</div>
	</section>
</article>

<style>
	.brand-page {
		width: min(1120px, 100% - 32px);
		margin-inline: auto;
		padding-bottom: 88px;
		color: var(--site-ink);
		font-family: var(--site-font-sans);
	}

	.hero {
		display: flex;
		flex-direction: column;
		gap: 16px;
		padding-block: 60px 44px;
		border-bottom: 1px solid var(--site-line);
	}

	.kicker,
	.tag {
		color: var(--site-accent);
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	h1 {
		font-family: var(--site-font-display);
		font-size: clamp(2.2rem, 5vw, 3.4rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1.04;
	}

	.sub {
		max-width: 46ch;
		color: var(--site-muted);
		font-size: 1.08rem;
		line-height: 1.65;
	}

	.downloads {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-top: 4px;
	}

	.btn {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		padding: 0 20px;
		border: 1px solid var(--site-fill);
		border-radius: 10px;
		background: var(--site-fill);
		color: var(--site-on-fill);
		font-size: 0.94rem;
		font-weight: 600;
		text-decoration: none;
	}

	.btn.quiet {
		border-color: var(--site-line-strong);
		background: var(--site-surface);
		color: var(--site-ink);
	}

	.btn:hover {
		filter: brightness(1.06);
	}

	section {
		padding-top: 56px;
	}

	.section-head {
		display: flex;
		flex-direction: column;
		gap: 10px;
		margin-bottom: 24px;
	}

	h2 {
		font-family: var(--site-font-display);
		font-size: clamp(1.5rem, 3vw, 2rem);
		font-weight: 700;
		letter-spacing: -0.025em;
	}

	.section-head p {
		max-width: 66ch;
		color: var(--site-muted);
		line-height: 1.65;
	}

	.asset-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
		gap: 16px;
	}

	.asset-card,
	.info-card,
	.rules-card,
	.contrast-card,
	.share-card {
		border: 1px solid var(--site-line);
		border-radius: var(--site-radius-md);
		background: var(--site-surface);
		overflow: hidden;
	}

	.preview {
		min-height: 112px;
		display: grid;
		place-items: center;
		padding: 20px;
		border-bottom: 1px solid var(--site-line);
	}

	.preview[data-surface='light'] {
		background: #f5ecdc;
	}

	.preview[data-surface='dark'] {
		background: #171311;
	}

	.preview img {
		max-width: 100%;
		height: 44px;
		width: auto;
	}

	.asset-meta {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 16px;
	}

	.asset-meta h3,
	.info-card h3,
	.rules-card h3 {
		font-size: 1rem;
		font-weight: 700;
	}

	.asset-meta p,
	.info-card p {
		color: var(--site-muted);
		font-size: 0.88rem;
		line-height: 1.55;
	}

	.asset-links {
		display: flex;
		gap: 12px;
		margin-top: 4px;
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
		font-weight: 600;
	}

	.asset-links a {
		color: var(--site-accent);
	}

	.token-table-wrap {
		overflow-x: auto;
		border: 1px solid var(--site-line);
		border-radius: var(--site-radius-md);
		background: var(--site-surface);
	}

	table {
		width: 100%;
		border-collapse: collapse;
		text-align: left;
		font-size: 0.9rem;
	}

	th,
	td {
		padding: 12px 16px;
		border-bottom: 1px solid var(--site-line);
	}

	tr:last-child td {
		border-bottom: 0;
	}

	th {
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.74rem;
		text-transform: uppercase;
	}

	.swatch {
		display: inline-block;
		width: 14px;
		height: 14px;
		margin-right: 8px;
		border: 1px solid var(--site-line-strong);
		border-radius: 3px;
		vertical-align: -2px;
	}

	.contrast-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: 12px;
		margin-top: 16px;
	}

	.contrast-card {
		padding: 14px 16px;
	}

	.contrast-card .pair {
		font-size: 0.86rem;
		font-weight: 600;
	}

	.contrast-card .ratios {
		display: flex;
		gap: 14px;
		margin-top: 6px;
		color: var(--site-muted);
		font-family: var(--site-font-mono);
		font-size: 0.78rem;
	}

	.three-col {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 16px;
	}

	.info-card {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 20px;
	}

	.rules-card {
		margin-top: 16px;
		padding: 20px 24px;
	}

	.rules-card ul {
		margin-top: 10px;
		padding-left: 1.2rem;
		display: grid;
		gap: 8px;
		color: var(--site-muted);
		line-height: 1.6;
	}

	.share-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16px;
	}

	.share-card img {
		display: block;
		width: 100%;
		height: auto;
	}

	.share-card figcaption {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 12px;
		padding: 12px 16px;
		border-top: 1px solid var(--site-line);
		font-size: 0.88rem;
		font-weight: 600;
	}

	@media (max-width: 800px) {
		.three-col,
		.share-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
