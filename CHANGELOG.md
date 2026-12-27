# Changelog

## 1.0.10

- Compare saved revisions and keep late search responses from replacing newer results.

## 1.0.9

`read_document` now pages past one million characters and keeps UTF-16 surrogate pairs together at page boundaries.

## 1.0.8

Fixes `list_changes` filtering when the UTC `since` timestamp omits or shortens the fractional seconds. An exact millisecond still includes the event. A cutoff even a fraction of a millisecond later excludes it, including at the end of year 9999.

Search now collects aliases once per returned passage. Each active URL for the same content within a source still appears once.

## 1.0.7

Closing a document now restores your search query, filters and results. If a search finds no matches, Sift may suggest a shorter query. It runs the suggestion only when you select it.

## 1.0.6

Keeps horizontal scrolling inside the Sources table on narrow screens. The Actions column retains its screen reader label, and keyboard users can still reach Inspect and Refresh.

## 1.0.5

Adds a first-collection walkthrough with a fictional Example SDK guide you can import, refresh and search offline. Search and the document view label the sample as fictional. Search also shows refresh errors for the selected sources alongside any saved matches.

Updates robots-parser to 3.1.2 and pins both Cheerio selector paths to css-what 8.1.0.

## 1.0.4

Updates the bundled `cross-spawn` dependency to 7.1.1, which clears the current audit advisories inherited through the MCP SDK. Refreshes the exact dependency notices and keeps application behavior and supported Node versions unchanged.

## 1.0.3

Delivers the previously unreleased Node 26 support while preserving the Node 24.15 floor, with source and exact-archive checks on Windows, Ubuntu and macOS plus Node 24-to-26-to-24 data compatibility checks. The bundled runtime remains dependency-free at installation.

Includes the React 19.3.1 and Vite 8.3.7 updates already prepared on main, with regenerated notices from the current locked graph.

Aligns the current downloads, SDK documentation and supported-runtime guide with this delivery. Corrects the generated third-party notice introduction to acknowledge Sift’s existing MIT license while preserving upstream license text. Collection behavior, SQLite schema, extraction and the five read-only stdio MCP tools are unchanged.

## 1.0.2

Includes the bundled MCP SDK, Zod, turndown and compatible transitive dependency updates prepared for the unpublished 1.0.1 release, together with refreshed third-party notices and build dependencies. Collection behavior, the SQLite schema and the five read-only MCP tools remain unchanged.

Hardens release publication by establishing and verifying the intended tag before creating a draft, preserving tag identity during release updates, and stopping on ambiguous draft or commit state. The workflow verifies source and the same Linux-built archive on Windows, Linux and macOS before publishing the archive and SHA256 checksums.

## 1.0.1

Updated the bundled MCP SDK, Zod, turndown and compatible transitive dependencies, and refreshed third-party notices for the installed graph. The update also refreshes build and test dependencies. Collection behavior, SQLite schema and the five read-only MCP tools remain unchanged.

The release workflow checks source and the same Linux-built archive on Windows, Linux and macOS before publishing the archive and SHA256 checksums. Existing releases remain unchanged.

## 1.0.0

Defined the bounded local documentation/MCP contract, supported-source matrix and backup-first upgrade from 0.1.2. Sift's own source and bundled release are now MIT licensed; third-party notices retain their original licenses.

Updated MCP SDK to 1.31.0 and patched the compatible proxy-addr and source-map-js dependencies. Collection behavior, SQLite schema, extraction, search and five read-only MCP tool names remain unchanged.

Separated the mobile collection-deletion action from the footer explanation so the destructive control remains clear.

Added an immutable GitHub release archive with SHA256 sidecars. Publication requires source checks and fresh package installation on Windows, Linux and macOS. All three platforms check the exact Linux-built archive before it is published. The archive includes the UI, bundled backend, documentation, migrations, examples and license; it needs Node 24 and no runtime npm installation.

## 0.1.2 — 2026-10-02

Updated compatible `fast-uri` and `ip-address` dependencies used by the MCP SDK. The complete dependency audit now reports no known advisories. The release bundles the updated runtime.

Added Windows, Linux and macOS automation for frozen installation, build, the existing test suite, dependency audit, archive creation and installation into a fresh project. Packaged verification exercises the UI service and actual stdio MCP without depending on the source checkout.

The collection header and tabs now wrap on small screens, keeping Add source and Connect reachable at 320 pixels. Notice generation follows the installed dependency graph instead of including obsolete versions left in pnpm's store.

## 0.1.1 — 2026-09-19

Fixed copied MCP configuration for extracted installations, Windows command lookup, and custom workspaces. Connect now includes the absolute Node executable, Sift CLI, database path, and selected collection. A regression check launches the exact rendered configuration with an empty PATH and reads fixture evidence from the intended workspace.

Search headings now display Markdown as safe inline text instead of exposing raw link syntax. Added an inline-rendering regression check. The UI version follows the backend version, and packaged verification follows package.json rather than a fixed archive name.

Reorganized the README, added a complete first-use walkthrough and development guide, clarified MCP setup and recovery, and archived the completed build plan. See [real-world verification](docs/REAL_WORLD_VERIFICATION.md) for the tested sites, results, and remaining limits.

## 0.1.0 — 2026-09-08

First local release: persistent project collections; bounded public HTML collection; explicit scope and version provenance; deterministic Markdown extraction; SQLite FTS5 search; exact-content index aliases; current/previous revision retention; conditional refresh and failure/unavailability history; cancellation and restart recovery; five allowlisted stdio MCP tools; loopback React management interface; profiles; SQLite-safe backup/restore; CLI diagnostics; bundled local archive and deterministic verification fixtures.

Known limits and actual validation are recorded in `docs/VERIFICATION.md`. This release does not select an owner license or claim production readiness.

Before release, bounded repeated heading metadata and total indexed text to prevent excessive resource consumption from malicious documentation. Initial indexing and reindexing share the same budgets, preserve full revision content, and report limits accurately. Added two regression tests and corrected the development command's UI path.
