# Siphon docs

The documentation for [Siphon](https://github.com/KaiHiwatari8/homebrew-tap), a macOS app that removes other apps along with the files they leave behind.

Published with GitHub Pages at <https://siphon.docs.jaypr.io>.

## Edit a page

Each page is a Markdown file in the top folder. GitHub rebuilds the site when you push to `main`.

- `_data/nav.yml`: the sidebar and the order of pages
- `_layouts/default.html` and `assets/`: the design, search and screenshots

To add a page, create the Markdown file with a `title` and add it to `_data/nav.yml`. Link to other pages by file name, such as `[Install](install.md)`.

## Preview

```bash
gem install jekyll:3.10.0 webrick jekyll-relative-links jekyll-sitemap jekyll-seo-tag kramdown-parser-gfm
jekyll serve
```

## For a new Siphon release

Add the version and its checksum to `releases.md`.
