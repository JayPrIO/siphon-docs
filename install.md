---
title: Install
description: Install Siphon with Homebrew or from the dmg, open it for the first time, update it and remove it.
---
# Install Siphon

Homebrew is the quickest way. You can also download the dmg yourself.

You need macOS 15 or later, on Apple silicon or Intel.

## With Homebrew

```bash
brew install --cask kaihiwatari8/tap/siphon
```

Siphon comes from its own tap, not from Homebrew's main collection. Homebrew may ask you to confirm that you trust it. Using the full name, as above, trusts only Siphon and not everything in the tap.

## Without Homebrew

{: .steps}
1. Download the latest `Siphon` dmg from the [releases page](https://github.com/KaiHiwatari8/homebrew-tap/releases).
2. Open it and drag Siphon into Applications.
3. Eject the disk image.

To check the download first, compare its SHA-256 checksum with the one in the [release notes](releases.md):

```bash
shasum -a 256 ~/Downloads/Siphon-*.dmg
```

## First open

Siphon is not yet signed with an Apple Developer ID and has not been notarised, which means Apple has not checked it. macOS blocks apps like this until you allow them yourself. Only do this for software you trust.

{: .steps}
1. Open Siphon. macOS says it could not verify the app. Close the message without moving Siphon to the Trash.
2. Open **System Settings**, then **Privacy & Security**, and scroll down to **Security**.
3. Next to the note about Siphon, choose **Open Anyway** and enter your password.

You only need to do this once for each version.

Next, [allow Full Disk Access](permissions.md) so Siphon can see everything an app left behind.

## Update

```bash
brew upgrade --cask siphon
```

If you installed from the dmg, download the new version and replace the old one. Siphon does not check for updates by itself.

After an update, macOS may treat Siphon as a new app. You may have to choose **Open Anyway** again, and turn Full Disk Access off and on again.

## Remove Siphon

Siphon does not remove itself, so use Homebrew:

```bash
brew uninstall --cask siphon
```

Add `--zap` to delete its settings and history too. After that, Siphon can no longer put earlier removals back.

If you installed from the dmg, drag Siphon to the Trash. Its own files are here:

- `~/Library/Application Support/io.jaypr.siphon`
- `~/Library/Preferences/io.jaypr.siphon.plist`
