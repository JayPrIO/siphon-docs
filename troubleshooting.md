---
title: Troubleshooting
description: Fixes for common problems with Siphon.
---
# Troubleshooting

## macOS says it could not verify Siphon

This is expected for now, because Siphon is not notarised yet. Follow [First open](install.md#first-open).

## "Limited access" stays after I allowed Full Disk Access

Quit Siphon and open it again. If the box is still there, turn Siphon off and on again in **System Settings**, **Privacy & Security**, **Full Disk Access**, then reopen it. After an update, you may need to remove Siphon from that list with the minus button and add it again.

## "macOS blocked access"

macOS protects the file. [Allow Full Disk Access](permissions.md) and try again.

## "Allow Siphon to control Finder"

Turn on Finder under Siphon in **System Settings**, **Privacy & Security**, **Automation**, then try again.

## "The password request was cancelled"

Nothing that needed the password was removed. If the app itself needed it, the app and all of its files are still in place. Choose **Move to Trash** to try again.

## "It changed since the scan, so it was left alone"

Something replaced the file after Siphon listed it, usually because the app or its background item was still running. Quit the app, choose it again and retry.

## "Its background service keeps running until you restart the Mac"

The files were moved, but the service could not be stopped. Restart your Mac to finish.

## The app will not quit

Siphon asks apps to quit and never forces them, so you do not lose work. Look for a save prompt in the app, or quit it yourself and try again.

## "Homebrew still lists … as installed"

Homebrew did not finish. Check the Terminal window for an error, or run the command shown in Siphon yourself. Then choose **I've Uninstalled It**.

## An app is under "Unfinished"

The app is gone, but some of its files are still there. Choose it to remove them, or choose **Keep These Files** to clear it from the list.

## I removed the wrong thing

Do not empty the Trash. Open **History** and choose **Put Back**. See [Put things back](history.md).

## Something else

[Report a problem on GitHub](https://github.com/KaiHiwatari8/homebrew-tap/issues). Include your macOS and Siphon versions and what you expected to happen. Reports are public, so leave out file names you would rather keep private.
