export type CodeGuideKind = 'component' | 'control' | 'primitive' | 'engine' | 'vendor' | 'overview'

export type CodeGuide = {
  kind: CodeGuideKind
  what: string
  use: string
  note?: string
}

export const codeGuides: Record<string, CodeGuide> = {
  'index.ts': {
    kind: 'overview',
    what: 'The public barrel of the kit. It re-exports the ready-made components, their prop types and the shared building blocks.',
    use: 'Start here to see everything the installed kit exposes, then open the file for the component you need.',
  },
  'engine.ts': {
    kind: 'engine',
    what: 'The shared WebGL2 engine behind every glass surface: the lens shader, tint, rim, reflection, shadow, droplets, refraction and the frame loop.',
    use: 'It is the rendering core under the components. You normally use the components; read this when you need to understand motion, optics or performance.',
  },
  'dom-snapshot.ts': {
    kind: 'engine',
    what: 'A DOM-to-Canvas2D painter. It copies a subtree at its on-screen position so clear glass can bend the real page behind it.',
    use: 'Used by clear glass, badges and DOM-backed refraction. Read it to know what clear glass can and cannot see.',
  },
  'glass-layer.tsx': {
    kind: 'primitive',
    what: 'The low-level liquid glass layer. It turns any positioned host into glass and exposes the engine’s optics, droplets and behaviour.',
    use: 'Use it when you need custom markup that is not one of the ready-made components. Most work should use the components instead.',
  },
  'glass-popup.tsx': {
    kind: 'primitive',
    what: 'The shared popup motion: a surface and its trigger become one body of glass with a neck, a snap and a reverse close.',
    use: 'It powers selects, menus and popovers. Use it to give your own popup the same continuity as the kit.',
  },
  'glass-lens.tsx': {
    kind: 'primitive',
    what: 'The travelling glass lens used by tabs and segmented controls, designed to sit on top of your own radio group or tab list.',
    use: 'Use it when you already own the tab markup and only need the sliding glass highlight.',
  },
  'glass-counter.tsx': {
    kind: 'primitive',
    what: 'A spinning drum counter whose digits roll up or down to the new value and land with a small bounce.',
    use: 'Used by RangeSlider for its live value readout and by GlassTabs examples; under reduced motion the number simply changes.',
  },
  'glass-gather.ts': {
    kind: 'engine',
    what: 'The page-lean and ripple effect used when something arrives, such as a toast.',
    use: 'Called by the toaster. Read it when you need to understand the page motion around an arriving surface.',
  },
  'glass-sweep.ts': {
    kind: 'engine',
    what: 'The page-turn wave: a function that runs a view transition behind a band of colour, with a plain-CSS fallback.',
    use: 'Use it for the one moment a screen changes completely, such as signing in, paying or opening a product.',
  },
  'glass-wave-model.ts': {
    kind: 'vendor',
    what: 'The vendored timeline model for the Distortion Waves effect that sweepPage uses.',
    use: 'It describes where the wave, colour, edges and particles are at each moment. Keep it verbatim; it is third-party MIT code.',
    note: 'Vendored MIT code. Do not edit.',
  },
  'glass-wave-renderer.ts': {
    kind: 'vendor',
    what: 'The vendored WebGL2 renderer for the Distortion Waves effect that sweepPage uses.',
    use: 'It draws the lens, blur, colour and particles of the page turn. Keep it verbatim; it is third-party MIT code.',
    note: 'Vendored MIT code. Do not edit.',
  },
  'glass-button.tsx': {
    kind: 'component',
    what: 'A button made of liquid glass. Clear glass bends the page; tinted glass takes the background and text classes you give it.',
    use: 'Use it for one action or a link that should look like a button. It supports sizes, icons, tint, pull and asChild.',
  },
  'glass-action-button.tsx': {
    kind: 'component',
    what: 'A button for one async action whose arrow is a separate glass droplet. It merges while the action runs, shows success and can reset.',
    use: 'Use it when the outcome of a promise belongs on the button: deploy, publish, save, send.',
  },
  'glass-tabs.tsx': {
    kind: 'component',
    what: 'A segmented control whose selected lens travels between options.',
    use: 'Use it to switch views or ranges when the choice is a value, not navigation to another page.',
  },
  'glass-badge.tsx': {
    kind: 'component',
    what: 'A small tinted glass drop whose one-word label flows through the lens.',
    use: 'Use it for a short status or a “New” marker on a card, dock item or product tile.',
  },
  'glass-slide-to-confirm.tsx': {
    kind: 'component',
    what: 'A slide-to-confirm track with a glass thumb that springs back unless the gesture is completed.',
    use: 'Use it for a deliberate action a stray tap should not trigger, such as sending money or unlocking.',
  },
  'glass-card.tsx': {
    kind: 'component',
    what: 'A card of frosted glass with a rim that bends the page and a tint that keeps content readable.',
    use: 'Use it for a small piece of content over colour, imagery or motion, not as a general layout panel.',
  },
  'glass-button-group.tsx': {
    kind: 'component',
    what: 'Related actions sharing one body of glass, with items, separators and optional reveal labels.',
    use: 'Use it for a toolbar or a small cluster of actions that belong together. Give the group an aria-label.',
  },
  'glass-select.tsx': {
    kind: 'component',
    what: 'A select whose list swells out of the trigger as one body of glass.',
    use: 'Use it to pick one value from a known list inside a form or filter.',
  },
  'glass-dropdown-menu.tsx': {
    kind: 'component',
    what: 'A menu of actions that grows out of the control that opens it, with items, separators and destructive styling.',
    use: 'Use it for a few plain actions behind a button or a three-dot trigger.',
  },
  'glass-popover.tsx': {
    kind: 'component',
    what: 'A small glass surface that unfolds from its button and stays anchored to it.',
    use: 'Use it for a little more detail or a few choices about one control while the page stays usable.',
  },
  'glass-menu.tsx': {
    kind: 'component',
    what: 'A full menu the trigger grows into, with groups, checkboxes, radios, shortcuts and submenus.',
    use: 'Use it when a menu needs richer choices than a dropdown, including checkable or grouped items.',
  },
  'glass-search.tsx': {
    kind: 'component',
    what: 'A search field that looks through several layers and grows into its own results list, with async sources and layer chips.',
    use: 'Use it when one field searches different kinds of things, or when results arrive at different speeds.',
  },
  'glass-input.tsx': {
    kind: 'component',
    what: 'A glass text field with a clear drop, adornments and an error pill for validation.',
    use: 'Use it for short text entry in a form, with UI SDK’s Field around it and a GlassInputError after it.',
  },
  'glass-dialog.tsx': {
    kind: 'component',
    what: 'A pane of glass that rises over the page for a short, focused task, including alert and confirm variants.',
    use: 'Use it when the whole page must wait for an answer or a small form, especially before something irreversible.',
  },
  'glass-accordion.tsx': {
    kind: 'component',
    what: 'A list of glass pills that each open into a card, with previous, next and close controls.',
    use: 'Use it to look at one item at a time, or for FAQ-style questions. The tiles variant opens items in place.',
  },
  'glass-toast.tsx': {
    kind: 'component',
    what: 'The toaster and toast API: a queue of arriving surfaces with success, info, warning, error, loading and promise helpers.',
    use: 'Use it for news that asks nothing or offers one way back, and for the result of work that took a moment.',
  },
  'glass-date-reel.tsx': {
    kind: 'component',
    what: 'A date and time picker of wheels that turn through one shared selection band.',
    use: 'Use it when a date or time is near and roughly known: scheduling, reminders, bookings.',
  },
  'controls/Checkbox.tsx': {
    kind: 'control',
    what: 'A glass checkbox with a hidden native input; keyboard, role and form behaviour come from UI SDK.',
    use: 'Use it to choose several items in a list or form. It supports sizes, shapes, colours and disabled state.',
  },
  'controls/RangeSlider.tsx': {
    kind: 'control',
    what: 'A range slider whose thumb is a glass lens; UI SDK owns the keyboard and form behaviour.',
    use: 'Use it to pick a value along a range, such as volume, brightness or depth.',
  },
  'controls/Switch.tsx': {
    kind: 'control',
    what: 'An on/off glass switch with a knob that swells into a lens; UI SDK owns the role and keyboard behaviour.',
    use: 'Use it for a setting that takes effect immediately.',
  },
  'controls/Icon.tsx': {
    kind: 'control',
    what: 'A small inline SVG icon set used by the canvas controls.',
    use: 'Use these glyphs for slider ends and control details when you do not need a full icon library.',
  },
  'controls/shared.ts': {
    kind: 'control',
    what: 'Shared types and hooks for the glass controls: theme overrides and state that stays in sync with a prop.',
    use: 'Internal support for Checkbox, Switch and RangeSlider. Read it when extending those controls.',
  },
  'controls/glass/draw.ts': {
    kind: 'engine',
    what: 'Canvas2D helpers for the layers under the controls: rounded paths, labels, fills and pixels.',
    use: 'Used by the control renderers. Read it when changing how a control’s track or content is drawn.',
  },
  'controls/glass/physics.ts': {
    kind: 'engine',
    what: 'Spring and lens maths shared by the glass controls.',
    use: 'Internal motion support for sliders, switches and checkboxes. The constants matter.',
  },
  'controls/glass/runtime.ts': {
    kind: 'engine',
    what: 'One shared WebGL2 runtime that draws every control and copies each result into its own canvas.',
    use: 'It keeps a page of controls under the browser’s GPU context limit. Read it for rendering or performance work.',
  },
  'controls/glass/tokens.ts': {
    kind: 'engine',
    what: 'Theme colour tokens used by the canvas-drawn controls.',
    use: 'Shared light and dark values for tracks, accents, frost and surfaces.',
  },
  'controls/glass/useGlassCanvas.ts': {
    kind: 'engine',
    what: 'The React hook that registers a canvas with the shared control renderer.',
    use: 'Used by the control implementations. Use it if you build another canvas-backed control.',
  },
}
