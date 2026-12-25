---
title: Siphon
---
# Remove Mac apps completely

Siphon moves an app to the Trash together with the files it left around your Mac. It shows why each file matched, and you choose what goes.

```bash
brew install --cask kaihiwatari8/tap/siphon
```

You can also [download the dmg](install.md#without-homebrew). Siphon needs macOS 15 or later and runs on Apple silicon and Intel.

> Siphon is at an early version and is not notarised by Apple. macOS blocks it the first time you open it. [Here is how to allow it](install.md#first-open).
{: .warn}

![Siphon showing the files that belong to an app called Notely, each with a checkbox, a location and a reason](assets/uninstall.png)

## What it does

**[Uninstalls apps](uninstall.md).** Siphon looks through the Library folders for settings, caches, containers, logs, background items and more. Files that clearly belong to the app are selected for you. Weaker matches are listed but left alone.

**[Works with Homebrew](homebrew.md).** If Homebrew installed the app, Siphon asks Homebrew to uninstall it first, so Homebrew's own records stay correct. Then it looks for what is left.

**[Clears caches](clean-up.md).** Siphon only lists caches it knows an app can make again, plus old logs and crash reports.

**[Puts things back](history.md).** Uninstalled files go to the Trash with a record of where they came from, so you can undo a removal.

## What it will not do

- Delete an uninstalled app's files for good. They stay in the Trash until you empty it.
- Touch files that belong to macOS, your keychain or iCloud Drive.
- Send anything off your Mac. Siphon has no network code and no analytics.

It also cannot remove every trace. [What it cannot remove](limits.md) lists the exceptions.
