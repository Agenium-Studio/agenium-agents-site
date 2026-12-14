# Repository hygiene and public export boundary

The website repository is public. Its reviewed catalog is a metadata-only snapshot. Keep the library and desktop source repositories private unless a separate owner decision authorizes otherwise. Do not copy profile bodies, private benchmarks or evaluation evidence, internal project files, local paths, repository archives, API responses containing private data, credentials or signing keys into this repository or build output.

## Safe export and release review

- Run catalog synchronization only from an approved revision and review every exported name, summary, description, path and license. Count and source revision must be explicit; do not imply a snapshot is current when it is not.
- Review integration metadata against canonical registry and actual desktop renderer support. Do not infer native runtime certification from a converter or renderer entry. Hermes new delegation is disabled.
- Only reviewed public preview binaries and their manifests/checksums are eligible for the public release host; never expose a private candidate URL or temporary artifact as an installer. Verify anonymous access, asset identity, notices and scope before publishing.
- Keep credentials in appropriately scoped server-side tooling; never bundle environment secrets in Vite client variables or static assets. Treat any suspected disclosure as an incident, not as fixed by a tip cleanup.
- Keep historical evidence and internal remediation records in the appropriate private repositories. Review dependencies, artwork, fonts, source attribution and license notices before release. Do not assume the catalog MIT notice licenses unrelated assets.

## Reproducible dependency installation

The website has pinned direct dependency versions but no committed package-lock.json at the audit baseline. Establish and review a lockfile in an isolated checkout with authorized package registry access:

    npm install --package-lock-only --ignore-scripts --no-audit --no-fund
    npm ci --no-audit --no-fund
    npm run test:release
    npm run build

Review transitive versions, integrity fields and licenses. Switch the Pages build from npm install to npm ci only in a separate reviewed change after the real lockfile exists and the build passes. Never invent a lockfile or commit node_modules/dist. Existing deployment workflow and permissions are unchanged by this hygiene change. No new release, deployment, or dependency validation claimed.
