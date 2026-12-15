# Sift 1.0.6 local verification

On December 15, 2026, the v1.0.5 build from `233c52fc025e20b91b68ccd05af4732f482a5d5d` reproduced 52 pixels of page overflow at 320 pixels and 12 at 360 after importing the offline sample. The hidden Actions heading was positioned relative to the main content. The Sources table wrapper now contains that heading.

## Browser regression

In Chromium 156 on Debian 13 x64, [the layout check](../tests/sources_layout.py) failed on the original build and passed on the patch. The page had zero horizontal overflow at 320, 360 and 1366 pixels. Chromium exposed Actions as a column header. On narrow screens the table still scrolled horizontally and Tab moved focus from Inspect to a fully visible Refresh button without scrolling the page sideways.

After verifying both checksum files and extracting the local archive, each width used a fresh profile and database. Version and doctor passed. The fictional Example SDK guide imported and refreshed, `retry delay` returned 500 milliseconds in the result and document, and `quasar` returned no matches. Doctor confirmed a healthy database with one collection and one document after shutdown. Browser request monitoring and server network tracing observed no external requests during these checks.

## Package checks

The production build, 19 application tests and clean package verification passed on Node 24.15.0, 24.22.3 and 26.13.1 with pnpm 11.19.0. The consumer check covered the installed CLI, SQLite persistence, packaged interface, a management change and stdio MCP. The 12 publisher safeguard tests passed, the audit reported no known vulnerabilities and regenerated notices matched the tracked content after line ending normalization.

These checks cover a locally built Linux archive. Windows, macOS and the eventual GitHub release remain unverified here.
