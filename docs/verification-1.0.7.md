# Sift 1.0.7 local verification

On Debian 13 with Node 24.22.3 and pnpm 11.19.0, the frozen install, build, 19 application tests and 12 publisher tests passed. The audit found no known vulnerabilities. Regenerated notices matched after line ending normalization.

Both SHA-256 checks and `pnpm run verify:package` passed for the local archive. In Chromium 156, `tests/sources_layout.py` confirmed that closing the offline sample document preserved the query, source filter and results. Four searches with no matches kept their original wording until the suggested query was selected. Each suggestion returned the expected 500 milliseconds.
