# Syntax

Here's everything Markstrata renders, with the markdown you write beside what
it turns into. The page is built through the web part's own pipeline, so each
example below is rendered by the same code a SharePoint page runs. If something
here stops working, this page stops showing it.

Where a feature is off by default, or belongs to a setting, the setting is
named. The [settings page](../docs/) covers the settings themselves, and
[linking documents](../linking/) covers what happens when one document points
at another.

[[toc]]

## Text

| Write | Get |
|---|---|
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `~~struck through~~` | ~~struck through~~ |
| `~also struck~` | ~also struck~ |
| `` `inline code` `` | `inline code` |
| `==highlighted==` | ==highlighted== |
| `$H_2O$` | $H_2O$ |
| `10^6^` | 10^6^ |
| `<kbd>Ctrl</kbd>` | <kbd>Ctrl</kbd> |
| `:rocket:` | :rocket: |

Punctuation is left exactly as it is written. A double hyphen stays a double
hyphen and a straight quote stays straight, so `--force` in a sentence is still
something a reader can copy and run.

A bare address like https://example.com is turned into a link without being
written as one.

An abbreviation is declared once and explains itself wherever it appears:

```markdown
*[HTML]: HyperText Markup Language
```

## Headings and Links

```markdown
## A heading

[a link](https://example.com)
[a heading on this page](#text)
```

Headings get the same id GitHub gives them: lower case, punctuation dropped,
spaces to hyphens. So `## Step 1: Install` is `#step-1-install`, and a link
written against the page on GitHub lands here too. A heading also answers to
the id it was given before this web part moved to GitHub's rule, so an anchor
written against an older version still lands.

With **Heading link anchors** on there's a `#` beside each heading to copy. A
link to another site opens in a new tab.

An address written on its own becomes a link, including one that starts `www.`
with no scheme in front of it. A bare file name doesn't: `notes.md` in a
sentence is a file name, not an address.

### Wiki Links

These are off by default, under **Wiki links**.

| Write | Links to |
|---|---|
| `[[Deploy runbook]]` | `Deploy runbook.md` in the same folder |
| `[[Deploy runbook\|how we ship]]` | the same file, worded for the sentence |
| `[[Deploy runbook#Rollback]]` | that heading in that file |
| `[[../Applications/Timesheets]]` | a file in a folder beside this one |
| `[[#Text]]` | a heading in this document |

A bare name resolves against the folder this document is in and nowhere else,
which isn't what Obsidian does with one. With a library file, a link to a page
that isn't there is marked. [Linking Documents](../linking/) has the whole of
it.

### Embeds

`![[picture.png]]` puts the picture on the page, and takes the same sizes a
markdown image does:

| Write | Effect |
|---|---|
| `![[Engelbart.jpg]]` | the picture, resolved against this document's folder |
| `![[Engelbart.jpg\|100]]` | 100 pixels wide |
| `![[Engelbart.jpg\|100x145]]` | and told the picture's shape |
| `![[Engelbart.jpg\|A portrait]]` | wording that is not a size is the alt text |

An embed of anything that isn't a picture (another document, a PDF, a sound
file) is rendered as a link marked as an embed rather than as the thing itself.
Putting one on the page means fetching it, and nothing can be fetched while a
document is being rendered.

### Naming a Block

A paragraph, a list item, a quote or a table can be named, so a wiki link can
point straight at it:

```markdown
The build fails on a clean checkout. ^37066d

| Service | Host |
|---------|------|
| Orders  | db01 |
^hosts
```

The marker isn't shown. `[[Runbook#^37066d]]` links to the block it names. A
heading is named by its own words instead, `[[Runbook#Rollback]]`.

## Lists

```markdown
1. Ordered
2. Second
   1. Nested

- Unordered
  - Nested

- [x] Done
- [ ] Not done
```

A definition list:

```markdown
Term
: What it means
```

## Callouts

There are three syntaxes, all rendered the same way. GitHub alerts:

```markdown
> [!NOTE]
> Useful information.
```

`NOTE`, `TIP`, `IMPORTANT`, `WARNING` and `CAUTION`.

Obsidian callouts, which take a title of their own and can fold. A `-` starts
folded, a `+` starts open:

```markdown
> [!tip] A title of your own
> Any of Obsidian's types.

> [!warning]- Folded to start with
> Click the title to open it.
```

`abstract`, `todo`, `success`, `question`, `failure`, `danger`, `bug`,
`example`, `quote` and `info` all work.

And the Wiki.js style older SharePoint web parts used:

```markdown
> Still renders.
{.is-success}
```

## Code

````markdown
```typescript title="theme.ts"
export const mode = 'dark';
```
````

`` ```ts:theme.ts `` is accepted as shorthand for the same thing.

A fence can override the page's own settings, and call out the lines that
matter:

| Flag | Effect |
|---|---|
| `wrap` / `nowrap` | wrap long lines, or scroll them |
| `numbers` / `nonumbers` | show or hide the line gutter |
| `short` / `medium` / `full` | cap the block's height, or leave it as tall as its code |
| `{2,4-6}` | call out those lines and fade the rest |

````markdown
```python wrap nonumbers
```

```js {2,4-6}
```
````

### Block Height

`short` caps a block at about ten lines and `medium` at about twenty-five, and
either scrolls inside rather than running down the page. `full` is the default
and is a block as tall as its code.

````markdown
```python short
```
````

The caps are counted in lines rather than written in pixels, so they mean the
same thing in every theme and follow the **Code text size** setting. Ten lines
is roughly a paragraph of prose; twenty-five is over half a laptop window, so a
capped block still has the text before and after it on screen with it.

**Block height** in the **Code blocks** group sets the default for the page, so
a page can make every block medium without touching the documents. A word on a
fence beats it, the way `wrap` and `numbers` already do.

A capped block prints whole. There's no scrolling on paper, and printing only
the first ten lines of a listing would lose the rest.

### Full Size

A block with more to show than it is showing carries an Expand button beside
Copy, and clicking the block opens it too. It opens in the same overlay a
picture and a diagram use, uncapped, and Escape or a click outside closes it
again.

Selecting code still selects, and Copy still copies without opening anything.

Which blocks offer it is decided by measuring the rendered block rather than by
reading the markdown: one capped by its height, one whose lines run past the
column, or one longer than the window. A short block that already fits is left
alone, because a control on every two line fence would be clutter.

The **Click a picture, diagram or code block to see it full size** setting
turns all three off together.

### Code from a URL

A runbook usually wants the twenty lines it's talking about, not the whole
file. A fence with no body can say where its code is, and the block is filled
in once that address answers:

````markdown
```ts src="https://github.com/contoso/tools/blob/main/src/cache.ts#L10-L20"
```
````

`#L10-L20` and `#L10` take those lines out of the fetched file. Both are what
GitHub puts in the address bar when you click a line number, so the address you
copy out of a browser is the address to paste. A `github.com/.../blob/...` link
is translated to the raw host that returns the file, the same way a link to
another document is.

The fetch happens after the document is drawn, so nothing waits on it. Until
the address answers, the block says which server it's waiting for. If it never
answers, the block says that instead of staying empty.

The other server decides whether this page may read it at all. It has to allow
cross-origin requests, and most don't. GitHub's raw host does.

What comes back is text. It's highlighted with the language on the fence and
escaped exactly as a block typed into the document is, **never** rendered as
markup. A fence that has both a body and a `src` shows the body.

## Tables

```markdown
| Left | Centre | Right |
|:-----|:------:|------:|
| one | two | 3 |
```

A pipe inside a cell is written `\|`, which is the only escape a cell has, and
works inside a code span as well as outside one. A row with too few cells is
padded out to the table and a row with too many is trimmed to it.

The pipe in a wiki link is content rather than a cell boundary, so
`[[Deploy runbook|how we ship]]` is a link inside a table without needing the
escape. Obsidian documents the escaped form for exactly this case and it still
works. The bare pipe is what a folder of notes arrives full of, because it's
what Obsidian writes everywhere outside a table.

Brackets that aren't a wiki link don't protect anything: `[[1,2],[3,4]]` is an
array, and the pipe after it ends the cell like any other.

`^^` merges a cell with the one above it, and a doubled `||` mid-row runs a
cell across the column to its right:

```markdown
| Service | Host |
|---------|------|
| Orders  | db01 |
| ^^      | db02 |
| Both share a host || db02 |
```

## Images

| Write | Effect |
|---|---|
| `![Alt](flow.png)` | resolved against the folder the document is in |
| `![Alt\|300](flow.png)` | 300 pixels wide, aspect ratio kept |
| `![Alt\|300x200](flow.png)` | and told the picture's shape, so nothing jumps |
| `![Alt](flow.png "A caption")` | a figure with a visible caption |
| `![Alt](flow.png){.center}` | placed against the page's own setting |

An image that's a paragraph of its own can be clicked to see it full size.

## Diagrams and Maths

````markdown
```mermaid
flowchart LR
  A[Markdown] --> B[Rendered]
```
````

Maths needs **Math (KaTeX)** on, and is written whichever way the editor it
came from writes it:

| Write | Effect |
|---|---|
| `$E = mc^2$` | inline, in the line it is in |
| ``$`E = mc^2`$`` | inline, GitHub's form, for an expression full of markdown characters |
| `$$E = mc^2$$` | display, in the middle of a sentence |
| `$$` on its own line, then the maths, then `$$` | display, in a block of its own |
| a fence labelled ```` ```math ```` | display, the same block |

A display block can follow straight on from the line that introduces it, and
works inside a list item and inside a quote.

## Tags

With **Tags** on, `#recipe` and a nested `#work/urgent` are shown as tags
rather than as words with a hash in front, the way a note written in Obsidian
writes them.

A tag holds letters, digits, `_`, `-` and `/`, has to contain at least one
character that isn't a digit, and can't be joined onto the end of a word, so
`C#` and `#1984` aren't tags.

They're styled and nothing more: this web part can't see the other documents in
a library, so a tag that looked like a link would go nowhere.

Frontmatter tags are read as well, written any of the three ways:

```markdown
---
tags: [recipe, cooking]
tags: recipe, cooking
tags:
  - recipe
  - cooking
---
```

## Comments

```markdown
Ready to ship %%ask Dave first%%

%%
Not for the reader.
%%
```

Anything between a pair of `%%` is left out of the page, inline or over
several lines, the way Obsidian leaves it out. A marker with nothing closing it
is shown as written rather than hiding the rest of the document.

## Footnotes

```markdown
A claim[^1].

[^1]: The support for it.
```

## The Contents

`[[toc]]` on a line of its own puts a contents where you write it. A list of
links to headings under a *Contents* heading counts too, and either is used in
place of the generated one.

## Frontmatter

A block of metadata at the top of the file, the way Obsidian, Hugo and Jekyll
write it, is taken off rather than rendered:

```markdown
---
title: Deploy runbook
author: Ops
tags: [ops, sharepoint]
---
```

`title`, `author` and `tags` are shown in the file footer. `+++` works too.

## Raw HTML

Raw HTML is escaped unless **Allow raw HTML in markdown** is on. Callout titles
are escaped either way. With the setting on the page is sanitised: formatting
tags and embeds from a few known hosts are kept, and scripting is **not**. See
[Security](../docs/#security).
