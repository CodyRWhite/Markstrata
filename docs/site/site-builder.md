# Publishing a Library as a Site

The web part renders one document. With a whole folder of them, somebody has to
decide what the menu says, what a category landing page lists, and what address
each document lives at.

**MarkstrataSiteBuilder** is a PowerShell module that does that part. It's a
separate tool with its own repository and its own release cycle, not something
inside the `.sppkg`, and the web part doesn't need it. Reach for it when a
handful of pages has turned into a library somebody has to find their way
around.

The module comes from its repository and isn't in the PowerShell Gallery, so do
**not** install it by its name.

```powershell
Install-Module PnP.PowerShell -Scope CurrentUser
git clone https://github.com/CodyRWhite/MarkstrataSiteBuilder.git
Import-Module .\MarkstrataSiteBuilder\MarkstrataSiteBuilder.psd1
Initialize-MarkstrataConfig          # asks for the site and the folder
Connect-MarkstrataSite               # offers to create the app registration it signs in with
Invoke-MarkstrataRefresh             # builds the whole site
```

[The Module on GitHub](https://github.com/CodyRWhite/MarkstrataSiteBuilder)

## What It Builds

**One page, not one page per document.** A single renderer page holds one
Markstrata web part and takes the document to show from its query string, which
is the [`?strataDoc=` address](../linking/#pointing-a-menu-at-a-document) this
web part already answers to:

```text
https://contoso.sharepoint.com/sites/docs/Wiki.aspx?strataDoc=Networking/VPN Setup.md
```

A library of five hundred documents is still one page. Adding a document
doesn't mean creating a page, and deleting one doesn't leave a dead page
behind.

**A menu from the folder structure.** Top-level folders become categories, and
categories are gathered into named groups so the header stays readable. A
SharePoint menu shows five or six entries before hiding the rest behind a
`...`.

**Generated index pages.** Each category gets an index listing its documents and
its subfolders. They carry no document counts, because a count written onto a
generated page is wrong the moment somebody adds a document without re-running.

**Links that survive.** Internal links can be written as
[wiki links](../linking/), which address the document rather than a page
address, so they keep working when pages move.

## What It Asks For

| | |
| --- | --- |
| PowerShell | 7.2 or later |
| PnP.PowerShell | 3.0 or later |
| Markstrata | installed in the tenant App Catalog and available on the target site |
| SharePoint | an existing site with a document library holding the `.md` files |
| Entra ID | an account that may create app registrations, once, for the setup |

The local folder is normally a synced copy of the library. Edit a file in your
editor, save, and OneDrive carries it up. Editing a document needs nothing
else, because the page renders the file rather than holding a copy of it.

Adding, moving or renaming one changes the indexes and the menu, so that's when
you re-run the module.

## Unattended Runs

A scheduled refresh with nobody signed in uses an app-only registration with a
certificate, granted `Sites.Selected` and then access to the target site alone
rather than `Sites.FullControl.All`. A documentation publisher doesn't need to
rewrite every site in a tenant, and a leaked certificate should reach exactly
one site.

## Where the Line Is

Markstrata renders markdown inside a page. MarkstrataSiteBuilder arranges pages
around it. They're versioned separately, and a web part on a page you made
yourself needs no module. The module does nothing a person couldn't do by hand
in the SharePoint UI, slowly, every time a document moves.

Both are MIT licensed.
