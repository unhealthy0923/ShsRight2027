# Conversation Log

Project-related conversation summaries. New entries are appended after substantive work; this is not a verbatim transcript.

## 2026-12-06 — Site Identity and Structure

- The site identity was changed to `응답하라 1998`, with `www.shsright2027.com` as the displayed address. Shared interface strings were organized in `src/strings.xml` and loaded through `src/strings.js`.
- The user set a late-1990s Korean PC-communications design direction inspired by HiTEL and NowNuri. A shared responsive theme was added in `src/retro.css` and imported by page stylesheets.
- A shared back button was added to content pages. It uses browser history and falls back to the main menu.
- The GitHub Pages project URL returned 404 while `/main.html` worked. A root `index.html` was added as the public entry point.
- The user asked for a title page inspired by the structure of a Cheollian-era service screen. The entry page now presents service/status, connection details, signup, and a terminal-style footer.
- The direct-connect action was replaced by `응답하라 1998 가입신청`, linking to the supplied Google Form in a new tab.
- The unreferenced legacy `drawing.html` page was deleted; the active drawing route is `drawing/main.html`.

## 2026-12-11 — Persistent Project Notes

- The user requested project-structure and design documentation in `.agent`, plus an ongoing record of project conversations.
- Added this structure/design documentation and a concise conversation log. Root `AGENTS.md` instructs future project agents to read the notes and append dated summaries after substantive project work.

## 2026-12-11 — Work Branch

- The user specified that future work must go on `1998_login` and that the `main` branch must never be touched.
- Created and switched to local branch `1998_login` from the existing `master` HEAD. The existing `.agent/` and `AGENTS.md` files remain intact.
- Added branch-safety instructions to `AGENTS.md` and this project guide. The remote currently has no `origin/1998_login`; no commit or push was made.

## 2026-12-11 — Visual Reference Update

- The user specified that future designs must follow the attached PC-communications reference image: sample its background color, and use white for all text and border lines.
- Updated `src/retro.css` to a uniform classic navy background (`#000080`) with white text, links, indicators, borders, and separators. Removed the previous teal/yellow palette, scanline texture, and reading-mode color overrides.
- Updated `.agent/design-concept.md` and `AGENTS.md` so the latest user-provided image remains the design source of truth for future work.

## 2026-12-11 — Login Flow

- The user requested an ID/password screen before the main menu, accepting any entered ID and allowing entry only when the password matches the configured value.
- Added `login/index.html` and `login/login.js`; linked the title page's login action to this screen while preserving the separate signup-form link. A matching password routes to `main.html`; a mismatch shows an inline error.
- Added shared login labels and white-on-navy form styling. Documented that a client-side password check is not secure and does not protect direct access to static pages.

## 2026-12-11 — Signup-Only Title Page

- The user asked to show only the signup action on the title page for now and hide the login button.
- Removed the title-page link to `login/index.html`, restored the signup action to item 01, and changed the section copy to signup-only language. Kept the login screen and script available but unlinked.

## 2026-12-11 — Unframed Title Page

- The user asked to remove the outer box enclosing the title-page content.
- Removed the outer shell border on the landing page only; preserved the shared shell and frame on the login screen and retained internal white separators.

## 2026-12-11 — Full-Viewport Landing Page

- The user asked to expand the centered title page so it fills the screen.
- Removed the landing page's centered max-width layout and body padding, set its shell to full viewport width and minimum height, and allowed the content area to use remaining vertical space. The login page and section pages retain their existing layouts.

## 2026-12-11 — CRT Reference Update

- The user replaced the earlier ASCII monitor direction with a white CRT monitor photo as the title-page frame reference.
- After the user added the source photo to `images/`, replaced the CSS-drawn frame with the actual JPG and positioned the title-page content over its blank display area. Removed the duplicate CSS hardware treatment and documented the asset.

## 2026-12-11 — White Monitor Backdrop

- The user asked for the area outside the monitor image to be white.
- Set a white background on the landing page only; the display overlay and other pages remain navy.

## 2026-12-11 — HOST Label

- The user requested replacing the HOST field value with `2027셩뷘♡`.
- Added a dedicated `portal_host_value` string and changed only the HOST row, preserving the website domain in other locations.

## 2026-12-11 — Mobile Title Page Readability

- The user asked to remove the title-page command prompt and make text larger on mobile.

## 2026-12-12 — Group Mail Pages Under 1979

- Moved the `inbox`, `sent`, and `menu` folders into `1979/`.
- Updated page, stylesheet, script, and navigation paths for the new locations; documented the revised structure.
- Verified the moved routes and shared asset paths, and ran `git diff --check`.

## 2026-12-12 — Add 2027 Page Tree

- Duplicated the `1979/` inbox, menu, and sent-page structure under `2027/`.
- Routed the `2027` login password to the new menu and made the shared back button return to the matching inbox.
- Documented the parallel page trees and validated local page and stylesheet references.

## 2026-12-12 — Set 2027 Visitor Name

- Changed the shared connection-info line on pages under `2027/` to show `접속자 : 2027혜성부인♡`.
- Kept the `1979/` visitor and login guest labels unchanged.

## 2026-12-13 — Mobile Typography Consistency

- Raised shared mobile body text from 15px to 16px and post-list table text from 14px to 16px, including the 2027 message page and other inbox lists.
- Kept secondary mobile copy at a readable minimum of 14px and raised the connection-info line to 16px.
- Confirmed pages use the shared `src/retro.css`; ran `git diff --check`.

## 2026-12-17 — Landing Screen Scrollbar

- The user asked to rename the main-menu item `3. 기타` to `3. 영상`.
- Changed the shared menu string only; its existing `other/main.html` destination remains unchanged.
- Made the CRT monitor's landing-page screen show a persistent vertical scrollbar inside the monitor overlay.
- Styled the scrollbar in the existing navy-and-white palette and validated the stylesheet diff.

## 2026-12-17 — Separate 1979 Post Headers

- The user requested separate number, header, title, and sender fields for 1979 inbox posts.
- Added the `header` field to the existing drawing post and split its bracketed prefix from the title. Updated 1979 inbox lists and detail pages to render the four fields separately; required the header field for those pages while preserving the 2027 and sent-mail schemas.
- Updated the project structure notes and validated the JSON and shared post renderer.