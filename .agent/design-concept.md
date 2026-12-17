# Design Concept

## Direction

The user's attached PC-communications screen is the source of truth for all future design work. Use it as the visual reference rather than the earlier palette or any generic retro interpretation. The layout may adapt to each page, but the colors and typography treatment should remain consistent with the reference.

## Visual System

- Use classic deep navy blue (`#000080`) as the page and panel background, sampled to match the attached image.
- Use pure white (`#ffffff`) for all text, links, status indicators, separators, outlines, and borders.
- Do not introduce colored accents, tinted panels, gradients, or non-white border lines unless the user supplies a new reference or asks for a deliberate exception.
- Keep the compact, text-led PC communications layout: narrow top bar, clear title, aligned information/menu rows, horizontal rules, and command prompt/footer.
- Preserve readable Korean text, keyboard focus visibility, and responsive layouts. On narrow screens, stack columns without overlap.
- The post-login menu uses a compact late-1990s bulletin-board layout: top status bar, numbered service links, short HOT/INFO notices, a framed primary link, and a command footer. Keep it in the shared navy/white palette.
- Continue using the shared stylesheet `src/retro.css` so the same palette applies across every page.

## Title Page
The root `index.html` acts as a service title page inside the monitor image at `images/1a315a6d498d2fac165af98d1408e08d.jpg`. The area outside the monitor image is white; the photo's blank display area is overlaid with the navy signup page. Keep the page usable on mobile with a scrollable display overlay and readable text (at least 14px for body and menu copy). The image provides the white CRT bezel, speaker grilles, controls, and stand. Keep the existing navy-and-white interface treatment inside the screen. The title page shows the signup action without the command prompt. The primary action is `응답하라 1998 가입신청`, opening the configured external form in a new tab. Do not restore an immediate redirect or a direct-connect button unless requested.


## Shared Interaction and Content

- Interface labels live in `src/strings.xml`; pages bind them through `data-string` and `src/strings.js`.
- Every page that loads the shared string script ends with the compact white-on-navy connection-info line.
- A back button is added to pages with a `.main` container. It uses browser history when possible and falls back to the main menu.
- Keep controls keyboard-focusable and provide visible focus styles. Preserve link and button semantics.
- Keep the reading-mode typography larger and calmer than the normal navigation screens.
- Test XML loading over HTTP; opening HTML directly with `file://` can prevent browser fetch from loading the XML.