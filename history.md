---
title: Put things back
description: Undo a removal with Siphon's History, and what cannot be undone.
---
# Put things back

Siphon records where each removed file came from. While the files are still in the Trash, you can return them.

{: .steps}
1. Open **History** and find the app.
2. Choose **Put Back**.

Siphon returns the app and its files to where they were. It never overwrites anything. If something else is in a file's place now, that file stays in the Trash and Siphon tells you.

## Files that needed a password

Finder moved these, so only Finder can return them. Open the Trash, right-click the file and choose **Put Back**. History shows how many files this affects.

## What cannot be undone

- Anything you have emptied from the Trash.
- Caches cleared in **Clean Up**, which are deleted for good.
- Apps removed by Homebrew. Install them again with `brew install --cask <name>`.
- Installer records and protected command links. Reinstall the app if you need them.
- Privacy permissions that were reset. The app asks for them again.
- Background services that were stopped. They start again when you open the app or restart your Mac, once their files are back.

## Forget

**Forget** removes an entry from History. The files stay in the Trash, but Siphon can no longer return them.
