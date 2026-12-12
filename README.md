# Liquid Glass showcase

Every component from the official Liquid Glass registry on one page, with a live
demo of each one. The kit is installed in `src/components/liquid-glass` as the
reference; agents may change it, but only in a clone. Copy the kit to a path such
as `src/components/liquid-glass-local` before editing.

Each component section has a full-width default baseline followed by four custom
examples in a 2x2 grid. The whole page has 88 custom cards, 67 of them with a reset.
The Code view explains every kit file and lets you search by name or purpose.

## Run

```bash
npm install
npm run dev
```

## Single HTML file

```bash
npm run build
```

The build inlines the app into `dist/index.html` (no external assets), plus a copy
at `liquid-glass.html` in the project root. Open either one directly in a browser.

## Stack

React 19, Tailwind CSS v4, Vite, UI SDK beta (`@ui-sdk/core`, `@ui-sdk/react`),
Hugeicons, and NumberFlow (`@number-flow/react`) for the rolling figures. The glass
engine needs WebGL2; without it every component keeps its CSS fallback.

## Theme

The showcase chrome and its text levels are defined in `src/index.css`:

- Background `#05070b`; raised surfaces `#0a0d14` and `#0f131b`.
- Borders `rgba(255, 255, 255, 0.08)`; strong borders at `0.13`.
- Text `#f2f5fa`, secondary `#a8b3c4`, tertiary `#6f7b8f`.
- Accent `#7dd3fc`; support violet `#c4b5fd`, success `#6ee7b7`, warning `#fcd34d`, danger `#fda4af`.

Labels are sentence case in the sans face, 12–13.5px; body copy 13.5–15px; page titles
30–34px. There are no tracked uppercase mono labels in the chrome. The type stack is local:
Segoe UI Variable Text for body, Segoe UI Variable Display for headings and Cascadia Mono
only for code, with system fallbacks. No webfont is downloaded. One faint radial light at
the top of the page is the only background decoration.

The topbar is a full-width sticky bar with a hairline bottom border. It uses the kit's real
`GlassTabs` for view switching. The sidebar is a plain list of component names grouped by
category, with its own filter. The showcase container is capped at 1800px. Code, Agents
and Lab share the same width, compact header and flat surfaces; their only glass is the
live kit demo, such as the Lab bench. Section cards use the same material in CSS so the
88 demos do not add another 88 WebGL surfaces; the components inside them are still the
real glass.

Each component section opens with its name, its verb, the one-line summary from the agent
catalog and a copyable import line, with the default example beside it in the same
two-column grid as the four custom examples. Card captions are the label, an optional note
and a reset icon. The footer is one line of file links. The interface icons live in
`src/showcase/icons.tsx` as one custom 24px stroke set; demo content keeps its own icons.

`Cmd/Ctrl + K` opens a command palette over any view: search the 22 components or jump
to a view, then press Enter. The header search button opens the same palette.

## Performance

Sections use `content-visibility: auto` with an intrinsic size, and anchor navigation
temporarily unlocks layout so jumps land on the right pixel. The 88 card stages no
longer use backdrop blur, and the aurora no longer uses filter blur. In a headless
1440×900 run, scripting measured in the first seconds fell from about 4.3s to 1.2s and
repeat scrolling settled at roughly 16ms then 13ms average frame gaps. The first pass
through unseen sections still initializes their WebGL glass, which is the remaining cost.

## Lab

The Lab bench edits the engine's springs, pull, cohesion, light, popup motion and control
optics live. **Randomize** also changes the palette, button and group sizes, slider size and
color, material/tint, icons, value display, selected delivery option, popover placement,
tempo and every engine value. **Reset** restores all of them.

## For agents

The site has an **Agents** view with a searchable reference for every component:
purpose, exact import, usage, props, accessibility, customization rules and copy/download
actions for Markdown and JSON.

Machine-readable context is also available without the UI:

- `llms.txt`: compact agent index and customization rules.
- `llms-full.txt`: full component reference, generated from the local liquid-glass skill.
- `liquid-glass.html` embeds the full catalog and Markdown as
  `#liquid-glass-agent-catalog` and `#liquid-glass-agent-reference`.
- The Code view explains every kit file with **What it is** and **What it's for**;
  the same map is embedded as `#liquid-glass-code-map`.

The kit in `src/components/liquid-glass` is the installed reference. To change it, clone
the folder to a path such as `src/components/liquid-glass-local` and edit the clone.
Prefer documented props, `className`, `material`, `tint` and the `--glass-tint` CSS variable.
