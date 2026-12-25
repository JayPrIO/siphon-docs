---
title: Permissions
description: The macOS permissions Siphon asks for, what each one is for and how to turn them on.
---
# Permissions

Siphon uses two macOS permissions. It works without them, but finds and removes less.

## Full Disk Access

macOS hides app containers from other apps. Sandboxed apps, including most from the App Store, keep nearly all of their files there. Without Full Disk Access, Siphon shows **Limited access** in the sidebar and its lists may be incomplete.

{: .steps}
1. In Siphon, choose **Allow Access…** in the sidebar, then **Open Settings**.
2. Turn on Siphon in the list. If it is missing, drag it in from Finder. **Show Siphon in Finder** takes you to it.
3. Quit Siphon and open it again. The **Limited access** box disappears once it is working.

If the switch is already on but the box stays, turn it off and on again. This can happen after an update.

## Control of Finder

Some files need an administrator password to remove. Siphon asks Finder to move those, and macOS asks once whether Siphon may control Finder.

If you refused earlier, turn it on in **System Settings**, **Privacy & Security**, **Automation**.

## Your password

You type your password into a macOS prompt, or into Terminal for some Homebrew apps. Siphon never sees it.

One removal can bring up two prompts. The first lets Finder move the files. The second stops the app's background service and clears its installer record.

## Privacy

Siphon has no network code. It does not send file names, app lists or statistics anywhere, and it does not check for updates. Its history is stored on your Mac, in `~/Library/Application Support/io.jaypr.siphon`.
