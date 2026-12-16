# GS Blocks

Two custom Gutenberg blocks, built with `@wordpress/scripts` (React, SCSS, `block.json` API v3).

| Block | Type | What it shows |
|---|---|---|
| **Testimonial Card** (`gs-blocks/testimonial-card`) | Static (`save.js`) | Quote, author, role and optional photo. Editable inline, with colour, spacing and font-size support. |
| **Latest Projects** (`gs-blocks/latest-projects`) | Dynamic (`render.php`) | Latest entries of any public post type as a responsive grid. Settings: content type, count, columns, excerpt. |

## Why two blocks

- The static block shows how block content is stored in the post (attributes sourced from HTML, `RichText`, `MediaUpload`).
- The dynamic block shows server-side rendering: `save` returns `null`, `render.php` runs a `WP_Query`, input is sanitised and output escaped, and the editor preview uses `ServerSideRender`.

## Requirements

WordPress 6.4+, PHP 7.4+, Node 18+.

## Install and run

```bash
git clone https://github.com/YOUR-USERNAME/gs-blocks.git
cd gs-blocks
npm install
npm run build      # production build into build/
npm start          # watch mode
```

Copy the folder to `wp-content/plugins/gs-blocks` (or symlink it) and activate **GS Blocks**.

## Structure

```
gs-blocks.php            plugin bootstrap, registers both blocks
src/testimonial-card/    block.json, edit.js, save.js, SCSS
src/latest-projects/     block.json, edit.js, render.php, SCSS
build/                   compiled output (git-ignored)
```

## Workflow

Gitflow-style branching: `main` is stable, `develop` is integration, work happens on `feature/*` branches merged back through pull requests.

## Roadmap

- [ ] Block variations for the testimonial card (compact, with large quote mark)
- [ ] Taxonomy filter for Latest Projects
- [ ] PHPUnit test for `render.php`
- [ ] GitHub Actions: lint and build on pull requests
