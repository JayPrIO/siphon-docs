---
title: Where Siphon looks
description: Every folder Siphon searches for files left behind by an app.
---
# Where Siphon looks

This is the full list of places Siphon searches when you uninstall an app. It never removes an app's files from anywhere else.

`~` is your home folder. **Both** means Siphon looks in `~/Library` and `/Library`.

## App data

| Folder | Where |
|---|---|
| `Application Support` | Both |
| `Containers`, `Group Containers`, `Application Scripts` | `~/Library` |
| `~/.local/share`, `~/.local/state` | Home folder |
| Hidden folders in your home folder | Home folder, weak matches only |

## Settings

| Folder | Where |
|---|---|
| `Preferences`, `Preferences/ByHost` | Both |
| `Saved Application State` | `~/Library` |
| Recent documents lists | `~/Library` |
| `~/.config` | Home folder |

## Caches

| Folder | Where |
|---|---|
| `Caches` | Both |
| `HTTPStorages`, `WebKit`, `Cookies` | `~/Library` |
| `~/.cache` | Home folder |
| Your temporary and cache folders in `/private/var/folders` | System |

## Logs and crash reports

| Folder | Where |
|---|---|
| `Logs`, `Logs/DiagnosticReports` | Both |
| `Application Support/CrashReporter` | Both |

## Background items

| Folder | Where |
|---|---|
| `LaunchAgents` | Both |
| `LaunchDaemons`, `PrivilegedHelperTools` | `/Library` |

## Plug-ins

| Folder | Where |
|---|---|
| `Internet Plug-Ins`, `PreferencePanes`, `QuickLook`, `Spotlight` | Both |
| `Screen Savers`, `Input Methods`, `Services` | Both |
| `Audio/Plug-Ins` (Components, HAL, VST, VST3) | Both |
| `Extensions` | `/Library` |

## Other places

| Folder | Notes |
|---|---|
| `Receipts` | Both |
| `/Library` | Only folders an app added |
| `/Users/Shared` | |
| `/opt` | Never Homebrew's folder |
| `/usr/local/bin` | Only links that point into the app |
| `~/Library/Caches/Homebrew` | Only the app's own download |

Siphon does not search inside your Documents, Desktop, Downloads, Pictures, Music or Movies folders.
