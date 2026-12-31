<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/lockup-horizontal-dark.svg">
  <img src="assets/lockup-horizontal.svg" alt="Markstrata" width="320">
</picture>

# Markstrata

*Markdown for SharePoint.*

[![CI](https://github.com/CodyRWhite/Markstrata/actions/workflows/ci.yml/badge.svg)](https://github.com/CodyRWhite/Markstrata/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/CodyRWhite/Markstrata?include_prereleases&label=release)](https://github.com/CodyRWhite/Markstrata/releases/latest)
[![SPFx](https://img.shields.io/badge/SPFx-1.24.2-0078d4)](https://learn.microsoft.com/en-us/sharepoint/dev/spfx/sharepoint-framework-overview)
[![Licence: MIT](https://img.shields.io/badge/licence-MIT-green)](./LICENSE)
[![Live demo](https://img.shields.io/badge/demo-live-36a7ca)](https://markstrata.com/demo/)
[![Buy me a coffee](https://img.shields.io/badge/buy%20me%20a%20coffee-ffdd00?logo=buymeacoffee&logoColor=000)](https://buymeacoffee.com/codyrwhite)

A SharePoint Framework (SPFx) web part that renders markdown from a document
library, a URL, or typed straight into the page, with themes that mirror how
**GitHub**, **Obsidian** and **VS Code** display markdown, in light and dark.

**[Try it in your browser](https://markstrata.com/demo/)**: the live demo runs
the web part's own renderer. Switch themes, fold callouts, copy code, open the
property pane and type in the split editor. No install needed.

> **Documentation lives on the site**, which is in two halves.
>
> Evaluating it: [Install](https://markstrata.com/install/) ·
> [Teams](https://markstrata.com/teams/) ·
> [Themes](https://markstrata.com/themes/) ·
> [Why It Exists](https://markstrata.com/about/) ·
> [Support the Project](https://markstrata.com/support/)
>
> Using it: [Settings](https://markstrata.com/docs/) ·
> [Syntax](https://markstrata.com/syntax/) ·
> [Linking Documents](https://markstrata.com/linking/) ·
> [Reading](https://markstrata.com/reading/) ·
> [Editing in the Page](https://markstrata.com/editing/)
>
> This file covers what a reader of the repository needs: what it is, how to
> build it, and how to work on it.

| Light | Dark |
|---|---|
| ![GitHub light](docs/images/github-light.png) | ![GitHub dark](docs/images/github-dark.png) |
| ![Obsidian light](docs/images/obsidian-light.png) | ![Obsidian dark](docs/images/obsidian-dark.png) |
| ![VS Code light](docs/images/vscode-light.png) | ![VS Code dark](docs/images/vscode-dark.png) |

*(GitHub, Obsidian and VS Code, top to bottom; the same document in each.)*
`npm run screenshots` generates them. It renders the kitchen sink document
through the web part's own pipeline, so they can't show something the code no
longer does.

## What It Renders

GitHub alerts, all 15 Obsidian callout types with foldable support, and the
Wiki.js `{.is-info}` classes. Code blocks with per-theme syntax colours, an
optional language header and filename, a copy button that never takes the line
numbers, per-fence flags (` ```python wrap `, `nowrap`, `numbers`, `nonumbers`)
and called-out lines (` ```js {2,4-6} `).

Tables with colspan and rowspan, task lists, footnotes, definition lists,
abbreviations, emoji, sub/sup, `==highlighted==` text, heading anchors, a table
of contents, [Mermaid](https://mermaid.js.org/) diagrams themed to match and
KaTeX math.

Images are resolved against the folder the markdown lives in, the way GitHub
resolves them. They can be sized (`![alt|300]`), captioned, placed left,
centred or right, and clicked to see full size.

YAML frontmatter is taken off the front rather than rendered as a heading of
its own keys, and what it holds names the document in the footer.
`[[Wiki links]]` resolve to files in the same folder, and links to pages that
aren't there are marked. A reading time can sit in the toolbar and a
back-to-top button can float above the page.

A reader can share a link to the document they've reached. They can also export
it as a paginated PDF with a cover, a contents page carrying real page numbers,
and running headers.

The **[Syntax](https://markstrata.com/syntax/)** page has every piece of
syntax, with what you write beside what it turns into. The
**[Settings](https://markstrata.com/docs/)** page has every setting.

## Why It Exists

Markstrata was written after living with
[npapadacis/better-markdown-webpart](https://github.com/npapadacis/better-markdown-webpart),
which gets a lot right. It's aimed squarely at the parts that were hard to live
with: **code blocks and note/callout blocks that were difficult to read**, and
a rendering style you couldn't match to the tools your documentation is
actually written in.

The code here is written from scratch.

| | Before | Here |
|---|---|---|
| Code block background | Fixed near-black `#212121` in every theme, plus a text shadow and an inset black glow | Theme surface colour, no shadow, no glow |
| Syntax colours | One highlight.js stylesheet, whatever the page theme was | Per-theme token colours: Primer, Obsidian's Prism mapping, Dark+/Light+ |
| Line numbers | Absolutely positioned, overlapping long lines, copied with the code | A gutter drawn with CSS counters, never copied, never overlapped |
| Search | Content invisible to Microsoft Search | Rendered text published to the search index |
| Third-party CDN | Mermaid, KaTeX CSS and Monaco fetched at runtime | Nothing from a CDN; Mermaid and Paged.js are lazy chunks of the package |
| Dependencies | markdown-it 13 (ReDoS), KaTeX 0.16.9 (5 CVEs) | Current versions, no advisories against code that ships to the browser |

The [About](https://markstrata.com/about/) page has the longer version,
including the issues and the security review that shaped what got built.

## Install

Grab `markstrata.sppkg` from the
[latest release](https://github.com/CodyRWhite/Markstrata/releases/latest), or
build it yourself with Node.js 22.x:

```bash
npm install
npm run package          # writes sharepoint/solution/markstrata.sppkg
```

Upload it to your tenant App Catalog, choose **Enable this app and add it to
all sites** (or add it per site), then add **Markstrata** to a page from the
Content group of the web part picker.

Every release ships the package under the same name. The App Catalog matches an
upload to the solution it replaces by file name, so a version in the name gets
the upload refused. The version lives in the tag and inside the package.

The [Install](https://markstrata.com/install/) page has fuller notes, including
what it asks of a tenant.

### Security

- **Nothing loads from a third-party CDN at runtime.** Everything the web part
  runs is in the package: parsing, highlighting, every theme, KaTeX's
  stylesheet and fonts, and Mermaid. It works in tenants that block outbound
  requests, and no external service can change what executes on your pages.
- **Raw HTML in markdown is escaped** unless you turn **Allow raw HTML in
  markdown** on. When you do, it's sanitised with DOMPurify: no `<script>`, no
  `on*` handlers, no `javascript:` addresses, and `<iframe>` only from a short
  list of embed hosts. Callout titles are escaped either way.
- **Diagram text can never become markup.** Mermaid runs with
  `securityLevel: 'strict'` and HTML labels disabled.
- **Diagrams need a current browser.** Mermaid 12 targets ES2024 and Safari
  17.4, so iOS 16 and earlier show a message where a diagram would be.
  Everything else on the page renders as usual.
- **`npm audit --omit=dev` reports no advisories.** Build-time tooling still
  carries some, as most JavaScript toolchains do. None of it reaches a page.

## Development

```bash
npm run lint           # eslint, zero warnings allowed
npm test               # unit tests: markdown, code blocks, theme contract, brand assets
npm run demo           # static preview of every theme, in demo/dist/
npm run harness:drive  # run the renderer classes, and the web part, in a browser
npm run site           # the documentation site
npm run brand          # regenerate the brand assets from the delivered package
npm run screenshots    # regenerate the theme screenshots in docs/images/
npm run package        # the .sppkg
```

For the hosted workbench:

```bash
cp .env.example .env     # set SPFX_SERVE_TENANT_DOMAIN=yourtenant
npx heft trust-dev-cert  # first time only
npm run serve
```

`harness:drive`, `brand` and `screenshots` drive a real browser, so they need
Playwright. It isn't a dependency of the package:

```bash
npm install --no-save playwright && npx playwright install chromium
```

The tests cover the parts with no SharePoint dependency: the markdown pipeline,
the code block renderer, image path resolution and theme resolution. They also
enforce the theme token contract, so a theme missing a colour fails the build
instead of rendering grey.

SPFx has no local workbench any more, so `harness:drive` loads the real
renderer classes into a browser page and checks the toolbar, contents tracking,
copy buttons, theme switching, diagram re-rendering, image loading and the live
preview. A second page runs the web part itself against stand-ins for
SharePoint: its start-up, its property pane and its disposal. CI runs both on
every pull request.

Markstrata also runs as a **Teams tab**: a channel's Files are a SharePoint
library, so the same web part configured against the same libraries works
there. The Teams app manifest is written here rather than generated by the app
catalog. `npm run teams` builds `teams/TeamsSPFxApp.zip` from
`config/teams-app-manifest.json` and the icons in `teams/`, and SPFx carries
that zip inside the `.sppkg`.

An administrator presses **Sync to Teams** in the app catalog, and SharePoint
publishes that app rather than generating a manifest of its own. The `.sppkg`
still has to be installed there, because that's where the tab loads the web
part from.

The harness can't cover Teams or the full-page app host. Those are a manual
check list in [CONTRIBUTING.md](./CONTRIBUTING.md), and the
[Teams](https://markstrata.com/teams/) page is the tenant-facing version of the
same thing.

Branch, commit and release conventions are in
[CONTRIBUTING.md](./CONTRIBUTING.md). Adding a theme is documented in
[THEMES.md](./THEMES.md), which also has the full token list and the colour
sources.

## Project Layout

```
src/webparts/markstrata/
  MarkstrataWebPart.ts            web part, property pane, content loading
  styles/                         the --strata-* token contract, layout, chrome,
                                  print, and themes/github|obsidian|vscode.css
  utils/                          markdown-it pipeline and plugins, code blocks,
                                  theme resolution, view and edit renderers,
                                  SharePoint access, Mermaid, image paths,
                                  PDF export (Paged.js)
  types/                          hand-written typings for the lazily imported
                                  chunks, which ship none usable here
tests/                            unit tests (node --test)
samples/                          welcome + kitchen-sink markdown
demo/                             static theme preview builder
harness/                          renderer classes driven in a real browser,
                                  plus the demo page's property pane
  spfx/                           stand-ins for SharePoint, so the web part's
                                  own lifecycle can run in a plain page
assets/                           delivered brand package and generated assets
docs/site/                        the website's markdown sources
scripts/                          site, specimens, brand, screenshots, strings,
                                  the Teams app, version stamping, release
                                  notes, and the PowerShell that writes them
                                  back onto published releases
.github/workflows/                CI, release and Pages pipelines
```

`scripts/site.js` declares the site's pages once: their order, which of the two
sections each belongs to, and the navigation between them. Adding one is an
entry there and a markdown file. Both the site and the package are built from
the same sources, so the site can't drift from what the web part does.

Some pages have to show something no single document can: the toolbar, the
trail of documents a reader has walked, the split editor. Such a page drops a
panel of real markup into itself, drawn at build time by the same renderer
classes a SharePoint page runs. `scripts/specimens.js` says how.

## Credits

Thanks to [Better Markdown for SharePoint](https://github.com/npapadacis/better-markdown-webpart)
by Nath Papadacis, which prompted this project. Its open issues and the security
review in its open pull request shaped what got built: search indexing,
per-fence word wrap, toolbar visibility, usable editing in narrow columns,
diagrams surviving a refresh, current dependencies and nothing loaded from a CDN
are all addressed here.

GitHub, Obsidian and Visual Studio Code are trademarks of their respective
owners. The theme names describe which editor's rendering each theme is
modelled on. This project is **not** affiliated with or endorsed by any of
them.

Colour values are drawn from [Primer](https://primer.style/), Obsidian's
default theme and VS Code's Dark+ / Light+ themes. The look is reimplemented,
no code is redistributed.

## Brand

The brand system is delivered in
[`assets/markstrata-brand-v1/`](./assets/markstrata-brand-v1) and is the master
for everything visual. Read its
[BRAND-GUIDE.md](./assets/markstrata-brand-v1/BRAND-GUIDE.md) before using any
of it, and do **not** edit anything inside it. `npm run brand` copies the right
file out of that package into each place the build expects. See
[assets/brand.md](./assets/brand.md) for what lands where.

## License

MIT. See [LICENSE](./LICENSE).
