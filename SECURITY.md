# Security

Please don't open an issue for a security problem.
[Report it in private](https://github.com/CodyRWhite/Markstrata/security/advisories/new) on GitHub, and say what
happens, how to repeat it, and which release or commit you used. Leave out real secrets, tenant names, site addresses
and documents that aren't yours to share.

## Supported Versions

Only the [newest release](https://github.com/CodyRWhite/Markstrata/releases) gets fixes, and a fix comes as a new
release. Releases so far are marked as pre-releases. Older releases get no fixes.

## What Counts as a Security Problem

The web part renders files that everybody with write access to a library can change, for readers who may be other
people. These are the things it sets out to hold:

- **Raw HTML in Markdown is escaped** unless **Allow raw HTML in markdown** is on. With it on, the page is sanitised with
  DOMPurify: no `<script>`, no `on*` handlers, no `javascript:` addresses, and `<iframe>` only from a fixed list of embed hosts.
- **HTML documents are sanitised** in every mode, except in a frame where scripts were turned on.
- **Scripts run only in a sandboxed frame,** and only when that setting is on. The frame can't see the page around it.
- **Diagram text can't become markup.** Mermaid runs with `securityLevel: 'strict'` and HTML labels off.
- **The code comes from the package.** Nothing is loaded from a third-party CDN at runtime.
- **There is no telemetry and no Markstrata server,** as the [privacy page](https://markstrata.com/privacy/) says.

A way around one of these is worth a report, and so is anything else that lets a document do more than a reader
would expect. A script doing what it likes inside its own sandboxed frame, with scripts turned on for that file, is the
setting working as described.
