# nirajbhusal.github.io

The personal website of Niraj Bhusal, at [nirajbhusal.com.np](https://nirajbhusal.com.np).

It is a vCard-style page: a round portrait, a name, and four tabs (about, resume, work, contact). It is plain HTML, CSS and JavaScript, with no framework and no dependencies. You are welcome to use the code for your own site.

## How it is put together

| Path | What it is |
| --- | --- |
| `content/site.mjs` | Every word on the site, as plain data. This is the file to edit. |
| `build.mjs` | Turns the content into the pages. Also holds the icons and cover drawings. |
| `assets/css/site.css` | All of the styling, with the colours and fonts as variables at the top. |
| `assets/js/site.js` | Tabs, the light and dark switch, the Kathmandu clock, filters and counters. |
| `assets/fonts/` | Inter and Source Serif 4, hosted with the site. |
| `portrait/`, `presentations/` | The portrait and slide decks. |
| `index.html`, `superintelligence/`, `404.html` | Built pages. Do not edit these by hand. |
| `about/`, `experience/` and similar | Small redirect pages, so links to the previous site keep working. |

## Change something

You need [Node.js](https://nodejs.org) 18 or newer. There is nothing to install.

1. Edit `content/site.mjs`.
2. Run `node build.mjs`.
3. Open `index.html` in a browser, or run `npm run serve` and visit `http://localhost:8080`.
4. Commit the changed files, including the built pages.

The build stops with an error if it finds an em dash, which this site does not use.

## How it is published

GitHub Pages serves the `main` branch from its top folder, so the built pages are committed. Anything merged into `main` is live within a minute or two. Work on a branch and check it locally first.

All links inside the site are relative, so a fork works at `username.github.io/repository-name/` without changes. Two places hold the full address and need your own: `origin` in `content/site.mjs` and the links in `404.html`, which the build writes from it.

## Design notes

- Light background `#F4F7FC` with soft blue shapes and thin circular arcs. A dark theme is one tap away.
- Navy `#0B0F19`, blue `#2563EB` and deep blue `#1E3A8A`.
- Source Serif 4 for headings, with one word in blue. Inter for everything else.
- White rounded cards, one dark card per tab, and round blue icon circles.
- With JavaScript off, all four sections show one after another. Motion is reduced for readers who ask for that.

The layout idea comes from classic vCard themes. All code, icons and drawings here were written for this site.

## Use it for your own site

1. Fork the repository, or copy the files.
2. Replace the content in `content/site.mjs`, the images in `portrait/`, `avatar.jpg` and the files in `presentations/` with your own.
3. Remove the redirect entries at the bottom of `content/site.mjs` if you do not need them.
4. Run `node build.mjs` and publish.

## Licence

The code is under the [MIT licence](LICENSE). The personal text, the photographs and the slide decks are not licensed for reuse. The fonts are under the SIL Open Font License 1.1. The `LICENSE` file has the details.
