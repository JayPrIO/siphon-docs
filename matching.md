---
title: How matching works
description: The clues Siphon uses to link files to an app, and how sure each one makes it.
---
# How matching works

Before it removes anything, Siphon reads the app itself. It collects the app's ID, its helpers and extensions, its shared containers, its developer and any installer or Homebrew records. Then it looks for files that match.

Every match has a reason, shown under the file's name.

## Belongs to this app

These clues are exact.

| Reason shown | What it means |
|---|---|
| Named after the app's ID | The file is called, for example, `com.example.notes.plist` |
| Starts with the app's ID | For example `com.example.notes.helper` |
| Belongs to a part of the app | Named after a helper or extension inside the app |
| The app's own shared container | The app's signature lists this container |
| Starts a program inside the app | A background item that runs something in the app |
| A command that opens this app | A link in `/usr/local/bin` that points into the app |
| A crash report from this app | Named after the app's program |
| Homebrew's downloaded copy of this app | The installer Homebrew kept |

## Probably related

These are good clues, but they can be wrong, so nothing here is selected for you.

| Reason shown | What it means |
|---|---|
| Has the same name as the app | Another app could share the name |
| From the same developer | It could belong to another app by the same developer |
| Named after the app's developer, or inside the developer's folder | As above |
| Installed by the package… | The app's installer put it there |
| Homebrew lists this as part of the app | It is on Homebrew's list for the app |

If two independent clues agree, such as the name and an installer record, Siphon treats the file as belonging to the app.

## Weak matches

These only contain the app's name somewhere, or are hidden folders in your home folder with the same name as the app. Many have nothing to do with the app. They stay hidden until you choose to show them.

## When two apps match

Siphon checks every match against your other installed apps. If another app is clearly the better match, the file is left out. If both could use it, Siphon shows **Another installed app may use this too** and does not select it.
