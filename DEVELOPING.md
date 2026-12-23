# Building Graph Views

Use Node.js 22 or later and a clean checkout with LF line endings. The plugin has
no npm dependencies. Keep the source files and bundled guide together.

## Community build

Run these commands in the repository root.

```sh
npm ci --offline --ignore-scripts --no-audit --no-fund
npm run build
```

The build creates `main.js` beside `manifest.json`. It refuses to overwrite an existing
bundle. Use a fresh checkout for another build.

## Manual package

Run `node build.cjs /absolute/path/to/new-output` with an absolute path to a new
directory. On Windows, supply a full path on your drive. This produces the same
bundle plus the manifest, README, guide, license, notices and SHA256SUMS.txt.
Keep the seven files together under `graph-views/` for manual installation.

## Compatibility and user data

Graph Views works with the native global graph on the desktop versions listed
in the [README](README.md). Keep the version checks and input limits in place.
Respect vault exclusions and preserve original notes and saved settings.
Use synthetic data for testing. Verify changes in Obsidian before extending support.

To roll back, disable Graph Views and close Obsidian. Preserve the settings,
previous save and any lock file. Leave unrelated plugins and filters unchanged.
See [recovery instructions](GUIDE.md#recovery-and-compatibility).

Retain the [MPL-2.0 license](LICENSE) and [historical notices](THIRD_PARTY_NOTICES.md).
See [contributing](CONTRIBUTING.md) for reporting and contribution guidance.
