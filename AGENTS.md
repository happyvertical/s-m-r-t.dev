# Repository Agent Instructions

<!-- hv-managed-policy:start revision=2.0.0 sha256=bd76dc0b759c026883bd7ed2348fe19939938f724d762b77262163804e70a686 -->

## Shared development kernel

- Be concise. Load detailed SOP skills only when the task triggers them.
- Read `.agents/project.yaml` and nearest `AGENTS.md` files before work; when `work-happy-cli` is configured, read project SDD, Roadmap, and Facts at task start.
- Claim tracked work before editing (`$claim-issue`: `agent: implementation` + `<!-- hv-claim -->` on GitHub, or fenced `work_items_claim` on Work). Never overlap a live claim. Bundle related small fixes on one branch and pull request (`$implement`).
- Read and edit directly for single-slice tasks; use `$foreman` or subagents mapped via `$HV_CONFIG_DIR/generated/model-targets.yaml` (`fastest`, `balanced`, `advanced`, `smartest`) when fanning out across multiple items or noisy builds.
- Treat local validation as the authoritative quality gate (do not rely on automated forge CI or paid PR review bots, which may be quota-exhausted): run affected build, typecheck, lint, and tests locally (`cluster-test` or `hv-heavy -- CMD` when heavy), syntax-check touched `.github/workflows/*` files, and update affected docs before shipping.
- Run a bounded independent read-only local diff review (`$review-cycle` / `hv-review`, hard cap 2 passes) on behavior-changing changes after local tests pass: Pass 1 reviews `base..HEAD` (`CLEAN` -> ship); if Pass 1 requires code fixes for reachable bugs, security/auth/tenancy flaws, data loss, or contract breaks, commit them in one batch, rerun affected tests, and run 1 delta-only verification pass (`hv-review --verify-fix --base PRE_FIX_SHA --head HEAD --summary "..."`) — no multi-round recall loops.
- Open pull requests ready for review (never draft) via `$ship` with exact local validation commands recorded in the PR body. Watch running repository CI (`hv-watch-pr` or PR monitor) until mergeable — no base conflicts, no unresolved review threads, the repository's required checks green, its required approvals satisfied — or, if automated CI/PR review is quota-exhausted, disabled, or runner-starved, hand off immediately without stalling on the strength of local validation + `hv-review` proof (or report `status: blocked` with a concrete handoff).
- Agents own routine engineering sequencing, branch and stack ordering, and merge order unless the owner explicitly opts in. Merge, deploy, secrets, payments, DNS, and other reserved actions still require their own authorization in the current session, and then only when the repository's own required checks and approvals pass.
- Retire clean, pushed session-owned worktrees with `git worktree remove` and stop session-owned compose stacks (`services:down`) and trial server PIDs at handoff; leave dirty or concurrent sessions' worktrees untouched. Reserve `$disk-cleanup` for explicit storage reclamation.
- Strategy transparency: when strategizing or planning with the owner, never silently filter out options because of an inherited handbook note, budget default, or technical blocker — state the existing constraint in one line and present the unconstrained option alongside it.
- Preserve unrelated work. Never expose or retain secrets. Use repository Hindsight memory for durable, provenance-linked knowledge; do not store transient logs or duplicate canonical docs.
- Shared SOPs and portable skills come from `happyvertical/have-config`. Repositories choose their own technology and may add stricter local rules.

<!-- hv-managed-policy:end -->

# s-m-r-t.dev — smrt framework documentation site

The public documentation site for the smrt framework, and the primary test bed for
`@happyvertical/smrt-svelte`. Framework functionality should be demonstrable here.

## Golden Rule: Always Fix Upstream

**NEVER implement local workarounds.** When you hit a problem in an
`@happyvertical/smrt-*` package: fix it in the `happyvertical/smrt` repo, release,
install the fixed version, and continue here. Where a defect blocks the site until
that release ships, record the exception as "Active upstream defects" describes.

Quick hacks hide real problems; a local patch defeats this site's point: proving
the framework is ready for public consumption.

## Framework documentation

All 25 installed `@happyvertical/smrt-*` packages ship an `AGENTS.md` inside
`node_modules`, written against the version you actually have. Read
`node_modules/@happyvertical/<package>/AGENTS.md` before working on a package —
it is the authority on that package's API, and no summary here could stay true.
The site builds directly against `smrt-ui`, `smrt-svelte`, `smrt-playground`.

The look is the site's own smrt-ui theme, `src/lib/themes/site-theme.ts`;
`--site-*` in `variables.css` reads it. After an edit,
`pnpm exec vitest run -u src/lib/themes` rewrites `site-theme.css`.

## Setup and validation

**`engines.node` is `>=26.0.0` and `.npmrc` sets `engine-strict=true`.** On an
older Node, `pnpm install` fails outright rather than warning. If the install
dies on an engine check, switch Node versions — that is the whole problem.

`package.json` names the commands. What it cannot tell you: the only CI on a
pull request is the `build` job in `build-deploy.yaml`, which runs `test`,
`check`, and `build` but **not `lint`** — `lint.yaml` runs that on pushes to
`main`, so running `lint` yourself before shipping is the only thing that keeps
`main` green. `pnpm run check` is at 0 errors, 0 warnings and must stay there;
it is the type-drift guard for framework bumps.

`check:templates` catches unescaped `{` / `}` inside `<code>` blocks, which Svelte
would otherwise parse as expressions and fail on at render time. Escape them as
`{'{'}` / `{'}'}`. `eslint`'s `no-undef` rule is load-bearing for the same reason —
it catches `{UndefinedVar}` in templates.

## How the content is authored

The site's doors are Docs, Features, Tools and Demo (`primaryLinks` in
`src/lib/data/doors.ts`, the one source for door labels and paths). `/` is the
landing page and `/demo` the map flow (map, selection, warp into the planner),
the only headerless page. `/tools` indexes build-a-boilerplate, which keeps
`/build-a-boilerplate`. Every technical page lives under `/docs`.

It is data-driven, not page-per-file. The guide, reference and package pages are
entries in `src/lib/data/`, served by renderers: `GuidePage.svelte` for the
`Guide[]` modules and `PackageWorkbench.svelte` for `packages.ts`. Adding one
means adding a data entry, not a route; the route's `entries()` prerenders it.
Editing a renderer changes every page it serves, so check a few. Landing pages
and section indexes are hand-written `+page.svelte`.

**Features -> groups -> showcases.** `src/lib/data/features.ts` holds the nine
groups (Sell, Buy, Make, Team, Publish, Talk, Grow, Plan, Assistant) and their
features (word, hint, everyday, packages, reference, source, example, inTheBox,
recipes). Groups are named for what a person is doing and features for words
people already use; agentic plumbing stays in `/docs`. A
feature maps to planner **recipe ids** that exist in the installed catalog, not
to a package, and one with none keeps the "not in the planner yet" notice.
The map
(`components/home/`, mounted at `/demo`), the group index (`/features/[section]`) and the showcase
(`/features/[section]/[feature]`, `components/features/Showcase.svelte`) are all
generated from it. A live example is a real playground entry from
`playgrounds.ts`; otherwise a still from `scripts/generate-feature-stills.mjs`.
`features.test.ts` guards the shape. Pre-#375 `/features/...` URLs are frozen in
`src/lib/legacy-features.ts`.

A new `Guide[]` route family needs a `[slug]` route of its own plus registering
by hand in `navigation.ts`, `search.ts`, and the sitemap. Add the family and let
`registration.test.ts` name what you missed; it discovers the families.

Features are not a `Guide[]` family, so `registration.test.ts` does not see
them: register a new section or feature by hand in `navigation.ts`, the sitemap
and `generate-agent-docs.mjs`. `features.test.ts` and `navigation.test.ts` name
misses. Evidence rows (`why-smrt-claims.ts`) exist only for claims a page cites.

### Nothing regenerates that content, so it goes stale silently

`pnpm run audit:data -- --help` explains the drift check and how to refresh its
baseline. `.github/workflows/data-freshness.yaml` runs it weekly against one
tracking issue; it is **not** a gate — never on a pull request, cannot block a
merge, because a hash comparison is not qualified to reject prose.

## Legacy redirects are a contract

`src/routes/docs/[...legacy]/`, `src/routes/components/[...legacy]/`,
`src/routes/blocks/` (the retired #358 landing and 23 block pages, each a 301 to a
feature or group), the retired pre-#375 `/features/<section>[/<feature>]` pages
(60, in `src/lib/legacy-features.ts`),
`src/routes/modules/[slug]/`, `src/routes/packages/[slug]/`, `src/routes/packages/`,
and `src/routes/faq/` prerender 301 redirects for URLs the site used to serve.
The site is static, so a path with no prerendered redirect is a hard 404 in
production — **removing an entry silently breaks a live URL.**
Nothing links to these paths, so a dropped entry produces no build warning —
`legacy-routes.test.ts` is the only signal. It holds the counts and says what to do.

## Dependency policy

All 25 `@happyvertical/smrt-*` packages, `smrt-planner` included, are public on
the primary HappyVertical registry and released in lockstep; the project `.npmrc`
pins that registry, so installs need no auth. The npmjs mirror can lag the released line.

**They are pinned to exact versions, not caret ranges.** `smrt-fields` pins its own
smrt siblings exactly, so mixing exact and caret ranges lets pnpm install duplicate
`smrt-core` instances — and therefore duplicate `ObjectRegistry` singletons — in one
tree. Keep every smrt dependency on the same exact version.

`pnpm run update:smrt -- --help` covers bumping them. Renovate keeps them current
too; if it goes quiet, check it is not blocked before assuming the packages
stopped releasing.

## The rendered version number

**Never write a version number into page copy** — import `SMRT_VERSION` from
`$lib/version`. `pinned-versions.test.ts` enforces that across every `.ts` and
`.svelte` under `src/`, documents the deliberate exceptions, and records why the
rule exists.

## Active upstream defects

Per-defect prose does **not** live here: `check-pr` caps this file at 12288 bytes
and this section grows with every defect. Record one in the **upstream issue**
(symptom and cause) and a **comment at the code site** (what looks wrong here and
why it is deliberate), plus a **repo issue** where a fix makes something here due.
Then one line below.

- smrt#3843: packages whose `playground.js` lazy-imports `.svelte` lack a
  `svelte` field, so Vite dev prebundling crashes; `vite.config.ts`
  `optimizeDeps.exclude` serves them unbundled. Tracked here in #310.
- sdk#1484 (was smrt#4054): `@happyvertical/utils` default-imports CommonJS
  `pluralize`, which fails unbundled in dev; `optimizeDeps.include` prebundles
  it. Tracked here in #310.
- smrt#4415: `Planner` nests a `main` in the AdminShell's `main`, and axe
  finds contrast and name mismatches inside it on `/build-a-boilerplate`.

## Agent lifecycle posture

- `.agents/project.yaml` is present: `hv-agent` claim/heartbeat/release work
  against this checkout directly — no scratch-directory manifest needed.
- This public repo intentionally has **no** lifecycle CI workflow
  (`.github/workflows/agent-policy.yml`) and no `github.required_status_checks`.
  Required checks would change merge behaviour for human contributors and need
  explicit confirmation first. So `hv-agent audit` and `check-pr` reporting that
  workflow missing is expected, and is the **only** error either should report —
  treat a second as real. Do not hand-write it; a confirmed cutover regenerates
  it via `hv-agent migrate-repo`.
- No workflow is required on a pull request; see "Setup and validation" for what
  runs where.
