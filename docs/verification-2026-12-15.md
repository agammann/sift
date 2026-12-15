# December 15, 2026 local verification

Sift 1.0.5 was prepared from `main` at `a93dd20fe24060b68065cb66b3902e537697746f`. All 16 jobs in the [base workflow](https://github.com/agammann/sift/actions/runs/49231154744) succeeded after a rerun. The checks below cover the release preparation on Debian 13 x64. Hosted Windows, macOS and Ubuntu checks for the release commit remain separate.

## Source and package

With pnpm 11.19.0 on both Node 24.15.0 and 26.13.1, frozen installation, build, 19 application tests, 12 publisher safeguard tests, archive creation and clean package verification passed. `pnpm audit --audit-level=low` reported no known vulnerabilities on December 15. The lockfile stayed unchanged. Both Linux installs generated identical notices for 247 exact package versions, including Linux native build packages in place of the previous Windows entries.

The Node 24 declaration check and synthetic Node 24 → 26 → 24 database compatibility sequence passed. Clean installs with scripts disabled exercised version, database persistence, doctor, the packaged interface, a management change and real stdio MCP initialization, discovery and listing.

## Extracted Linux archive

Both checksum files matched the local archive. After extraction into a fresh folder on Node 24.15.0, the CLI reported `Sift 1.0.5`, doctor returned healthy integrity and the service started at `http://127.0.0.1:4587` with an isolated data directory.

In Chromium 156 with page requests restricted to that origin, importing and refreshing the bundled Example SDK guide completed. Sources, search results and the document identified it as fictional. Searching for `retry delay` returned 500 milliseconds and `quasar` returned no matches.

With the service stopped, a synthetic running job was inserted into the disposable sample database. On restart, recovery marked it interrupted. With the sample selected, Search displayed the interruption and retry message alongside the saved match and again with zero matches. No live crawling, real documents or inference were used.
