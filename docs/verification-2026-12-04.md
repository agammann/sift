# December 4, 2026 local verification

This record covers the Sift 1.0.4 dependency update. It is local evidence for this change; the release workflow separately checks the exact commit on Windows, Ubuntu 22.04 and macOS at both supported Node version floors.

## Environment and result

Native Windows x64 used Node 24.22.3 and pnpm 11.19.0. The previous `main` lockfile resolved `cross-spawn` 7.0.6 through MCP SDK 1.32.2, and the [main workflow](https://github.com/agammann/sift/actions/runs/47281970387) stopped at `pnpm audit --audit-level=low` after build and tests passed. The SDK's `^7.0.5` dependency range accepts the patched 7.1.1 release. The workspace override and regenerated lockfile now resolve 7.1.1. The locked audit returned **no known vulnerabilities** on December 4.

Frozen installation, the TypeScript/backend/UI build, all 18 application tests, all 12 release-publisher safeguard tests, archive creation, and fresh package installation verification passed. The package check exercised version, database, doctor, packaged UI, management mutation and real stdio MCP initialization/discovery/listing without source-checkout runtime dependencies. Notice generation covered 247 exact installed package versions, including `cross-spawn` 7.1.1.

This check did not exercise the six hosted OS/Node matrix combinations or publish a release. The audit result is time-bound and does not establish that dependencies are free of all vulnerabilities.
