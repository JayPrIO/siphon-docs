---
title: What it cannot remove
description: Traces of an app that Siphon cannot or will not remove, and what you can do about them.
---
# What it cannot remove

Siphon removes the files an app leaves behind. Some traces are kept by macOS itself or live outside your Mac.

## Kept by macOS

- **System logs and usage history.** macOS mixes entries for all apps together and clears old ones over time.
- **Backups.** Time Machine keeps older copies until it needs the space.
- **System extensions.** Only the app that installed one can remove it. If an app has its own uninstaller, or an option to remove its extension, use that before Siphon.

## Left alone on purpose

- **Keychain items.** Saved passwords and keys may still be useful. Delete them in Keychain Access or Passwords.
- **iCloud data.** It is shared with your other devices. Manage it in System Settings, under your name and then iCloud.
- **Documents you saved.** Files in Documents, Desktop and similar folders are yours, whichever app made them.

## Outside your Mac

Uninstalling does not close an account or cancel a subscription. Do that with the developer or in the App Store.

## Files with unrelated names

If an app stored a file under a name that has nothing to do with the app, and no installer record mentions it, Siphon will not find it.
