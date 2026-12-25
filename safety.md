---
title: Safety rules
description: The rules Siphon follows before it removes anything.
---
# Safety rules

Siphon checks each file twice, once when it lists it and again just before it moves it. The second check does not rely on the first.

## What is selected for you

A file is only selected if all of these are true:

- An exact clue ties it to the app.
- No other installed app seems to use it.
- It does not look like it holds your documents.

## What is checked before a file moves

- It is inside one of [the folders Siphon may clean](locations.md).
- It is not one of those folders itself, or a folder that contains one.
- Its name does not belong to macOS.
- Its path does not pass through a link that could lead somewhere else.
- It is the same file Siphon showed you. If it was replaced since the scan, it is left alone.

## What is never touched

- Files and folders whose names belong to Apple or macOS, and apps that are part of macOS
- Your keychain and iCloud Drive
- Settings you share between tools, such as `.ssh`, `.gnupg`, `.aws`, `.kube`, `.netrc`, `.npmrc` and your shell, Git and Vim settings
- Homebrew's own folder
- Siphon itself

## The order of a removal

{: .steps}
1. Reset the app's privacy permissions, if you left that on.
2. Move the app to the Trash. If that fails, stop here and leave its files alone.
3. Stop the app's background items.
4. Move the selected files, saving a record after each one.

If the app needs an administrator password, Finder moves it together with the other files that need one.

## Administrator access

Siphon does not install a helper that runs with full rights. Finder moves protected files after you enter your password. Three of Apple's own tools do the rest: `launchctl` stops background services, `pkgutil` clears installer records and `rm` deletes command links in `/usr/local/bin`.

When a command link needs your password, it is deleted instead of moved to the Trash. A link only points to the app, so no data is lost with it.
