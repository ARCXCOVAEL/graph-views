# Contributing to Graph Views

Thank you for helping test and improve Graph Views, maintained by ARCXCOVAEL LLC.

## Test and report

Start with the bundled guide and one of the Windows desktop Obsidian versions supported by Graph Views 0.1.9 (1.14.4, 1.14.5, 1.15.0, 1.15.1, and 1.16.2). Report the plugin/Obsidian versions, operating system, steps, expected behavior and actual behavior. Small synthetic note examples are more useful than a private vault. Redact note names, paths, queries and screenshots before posting. Use the repository's issue templates.

## Source changes

Use Node.js 22 or later and follow the [build instructions](DEVELOPING.md). Preserve native graph identity and note contents. Include a small synthetic example that exercises the change, describe compatibility and recovery, and send a focused pull request. Never access a contributor’s real vault in a test.

Changes to covered files are submitted under MPL-2.0. Retain existing notices and identify the origin and license of external material. Submit only material you are entitled to contribute. Disclose substantial AI assistance and review generated changes yourself. Contributions do not transfer copyright ownership to ARCXCOVAEL LLC; a separate agreement would be needed for any assignment. No exclusive rights in third-party or purely machine-generated material should be asserted.

## Compatibility

Keep the exact version checks in place. Verify native graph behavior, settings preservation, renames, unloading and restart in Obsidian before proposing support for another version.
