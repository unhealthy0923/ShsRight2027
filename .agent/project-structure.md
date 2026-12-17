# Project Structure

## Overview

`LILLY` is a static website built from HTML, CSS, and browser JavaScript. It has no package manager, application build step, or server-side runtime. The repository is published as a GitHub Pages project site.

```text
LILLY/
  index.html              PC-communications-inspired title / signup page
  login/
    index.html            ID/password screen before the main menu
    login.js              Client-side password check and menu-page redirect
  1979/
    inbox/
      main.html           Main menu: stories, drawing, and other
      main.css            Imports the shared retro theme
      drawing/
        main.html         Drawing post list
        post.html         Drawing post detail view
        main.css          Imports the shared retro theme
        posts.json        Drawing post data
      fanfiction/
        main.html         Fanfiction post list
        post.html         Fanfiction post detail view
        main.css          Imports the shared retro theme
        posts.json        Fanfiction post data
      other/
        main.html         Other post list
        post.html         Other post detail view
        main.css          Imports the shared retro theme
        posts.json        Other post data
    menu/
      index.html          Numbered service menu after successful login
    sent/
      main.html           Sent-mail list
      post.html           Sent-mail detail view
      posts.json          Sent-mail post data
  2027/
    inbox/
      main.html           JSON-driven received-mail list
      posts.json          Received-mail data
      hsmsg/main.html     Detail view for a received message
  src/
    retro.css             Shared visual system
    strings.js            Loads XML strings and adds back buttons
    posts.js              Loads JSON post lists and detail views
    strings.xml           Shared Korean and English interface strings
  images/
    1a315a6d498d2fac165af98d1408e08d.jpg  Landing-page CRT monitor frame
  .agent/
    README.md
    project-structure.md
    design-concept.md
    conversation-log.md
  AGENTS.md               Instructions for future project conversations
```

## Navigation and Runtime

- `index.html` is the GitHub Pages entry point. Its primary action links to `login/index.html`.
- The title page currently exposes login rather than the signup form. The previous Google Form URL is not shown on the title page.
- `1979/inbox/main.html` is the site's main menu; section links lead to `fanfiction/main.html`, `drawing/main.html`, and `other/main.html` (displayed as `3. 영상`).
- Drawing, fanfiction, and other post lists show four columns: number, header, title, and sender.
- Each 1979 inbox section loads `number`, `header`, `title`, `sender`, and `content` from its local `posts.json`; its `post.html` detail view displays those fields separately. The 1979 sent list retains `number`, `title`, `sender`, and `content`, with `sender` shown as the recipient. The 1979 inbox root remains a category menu. The 2027 inbox list and `hsmsg/main.html` share `2027/inbox/posts.json` and retain their existing fields.
- Add 1979 inbox posts with `number`, `header`, `title`, `sender`, and `content` fields. Sent-mail and 2027 posts retain their existing four-field schema. For the sent list, `sender` contains the recipient shown under `수신자`.
- `src/posts.js` renders list rows and detail fields from JSON.
- Each section stylesheet imports `src/retro.css` using a relative path from its own directory.
- Pages load `src/strings.js`. It reads `src/strings.xml`, replaces elements marked with `data-string`, and prepends a browser-back button to `.main` pages. If browser history has no previous page, the button returns to the root `main.html`.
- After a successful login, `login/login.js` routes the `19791127` password to `1979/menu/index.html` and the `2027` password to `2027/menu/index.html`. Each menu links to its own inbox and sent pages. The ID is ignored; the password check is client-side and is not security. The shared back button returns to the matching inbox.
- `src/strings.js` appends the shared `접속 정보 / 접속자 : 해숭이` line to each HTML page that loads it.
- Serve the site over HTTP so the browser can fetch the XML strings and JSON post data. For example, from the parent directory run `python -m http.server 8000 --directory LILLY`, then open `http://localhost:8000/`.
- `drawing.html` was removed because it had no project references; the active drawing route is `drawing/main.html`.

## Editing Guidance

- The active work branch is `1998_login`. Never modify the `main` branch; verify the active branch before editing.
- Keep shared labels in `src/strings.xml` and use `data-string` keys in HTML.
- Keep common visual rules in `src/retro.css`; avoid reintroducing duplicated section-specific themes.
- Preserve existing user-authored page content and verify relative paths after moving or adding pages.