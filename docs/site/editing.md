# Editing in the Page

Put the SharePoint page into edit mode and the web part stops being a document
and becomes an editor: markdown on the left, a live preview on the right, and a
button that writes the file back to the library.

This page is the other half of [Reading a Document](../reading/): the same web
part, the same settings and the same file, seen by somebody who's allowed to
change it.

[[toc]]

## Reading, and Then Authoring

A reader gets the document, with the toolbar above it:

<div class="site-specimen" data-specimen="toolbar"></div>

An author who opens the editor gets the same web part with the document
replaced. The toolbar changes too, because there are different things to do:

<div class="site-specimen" data-specimen="editor"></div>

Reload, version history, share, export and the theme switcher are all about
reading a document that's finished. Edit, Split and Preview, and the button
that writes the file back, are about one that isn't.

### What Else Changes Underneath

Two more things change while the SharePoint page itself is being edited. A
still can't show them, and neither is a setting:

- **The contents sidebar stops sticking to the top of the screen.** Sticky
  positioning fights the page canvas SharePoint draws around a page being
  edited, and the result would be a panel floating over the author's own
  controls.
- **Fill the available height** stops applying, since the room below the web
  part would be measured against a page that's currently growing a toolbar of
  its own.

> [!NOTE] Readers can be given none of this
> **Show toolbar** set to *only while editing the page* leaves readers with no
> toolbar at all and gives whoever is editing the page the full one. That suits
> a document embedded as page content rather than offered as a document.

## The Split Editor

**Edit**, **Split** and **Preview** decide how much of each half is on screen.
Split is the default, and on a narrow column the two halves stack rather than
squeezing into columns nobody can read.

The preview is the real renderer, not an approximation of it: the same
pipeline, the same theme, the same stylesheets as the document it will become.
It redraws a quarter of a second after you stop typing, so a long document
isn't re-rendered on every keystroke.

The two halves scroll together, so the source and the preview stay at the same
place in a long document.

### It Is a Textarea, Deliberately

The editing half isn't Monaco, and it isn't a rich text box. A large editor
bundle is hard to justify for the short edits that actually happen on a
SharePoint page. A plain text box always loads: no loader shim, no lazy chunk
that might not arrive, nothing that behaves differently in a Teams tab than on
a page.

The trade is that there's no syntax highlighting in the editing half and no
autocomplete. What you get instead is a preview showing exactly what the
document will look like.

## Saving

**Save to SharePoint** writes the text back to the file. `Ctrl+S` does the same
while the editor has focus, which helps most in a narrow column where the
toolbar has wrapped. The status beside the buttons says what happened: saving,
saved, or the reason it didn't.

The button is only there when there's somewhere to save to. Markdown typed into
the web part is stored with the web part and saved when the page is. Content
fetched from a URL can't be written back at all. In both cases the editor says
it's editing web part content and leaves the button off.

### If Somebody Else Saved It First

The file's modified time is checked before the write. If it has moved since the
document was opened, the save stops and asks:

> Someone else has saved this file since you opened it.
>
> OK overwrites their version (the old text stays in version history), Cancel
> keeps it.

SharePoint keeps versions of a file in a document library, so overwriting is
recoverable and the other person's text is still there to go back to.
Cancelling keeps their version and leaves yours in the editor, unsaved, so
nothing is lost either way.

## Editing a Document You Followed a Link To

A reader can follow a link from one document to another, and an author editing
the page can too. What they can **not** do is edit the document they arrived
at. The web part is still configured to show a different file, and saving would
write the text of one document over another.

So while a followed document is open, the editor says so and points at the way
back. Closing the followed document returns to the configured one, which is the
file the editor is allowed to write.

## Where the Settings Are

Everything the editor does is decided in the property pane, which is the pane
SharePoint opens when the web part is selected on a page being edited. The
[settings page](../docs/) covers every field in it, and the
[demo](../demo/) has a working copy of the pane that changes a real document as
you move through it.
