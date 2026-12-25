---
title: Uninstall an app
description: Choose an app, check the files Siphon found and move them to the Trash.
---
# Uninstall an app

Choose an app, check what Siphon found, then move it all to the Trash.

{: .steps}
1. Open **Uninstall** and choose an app from the list, or drop the app onto the window.
2. Check the files. Point at one to see its full path and every reason it matched. Right-click to show it in Finder.
3. Choose **Move to Trash**. If the app is open, Siphon offers to quit it first.
4. If a file needs an administrator password, macOS asks for it.
5. Empty the Trash when you are sure. Until then you can [put everything back](history.md).

If the app came from Homebrew, the button says **Uninstall with Homebrew…** instead. See [Homebrew apps](homebrew.md).

![The review list for an app called Notely. Its container is not ticked because it may hold documents.](assets/uninstall.png)

## Read the list

| Section | What it means | Selected for you |
|---|---|---|
| **Belongs to this app** | The file is tied to the app by its ID, a link or another exact clue | Yes, unless it has a warning |
| **Probably related** | Same name or same developer | No |
| **Weak matches** | The name only contains the app's name. Hidden until you choose to show them | No |

A lock means the file needs an administrator password. [How matching works](matching.md) explains every reason in detail.

## Warnings

**May hold documents you created.** The app's container has files in its Documents folder, or macOS would not let Siphon check. Open it in Finder and copy out anything you need before you select it.

**Another installed app may use this too.** Removing the file could affect the other app. Leave it unless you are removing both.

**Select All** skips files with a warning. You have to tick those one by one.

## Privacy permissions

**Also reset its privacy permissions** makes macOS forget the access you gave the app, such as the camera, microphone and screen recording. It is on by default. macOS only allows this while the app is still installed, so it happens at the start and is not undone if you put the app back.

## The order things happen

Siphon removes the app first, and its files only once the app is gone. If you cancel the password prompt or the app cannot be moved, its files stay where they are.

If some files could not be removed, the result page lists each one with the reason. The app also stays under **Unfinished**, so you can try again later.

## Apps that are not listed

Siphon lists apps in `/Applications` and `~/Applications`, including subfolders. Apps that are part of macOS are left out. If an app is somewhere else, move it into Applications first.
