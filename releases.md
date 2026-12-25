---
title: Release notes
description: What changed in each version of Siphon, with checksums.
---
# Release notes

Downloads are on the [releases page](https://github.com/KaiHiwatari8/homebrew-tap/releases).

## 0.1.0

The first version.

- Uninstalls apps along with their leftover files, and shows a reason for each one
- Hands apps installed with Homebrew over to Homebrew, then finds what is left
- Clears known-safe caches, old logs and crash reports
- Puts removed files back from the Trash

**Known limits**

- It is not notarised, so macOS blocks it the first time you open it.
- It runs on both Apple silicon and Intel, but has only been tested on an Apple silicon Mac with macOS 27.

**Checksum (SHA-256)** for `Siphon-0.1.0.dmg`:

```
5e10aa8810ba2dbaeb25088684e2f42e52b85390783f803931a777c424a6fa72
```
