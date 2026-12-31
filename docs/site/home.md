# Markdown for SharePoint, and for Teams

<p class="site-lead">Markstrata is a SharePoint Framework web part that renders
markdown out of a document library, themed like the editors the markdown was
written in: GitHub, Obsidian and VS Code, in light and dark. A Teams channel's
Files are a document library, so the same web part shows the same documents as
a tab.</p>

The web part's own pipeline and stylesheets render this page and every other
page here. So nothing on this site can claim a feature the code has stopped
doing.

<div class="site-split">
<a class="site-card" href="install/">
  <span class="site-card-kicker">Evaluate</span>
  <span class="site-card-title">Deciding Whether to Install It</span>
  <span class="site-card-text">What it looks like, what it asks of a tenant,
  how the package reaches the App Catalog, and how the same web part becomes a
  Teams tab.</span>
</a>
<a class="site-card" href="docs/">
  <span class="site-card-kicker">Documentation</span>
  <span class="site-card-title">Writing and Reading the Documents</span>
  <span class="site-card-text">Every setting in the property pane, every piece
  of markdown it renders, and what happens when one document links to
  another.</span>
</a>
</div>

## Two Ways to Look at It

**[The demo](demo/)** is the web part itself, running its real renderer classes
in your browser: the toolbar, the contents sidebar, copy buttons, the property
pane and the split editor. Nothing is installed to open it.

**[The themes page](themes/)** renders one document that uses every feature at
once, in whichever theme you pick, so a theme can be judged in one screen rather
than six.

## What It Renders

Documentation is mostly code and notes, and markdown web parts for SharePoint
tend to render both in a way that's tiring to read: a fixed dark code
background whatever the page theme is, one syntax palette baked in, and
callouts with fills that fight the text on them.

Markstrata treats the theme as data. Every colour, font and shape is a CSS
custom property, and a theme is a file that sets them, so the page can follow
the editor the documentation is actually written in.

```typescript title="ThemeManager.ts"
/** Resolves the configured mode into a concrete light or dark value. */
export function resolveMode(mode: ColorMode, isInverted?: boolean): ResolvedMode {
  if (mode === 'light' || mode === 'dark') {
    return mode;
  }
  return isInverted ? 'dark' : 'light';
}
```

Callouts are written three ways and rendered one way, so a document written for
GitHub, for Obsidian or for an older SharePoint web part needs no editing:

> [!NOTE]
> GitHub alert syntax: NOTE, TIP, IMPORTANT, WARNING and CAUTION.

> [!question] Obsidian callouts, with a title of your own
> All of Obsidian's types, including the foldable ones.

> Wiki.js classes from older SharePoint markdown web parts still render.
{.is-success}

Tables, task lists, footnotes, definition lists, emoji, highlights, Mermaid
diagrams themed to match the page, and KaTeX maths are all rendered as well.
[The syntax page](syntax/) has every one of them, with what you write beside
what it turns into.

## A Folder of Documents, Not a File

A document library full of markdown is a wiki that nobody wrote a wiki for.
Markstrata reads it as one. A `[[Wiki link]]` points at the file beside it, and
following one opens that document in the web part rather than handing the
reader the raw file. The toolbar keeps the trail of documents they walked, so
the way back is the page they came from rather than the beginning.

A `?strataDoc=` parameter on the page address points the web part at any
document in the library, which is what lets a SharePoint navigation menu have
more than one entry.

**[How Linking Between Documents Works](linking/)**

For a library big enough to need a menu, generated category pages and one
address per document, there's a companion PowerShell module that builds that
site around the web part rather than leaving it to be assembled by hand.

**[Publishing a Library as a Site](site-builder/)**

## Off the Screen, as a Document

A reader can export what they're looking at as a paginated PDF. It has a cover,
a contents page carrying the page number each heading landed on, and running
headers naming the document and the section. Page breaks keep a heading with
its text and a table row off the fold.

The page numbers are the part a browser can't do on its own. Nothing knows what
page a heading is on until the pages exist, so printing a web page gives you a
list of headings and no numbers beside them. Markstrata works out the pages
first, and then the contents can say.

**[What an Export Contains](reading/#export)**

## In Microsoft Teams

A channel's Files tab is a folder in a SharePoint document library. So a
Markstrata tab in a channel is the same web part, reading the same library, and
a runbook is one document rather than one document and a copy of it.

**[How the Teams Tab Is Installed and Configured](teams/)**

## Installing It

Download the `.sppkg` from the
[latest release](https://github.com/CodyRWhite/Markstrata/releases/latest),
upload it to your tenant App Catalog, and add **Markstrata** to a page. Nothing
is fetched from a CDN while it runs: the parsing, the highlighting, the maths
fonts and the diagram renderer are all inside the package.

**[Install Notes, Upgrades and What It Asks of a Tenant](install/)**

```mermaid
flowchart LR
  A[Markdown in a Document Library] --> B[Markstrata]
  B --> C[A SharePoint Page]
  B --> D[A Teams Tab]
```

Markstrata is free and MIT licensed. If it saved you an afternoon,
[there are ways to say thanks](support/), most of which cost nothing.
