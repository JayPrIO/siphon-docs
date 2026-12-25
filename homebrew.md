---
title: Homebrew apps
description: How Siphon uninstalls apps that came from Homebrew and finds what Homebrew leaves behind.
---
# Homebrew apps

If Homebrew installed an app, Homebrew should remove it, or its records will be wrong. Siphon hands over that step, then finds what is left.

{: .steps}
1. Choose the app. Apps from Homebrew are marked **Homebrew** in the list.
2. Choose **Uninstall with Homebrew…**. Siphon shows the exact command it will run.
3. Choose **Uninstall**. If the button says **Open Terminal**, Homebrew needs your password, and you type it there.
4. Siphon checks that the app is gone and lists the leftovers.
5. Choose **Move to Trash** to remove them, or **Keep These Files** to leave them.

![A Homebrew app in Siphon, with a note that Homebrew removes the app first](assets/homebrew.png)

You can also run the command yourself and then choose **I've Uninstalled It**. Siphon checks before it goes on.

> Homebrew deletes the app instead of moving it to the Trash. Siphon can put the leftovers back, but not the app. Reinstall it with Homebrew if you change your mind.
{: .warn}

## What Siphon runs

```bash
brew uninstall --cask <name>
```

It never adds `--zap`, which deletes files for good based on a fixed list. Siphon reads that list as a clue, shows you the files and moves them to the Trash. It also tells Homebrew not to update itself or remove other packages at the same time.

If one Homebrew package installed several apps, Homebrew removes them together. Siphon names the others before you confirm.

## Unfinished

Once Homebrew has removed an app, it is no longer in the list of installed apps. If you leave before dealing with its files, the app appears under **Unfinished** at the top of the list, even after you restart Siphon. Choose it to carry on.

An app leaves **Unfinished** when you remove its files, choose **Keep These Files** or install it again.

## Homebrew's downloads

Homebrew keeps the installer it downloaded for each app. Siphon lists that too, as **Homebrew's downloaded copy of this app**.

## Command line tools

Siphon only handles apps. For command line tools, use `brew uninstall` as usual.
