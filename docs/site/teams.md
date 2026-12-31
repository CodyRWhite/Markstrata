# Markstrata in Microsoft Teams

A Teams channel's **Files** tab is a folder in a SharePoint document library.
It isn't a copy of one, or something synchronised with one. It's the same
library, on the site behind the team.

So a Markstrata tab in a channel is the same web part reading the same files as
a Markstrata web part on a page. A runbook is one document rather than a
document and a stale copy of it.

[[toc]]

## What a Tab Is Made Of

The Teams app carries no code. Its manifest names the web part's component id
and points the tab's configuration step at SharePoint's own hosting page, so the
tab loads the web part out of the App Catalog at the moment somebody opens it.

Two things to know before you start:

- **The `.sppkg` has to be installed in the SharePoint App Catalog first.** A
  tenant that has only the Teams app gets a tab that never loads.
- **There's nothing to host**, no app registration, and no API permission to
  approve. The tab runs inside the tenant exactly as the web part does.

## Getting the App Into the Tenant

The Teams app package rides inside the `.sppkg`. Once the package is in the App
Catalog, select the Markstrata row and choose **Sync to Teams**.

SharePoint looks inside the package for a Teams app of its own and finds one,
so it publishes that rather than generating a manifest itself. The difference
is what the tenant sees:

- **A generated manifest** gets its description from the single field SPFx has
  for one, and its tab configuration page from a template, which can't pick a
  document.
- **The one in the package** is written by hand: a real description, a
  documentation link, and a configuration step that's the web part's own
  property pane.

> [!NOTE] An app from an older sync should be removed first
> Earlier versions had no package of their own, so a tenant that pressed Sync
> to Teams before may already hold a generated app. Remove it before publishing
> this one. Two entries with the same name and the same icon is a support call
> waiting to happen.

The app then appears in the Teams admin centre under **Manage apps**, where it
can be allowed, blocked or given an app policy like any other.

> [!TIP] Trying it on one team first
> The same package can be uploaded by hand in the Teams admin centre, or
> sideloaded into a single team from **Apps**, **Manage your apps**, **Upload an
> app**, if sideloading is allowed in your tenant. That reaches one team without
> publishing anything to everybody.

## Two Apps, Because Teams Allows One Tab Each

Teams permits an app a single configurable tab. The manifest schema says so in
as many words. A second entry in that list doesn't give a second tab: Teams
refuses the whole manifest, and from the App Catalog that looks like Sync to
Teams failing for no stated reason.

So there are two app packages, and only one of them is the one **Sync to Teams**
deploys.

| App | Package | How it gets there |
|---|---|---|
| **Markstrata** | `TeamsSPFxApp.zip` | Sync to Teams, as above |
| **Markstrata HTML** | `MarkstrataHtmlTeamsApp.zip` | Uploaded by hand in the Teams admin centre |

Both ride inside the `.sppkg`, so an administrator has both to hand without a
second download. SharePoint only knows the first name, so the second is
published the same way any other app package is: **Manage apps**, **Upload new
app**, and choose the zip. Extract it from the `.sppkg`, or build it with
`npm run teams`.

> [!TIP] You may not need the second app at all
> Markstrata - HTML works as a web part on a SharePoint page, and a channel can
> carry a SharePoint page as a tab. That reaches the same document with no
> second app to approve. The separate app is worth it when you want a channel
> tab pointed straight at an HTML file, with nothing in between.

## Adding a Tab to a Channel

1. **Add the tab.** In the channel, add a tab and pick **Markstrata** for a
   markdown document, or **Markstrata HTML** for an HTML one.
2. **Configure it.** The configure step is the web part's property pane, with
   the library, folder and file pickers in it.
3. **Choose a file.** The pickers are over the site behind this team, so the
   channel's own Files are where they start, and each app offers only the kind
   of file it draws: `.md` and `.markdown` in one, `.html` and `.htm` in the
   other.
4. **Save.** The document renders in the tab, with its toolbar and contents.

A tab saved with nothing chosen shows a panel saying so, worded for Teams: it
points at the tab's own settings, which is the arrow beside the tab name,
rather than at a property pane that isn't there. Each app words it for the kind
of document it wants.

## Settings That Read Differently in a Tab

Everything on the [settings page](../docs/) applies, but a few of them mean
something slightly different once the host is Teams rather than a page.

| Setting | In a tab |
|---|---|
| **Colour mode** | *Match SharePoint page* takes the theme the host hands the web part. If a tab has to look the same whatever the client is set to, set it to light or dark outright. |
| **Content width** | A tab is the whole frame rather than a column of a page, so *Full width* is wider here than it ever is on a page. *Comfortable* still reads better for prose. |
| **Fill the available height** | Worth turning on. A tab is a frame with nothing under it, so a short document that stops halfway down leaves the frame showing. |
| **Show toolbar** | *Only while editing the page* means the toolbar never appears: there is no page being edited. Use *Always* in a tab. |
| **Open a linked document here** | The reason to point a tab at a folder rather than a file. Links between documents are followed inside the tab. |

## Links Between Documents Inside a Tab

This is where a channel of markdown starts behaving like a wiki rather than a
folder. With **Open a linked document here** on, a link from one document to
another opens in the tab, and the trail of documents the reader walked sits in
the toolbar so the way back is the document they came from.

**[How linking between documents works](../linking/)** covers the whole of it,
and none of it is different in Teams.

## Permissions, and Where the Files Actually Are

A standard channel's Files are a folder in the document library on the site
behind the team, and everybody in the team can read them. A private channel has
a site of its own, and its Files are in that site's library instead, visible to
the members of that channel.

Both apps can be added to a private or a shared channel, and a tab in either
reads that channel's own Files rather than the parent team's. Teams counts both
as non-standard channel types and hides an app from one unless the app asks for
it. An app that doesn't ask is refused with "App isn't supported in private
channels". Both Markstrata apps ask for both.

> [!NOTE] A shared channel with people from another organization
> Guests can't be in a shared channel at all. Microsoft's own words: "guests
> (people with Microsoft Entra guest accounts in your organization) can't be
> added to a shared channel". People from outside join one through B2B direct
> connect instead, and they stay signed into their own tenant while doing it.
>
> Microsoft's guidance for tabs in that case is to request a token from the
> visitor's home tenant, which SharePoint Framework handles for itself and no
> manifest setting can change. So a shared channel inside your tenant works the
> way a private one does. A participant from another organization may find the
> tab doesn't load for them.
>
> A guest who needs to read a document belongs in a standard channel, where
> guest access has always worked.

Markstrata doesn't change any of this. It reads the file with the signed-in
reader's own session, so a tab shows a document to exactly the people
SharePoint would show it to, and a reader without access to a file gets nothing
rather than a rendering of it.

## Updating

Upload the newer `.sppkg` to the App Catalog, choose **Replace**, and press
**Sync to Teams** again. Teams refuses an app whose version it already holds, so
the version has to move, and it does: the four-part SharePoint version is folded
into the three parts Teams reads, in a way that only ever goes up.

Tabs already in channels keep their settings. They load the web part fresh each
time they're opened, so they're running the new version as soon as it is
deployed.
