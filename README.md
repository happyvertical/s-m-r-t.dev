# smrt.happyvertical.com

This is the documentation site for the smrt framework, published at
[smrt.happyvertical.com](https://smrt.happyvertical.com). It's a SvelteKit site built with
`adapter-static`: every page is prerendered at build time, so what ships is
plain static files.

The framework itself lives in
[happyvertical/smrt](https://github.com/happyvertical/smrt).

## Run it

You need Node 26 and pnpm. The install enforces the Node version, so on an older
Node it fails instead of warning.

```sh
pnpm install
pnpm run dev
```

## Test, lint and build

```sh
pnpm test        # dependency, copy and reference checks, then the unit tests
pnpm run check   # type check
pnpm run lint    # prettier, eslint and the template check
pnpm run build   # static site into build/
```

A pull request runs `test`, `check` and `build`, but not `lint`. Lint only runs
on `main` after a merge, so run it yourself before you open one.

The build also writes `llms.txt`, `llms-full.txt` and a Markdown copy of every
page into `build/`. `scripts/agent-docs/source.txt` holds the reviewed summary
and picks the full-text pages. Edit pages at their source, never in `build/`;
`vite preview` doesn't serve these files, so point a static server at `build/`.
After building, check them and the built links with:

```sh
pnpm run check:links
pnpm run check:agent-docs
node scripts/check-agent-metadata.mjs
```

Every content page carries JSON-LD built from its SEO metadata, with articles
and breadcrumbs added on documentation routes, and the layout advertises
`/llms.txt`. The metadata check fails when a canonical page is missing from the
sitemap or a sitemap URL has no built page. Redirect aliases are left out on
purpose. To check a deployed site:

```sh
node scripts/check-agent-metadata.mjs --origin https://smrt.happyvertical.com
```

## How it deploys

`.github/workflows/build-deploy.yaml` does it. A push to `main` that touches the
site builds once, syncs `build/` to the staging S3 bucket, clears the CloudFront
cache and checks [staging.smrt.happyvertical.com](https://staging.smrt.happyvertical.com). If that
passes, the same build goes to production the same way. You can also deploy
either environment by running the workflow by hand.

The buckets, CloudFront distributions, DNS and certificates are OpenTofu
configuration in `infra/`. See [infra/README.md](infra/README.md).

## Writing and contributing

- [docs/writing-standard.md](docs/writing-standard.md) is the voice guide. Read
  it before you change any copy.
- [AGENTS.md](AGENTS.md) holds the contribution rules: how content is authored,
  the dependency policy, and what must stay green.

### Release reference

The invoice-email and workbook-import references are built from exact, lockfile-integrity-pinned
smrt and SDK packages. The site verifies Node can resolve the public runtime exports and typechecks the
displayed examples and their declarations without loading package runtime code. The generated data feeds the reference route, package-page links, site
search, sitemap, and the HTML-based agent exports.

When reviewing a pin update, run `pnpm run generate:release-reference`, inspect
the generated diff, and commit it with the lockfile. The build fails when the
feed is missing, stale, or incompatible. `pnpm run test:reference-build` renders
two offline fixture releases to check additions, signature changes, URL
retirement, and removal across surfaces. The existing prose-hash audit remains
advisory. The daily release pin age report asks site maintainers to investigate
compatibility and the Renovate update after a newer stable release has been
available for 72 hours.

The invoice reference covers selected bindings from the site's installed
releases. The SDK workbook reference reads the exact pinned public JSON export
of `@happyvertical/sdk-mcp` and checks its digest and release-pinned evidence.
The [smrt workbook import reference](https://smrt.happyvertical.com/docs/reference/smrt-workbook-import) verifies
the exact pinned release catalog from `@happyvertical/smrt-cli` against
`@happyvertical/smrt-spreadsheets/import`. The current project’s dependency tree and the connected host’s
permissions remain the sources for project and runtime availability.

A failed reference or artifact check stops the build before deployment, leaving
the previous site live. If a pin passes build checks but a deployed regression
appears, revert the pin update and its generated feed together. Build the
reverted lockfile and use the existing deployment workflow after checks pass.
