---
title: Clean up caches
description: Which caches, logs and crash reports Siphon can clear, and what it leaves alone.
---
# Clean up caches

Clean Up frees space by deleting files that apps can make again. It works from a fixed list of known caches and ignores everything else.

{: .steps}
1. Open **Clean Up** and wait for the scan.
2. Check the list. Quit any app marked **Open now** and choose **Scan Again** if you want to clear its cache.
3. Choose **Clear…** and confirm.

> Clean Up deletes files for good. They do not go to the Trash, because that would not free any space, and History cannot bring them back.
{: .warn}

![The Clean Up page, with app caches and old crash reports selected and developer caches not selected](assets/clean-up.png)

## App caches

These are selected for you, except for apps that are open.

| Cache | What Siphon clears |
|---|---|
| Most Mac apps | Web and image caches inside the app's folder in `~/Library/Caches` |
| Updates | Files left over after an app updated itself |
| Chrome, Edge, Brave, Arc, Vivaldi, Chromium | Browsing cache |
| Firefox | Browsing cache |
| Apps built on web technology | Web cache, once Siphon has confirmed that the folder is a real browser profile |

Passwords, bookmarks, history, tabs and sign-ins are not touched. Pages and images load a little slower the first time afterwards.

## Old logs and crash reports

Siphon clears logs and crash reports in `~/Library/Logs` that are more than a week old. They are selected for you. If you are in the middle of reporting a crash to a developer, untick **Crash reports** first.

## Developer caches

These are safe to clear but can take a long time to rebuild or download again, so they are never selected for you.

| Cache | What happens next |
|---|---|
| Xcode build data | Your next build is slow |
| Xcode device support | Copied again when you connect a device |
| Simulator caches | Rebuilt when a simulator starts |
| Swift packages, CocoaPods, Yarn, pip, npm, Gradle, Cargo | Downloaded again when needed |
| Go build cache | Rebuilt the next time you build |
| Playwright browsers | Reinstall them with `npx playwright install` |

## Why some caches are missing

Some apps keep real data in their cache folder, so Siphon skips anything it does not recognise. It also leaves alone caches that belong to macOS and Apple apps, offline data stored by websites, and any cache that is in use.
