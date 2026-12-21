# Sift 1.0.8 local verification

On Debian 13 x64 with pnpm 11.19.0, Node 24.15.0 and 26.13.1 each passed the frozen install, build, 20 application tests and 12 publisher tests. The audit found no known vulnerabilities. Regenerated notices matched after line ending normalization. The Node 24 type check and the 24 → 26 → 24 database and backup checks passed.

Both SHA-256 checks and `pnpm run verify:package` passed for the local archive. A fresh extraction and an isolated npm installation passed version and doctor checks. Chromium 156 passed the offline sample, layout and search checks against the extracted CLI.

## Upgrade and MCP

After checking the published 1.0.7 download against both checksum files, I used its CLI to create a disposable workspace and refresh the offline sample. I added synthetic timestamps and aliases, backed up the database and opened it with 1.0.8. All five stdio tools worked. Search and document reads preserved the IDs and the 500 millisecond retry delay, including after restoring the backup. Both versions returned each of two active URLs once and omitted the inactive URL.

For an event at `2026-01-01T12:00:00.123Z`, 1.0.7 missed the event with a whole-second cutoff and included it with a cutoff ending in `.1231Z`. Version 1.0.8 included it at the whole second, `.1Z` and `.123000Z`, and excluded it at `.1231Z`. The last millisecond of year 9999 matched its exact timestamp and was excluded at `9999-12-31T23:59:59.999999Z`.

These checks cover Linux and a locally built 1.0.8 archive. Windows, macOS and the published 1.0.8 download remain unverified here.
