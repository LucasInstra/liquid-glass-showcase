// Generated from the liquid-glass skill (SKILL.md and references/components.md).
// Do not edit by hand. Re-run scripts/build-agent-catalog.cjs when the skill changes.

export type AgentProp = {
  name: string
  type: string
  default: string
  description: string
}

export type AgentComponent = {
  id: string
  name: string
  group: string
  verb: string
  item: string
  importFrom: string
  summary: string
  useFor: string[]
  notFor: string[]
  usage: string
  props: AgentProp[]
  accessibility: string[]
  docs: string
  install: string
}

export const agentCatalog: AgentComponent[] = [
  {
    "id": "button",
    "name": "GlassButton",
    "group": "Actions",
    "verb": "Press",
    "item": "button",
    "importFrom": "@/components/liquid-glass",
    "summary": "A button made of glass. Clear glass bends the page behind it; tinted glass takes your background colour.",
    "useFor": [
      "One action: a call to action, a toolbar button, a link that looks like a button.",
      "Clear glass over imagery or colour, where the bend shows."
    ],
    "notFor": [
      "An async action whose result should show on the button: use GlassActionButton.",
      "Choosing between options: use GlassTabs.",
      "Every button of a dense form: keep the glass for the action that matters."
    ],
    "usage": "import { GlassButton } from '@/components/liquid-glass'\n\n<GlassButton>Get started</GlassButton>\n<GlassButton material=\"tinted\" className=\"bg-sky-500 text-white\">Save</GlassButton>\n<GlassButton asChild>\n  <Link href=\"/docs\">Read the docs</Link>\n</GlassButton>",
    "props": [
      {
        "name": "tempo",
        "type": "'default' | 'quick'",
        "default": "'default'",
        "description": "On GlassButton: quick: the label changes in 250 ms instead of about 400 (Emil Kowalski's timings). Left out: the page's tempo (setGlassTempo), else default, the speed it was made with."
      },
      {
        "name": "material",
        "type": "'clear' | 'tinted'",
        "default": "'clear'",
        "description": "Clear bends the page; tinted uses the background colour."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg' | 'xl'",
        "default": "'md'",
        "description": "Height 32, 40, 48 or 64 px."
      },
      {
        "name": "icon",
        "type": "ReactNode",
        "default": "—",
        "description": "An icon element (e.g. a Hugeicons icon)."
      },
      {
        "name": "iconPosition",
        "type": "'start' | 'end'",
        "default": "'end'",
        "description": "Which side the icon sits on."
      },
      {
        "name": "tint",
        "type": "number",
        "default": "0.6",
        "description": "Clear glass only: how much tint covers the backdrop (0–1)."
      },
      {
        "name": "asChild",
        "type": "boolean",
        "default": "false",
        "description": "Put the glass on the single child element instead of a ."
      },
      {
        "name": "pull",
        "type": "boolean",
        "default": "true",
        "description": "Hold and drag: the button follows the pointer a little way, stretches along the pull and swings back when let go."
      },
      {
        "name": "…rest",
        "type": "button attributes",
        "default": "—",
        "description": "Passed to the button: onClick, disabled, type, and UI SDK's pendingAnnouncement and focusableWhenDisabled."
      }
    ],
    "accessibility": [
      "A real (or your own element with asChild): focus, Enter and Space work as usual.",
      "The glass canvas is aria-hidden; only your label is announced.",
      "Icon-only buttons need an aria-label."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/button",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button.json"
  },
  {
    "id": "action-button",
    "name": "GlassActionButton",
    "group": "Actions",
    "verb": "Merge",
    "item": "action-button",
    "importFrom": "@/components/liquid-glass",
    "summary": "A button for one async action. Its arrow floats apart as a glass droplet; press it and the droplet melts into the body, and stays.",
    "useFor": [
      "One async commit whose result belongs on the button: Deploy, Publish, Add to cart, Subscribe.",
      "Actions that stay done: the merged \"Deployed ✓\" is the new state of the page."
    ],
    "notFor": [
      "Plain links and instant actions: use GlassButton.",
      "Toggling back and forth between two states: use GlassTabs.",
      "More than one per screen: the droplet is the kit's one gooey effect, keep it special."
    ],
    "usage": "import { GlassActionButton } from '@/components/liquid-glass'\n\n<GlassActionButton\n  material=\"tinted\"\n  className=\"bg-neutral-900 text-white\"\n  pendingLabel=\"Deploying\"\n  successLabel=\"Deployed\"\n  onAction={deploy} // return the promise\n>\n  Deploy\n</GlassActionButton>",
    "props": [
      {
        "name": "children",
        "type": "ReactNode",
        "default": "—",
        "description": "The idle label, and the button's accessible name."
      },
      {
        "name": "onAction",
        "type": "() => unknown",
        "default": "—",
        "description": "Required. Runs on press; return a promise to stay pending until it settles."
      },
      {
        "name": "onActionError",
        "type": "(error) => void",
        "default": "—",
        "description": "Called when onAction throws; the button returns to idle."
      },
      {
        "name": "pendingLabel",
        "type": "ReactNode",
        "default": "children",
        "description": "Label while onAction runs."
      },
      {
        "name": "successLabel",
        "type": "ReactNode",
        "default": "children",
        "description": "Label after it succeeds."
      },
      {
        "name": "errorLabel",
        "type": "ReactNode",
        "default": "children",
        "description": "Replaces the idle label after a failure, until the next press. Say what went wrong and that a press tries again."
      },
      {
        "name": "resetAfter",
        "type": "number",
        "default": "0",
        "description": "Milliseconds before splitting off again after a success. 0 stays merged."
      },
      {
        "name": "resetKey",
        "type": "unknown",
        "default": "—",
        "description": "Change it to return to idle: the droplet splits off again. A running action's result is dropped."
      },
      {
        "name": "icon",
        "type": "ReactNode",
        "default": "arrow",
        "description": "The droplet's idle icon."
      },
      {
        "name": "sweep",
        "type": "boolean | { change?: () => unknown; from?: SweepFrom; colors?: string[] | null; tune?: Partial }",
        "default": "false",
        "description": "Turns the page on a success: the page leans in towards where the wave will come from while the action runs, then a wave of colour crosses the screen with the success, and what change did, behind it. from, colors and tune (numbers of SWEEP for this turn alone) as on Sweep."
      },
      {
        "name": "material",
        "type": "'clear' | 'tinted'",
        "default": "'clear'",
        "description": "As on GlassButton."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "default": "'md'",
        "description": "Height 32, 40 or 48 px."
      },
      {
        "name": "…rest",
        "type": "button attributes",
        "default": "—",
        "description": "Passed to the (not onClick: use onAction)."
      }
    ],
    "accessibility": [
      "A real ; Enter and Space run the action.",
      "Pending sets aria-busy, and pending or done sets aria-disabled instead of disabled, so focus stays on the button.",
      "A role=\"status\" region announces the pending and success labels.",
      "With reduced motion the droplet and labels switch without animation, and sweep plays nothing: the page just turns."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/action-button",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/action-button.json"
  },
  {
    "id": "slide",
    "name": "GlassSlideToConfirm",
    "group": "Actions",
    "verb": "Drag",
    "item": "slide-to-confirm",
    "importFrom": "@/components/liquid-glass",
    "summary": "A slide-to-confirm track. Drag its glass thumb to the end to run one deliberate action; let go early and it springs back.",
    "useFor": [
      "A routine action a stray tap must not trigger: send money, pay, unlock, start a shift.",
      "Phone-first surfaces, where a deliberate horizontal gesture replaces a confirm dialog."
    ],
    "notFor": [
      "Easily undone actions: use GlassButton.",
      "An async action a single press may start: use GlassActionButton.",
      "Consequences people must read first: use a dialog."
    ],
    "usage": "import { GlassSlideToConfirm } from '@/components/liquid-glass'\n\n<GlassSlideToConfirm\n  pendingLabel=\"Sending\"\n  successLabel=\"Sent\"\n  errorLabel=\"Not sent, slide to retry\"\n  onConfirm={send} // return the promise\n>\n  Slide to send $240\n</GlassSlideToConfirm>",
    "props": [
      {
        "name": "children",
        "type": "string",
        "default": "—",
        "description": "The instruction in the track, and the slider's accessible name."
      },
      {
        "name": "onConfirm",
        "type": "() => unknown",
        "default": "—",
        "description": "Required. Runs once the thumb reaches the end; return a promise to stay pending until it settles."
      },
      {
        "name": "onConfirmError",
        "type": "(error) => void",
        "default": "—",
        "description": "Called when onConfirm throws; the thumb springs back."
      },
      {
        "name": "pendingLabel",
        "type": "string",
        "default": "—",
        "description": "Written beside the spinner while onConfirm runs."
      },
      {
        "name": "successLabel",
        "type": "string",
        "default": "—",
        "description": "Written beside the check after it succeeds."
      },
      {
        "name": "errorLabel",
        "type": "string",
        "default": "—",
        "description": "Replaces the instruction after a failure, until the next slide."
      },
      {
        "name": "threshold",
        "type": "number",
        "default": "0.9",
        "description": "Share of the track the thumb must pass before letting go confirms. The end itself confirms without letting go."
      },
      {
        "name": "resetAfter",
        "type": "number",
        "default": "0",
        "description": "Milliseconds after a success before the track opens again. 0 stays confirmed."
      },
      {
        "name": "hint",
        "type": "boolean",
        "default": "true",
        "description": "Nudges the thumb every few seconds until it has been touched. Off with reduced motion."
      },
      {
        "name": "shimmer",
        "type": "boolean",
        "default": "true",
        "description": "The label is dim and a band of light crosses it, at rest and while the thumb is dragged. false leaves the label plain. Off with reduced motion."
      },
      {
        "name": "icon",
        "type": "ReactNode",
        "default": "chevron",
        "description": "The thumb's idle icon."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg' | 'xl'",
        "default": "'md'",
        "description": "Track height 40, 48, 56 or 96 px."
      },
      {
        "name": "fillClassName",
        "type": "string",
        "default": "'bg-[#3291FF] text-white'",
        "description": "Classes of the fill: its colour and the colour of the text on it."
      },
      {
        "name": "fill",
        "type": "boolean",
        "default": "true",
        "description": "false leaves the track bare: no fill behind the thumb; fillClassName colours the success alone."
      },
      {
        "name": "mirror",
        "type": "boolean",
        "default": "false",
        "description": "The held thumb's rim mirrors the page around the track: a colourful neighbour lights the rim that faces it, and the icon glows."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "default": "false",
        "description": "Dims the control and ignores pointer and keyboard."
      },
      {
        "name": "className",
        "type": "string",
        "default": "—",
        "description": "Width and position of the track."
      }
    ],
    "accessibility": [
      "A real role=\"slider\" named by its label, with aria-valuenow kept in step with the thumb.",
      "Arrow keys move the thumb in tenths, Page Up and Page Down in quarters, Home returns it and End confirms. Holding Space or Enter glides it to the end; letting go early springs it back.",
      "A role=\"status\" region announces the pending, success and error labels. While pending or confirmed the slider is aria-disabled.",
      "Success is never colour alone: the chevron becomes a check and the label is written beside it.",
      "Vertical page scroll still works over the control on touch. With reduced motion each state shows at once."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/slide-to-confirm",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/slide-to-confirm.json"
  },
  {
    "id": "button-group",
    "name": "GlassButtonGroup",
    "group": "Actions",
    "verb": "Share",
    "item": "button-group",
    "importFrom": "@/components/liquid-glass",
    "summary": "Related actions in one body of glass. The buttons share a single lens: point at any of them and the whole body swells.",
    "useFor": [
      "Two to five actions on the same thing: a message toolbar, map controls, a split button.",
      "A main action with its options next to it, divided by a separator."
    ],
    "notFor": [
      "Choosing between options, where one stays selected: use Tabs.",
      "A single action: use Button.",
      "Unrelated actions: one body says they belong together."
    ],
    "usage": "import {\n  GlassButtonGroup,\n  GlassButtonGroupItem,\n  GlassButtonGroupSeparator,\n  GlassButtonGroupText,\n} from '@/components/liquid-glass'\n\n<GlassButtonGroup aria-label=\"Message\">\n  <GlassButtonGroupItem onClick={archive}>Archive</GlassButtonGroupItem>\n  <GlassButtonGroupItem onClick={report}>Report</GlassButtonGroupItem>\n  <GlassButtonGroupSeparator />\n  <GlassButtonGroupItem aria-label=\"More\"><Ellipsis /></GlassButtonGroupItem>\n</GlassButtonGroup>",
    "props": [
      {
        "name": "tempo",
        "type": "'default' | 'quick'",
        "default": "'default'",
        "description": "On GlassButtonGroup: quick: the label changes in 250 ms instead of about 400 (Emil Kowalski's timings). Left out: the page's tempo (setGlassTempo), else default, the speed it was made with."
      },
      {
        "name": "orientation",
        "type": "'horizontal' | 'vertical'",
        "default": "'horizontal'",
        "description": "Side by side or stacked."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "default": "'md'",
        "description": "Height of a horizontal group: 32, 40 or 48 px. The items follow."
      },
      {
        "name": "material",
        "type": "'tinted' | 'clear'",
        "default": "'tinted'",
        "description": "Tinted is white, or the colour of your own bg- class; clear bends the page."
      },
      {
        "name": "tint",
        "type": "number",
        "default": "0.6",
        "description": "Clear glass only: how much tint covers the backdrop (0–1)."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "default": "false",
        "description": "Stops every item from being used. They stay reachable with the arrow keys, so the group keeps its tab stop."
      },
      {
        "name": "loop",
        "type": "boolean",
        "default": "true",
        "description": "Whether the arrow keys wrap from the last item to the first. Set it on the outermost group."
      },
      {
        "name": "…rest",
        "type": "div attributes",
        "default": "—",
        "description": "Passed to the group (aria-label, className…)."
      },
      {
        "name": "GlassButtonGroupItem asChild",
        "type": "boolean",
        "default": "false",
        "description": "Render the item on its single child element (a router , which stays a link) instead of a . Otherwise it takes button attributes (onClick, disabled…); a disabled item stays reachable with the arrow keys and does nothing when pressed."
      },
      {
        "name": "GlassButtonGroupItem reveal",
        "type": "string",
        "default": "—",
        "description": "The word of an item that is an icon: under the pointer or the keyboard's focus it comes in beside the icon, and goes again after; under a finger it stays a moment. It is the item's aria-label too, unless you give one. --glass-open: 1 on the item keeps the word shown (sm:[--glass-open:1]). Not with asChild."
      },
      {
        "name": "GlassButtonGroupSeparator",
        "type": "className",
        "default": "—",
        "description": "A hairline between two items. It turns with the group."
      },
      {
        "name": "GlassButtonGroupText",
        "type": "span attributes",
        "default": "—",
        "description": "Text that is not a button."
      }
    ],
    "accessibility": [
      "The group has role=\"toolbar\": name it with aria-label or aria-labelledby. A group nested in it is a group of the same toolbar.",
      "Tab stops in the group once, on the item focused last. The arrow keys move between the items (up and down in a vertical group), Home and End go to the first and the last, and Tab leaves.",
      "Every item is a real : Enter and Space press it. A disabled item keeps its place among the arrow keys with aria-disabled, so a screen reader still finds it.",
      "Icon-only items need an aria-label. Separators are role=\"separator\".",
      "Without WebGL2 it keeps its plain CSS colour."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/button-group",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/button-group.json"
  },
  {
    "id": "tabs",
    "name": "GlassTabs",
    "group": "Navigation",
    "verb": "Travel",
    "item": "tabs",
    "importFrom": "@/components/liquid-glass",
    "summary": "A segmented control whose selection travels as a glass lens.",
    "useFor": [
      "Switching a view or a range in place: Day / Week / Month, List / Grid.",
      "Two to five short options."
    ],
    "notFor": [
      "Navigating between pages: use links.",
      "Long lists of options: use a select."
    ],
    "usage": "import { GlassTabs } from '@/components/liquid-glass'\n\nconst [view, setView] = useState('week')\n\n<GlassTabs\n  aria-label=\"Range\"\n  value={view}\n  onValueChange={setView}\n  options={[\n    { value: 'day', label: 'Day' },\n    { value: 'week', label: 'Week' },\n  ]}\n/>",
    "props": [
      {
        "name": "options",
        "type": "{ value, label, icon?, aria-label? }[]",
        "default": "—",
        "description": "The segments."
      },
      {
        "name": "value",
        "type": "string | null",
        "default": "—",
        "description": "Selected value (controlled)."
      },
      {
        "name": "onValueChange",
        "type": "(value) => void",
        "default": "—",
        "description": "Called with the new value."
      },
      {
        "name": "aria-label",
        "type": "string",
        "default": "—",
        "description": "Required: names the group for screen readers."
      },
      {
        "name": "name",
        "type": "string",
        "default": "—",
        "description": "Submits the selected value under this name with the form around it."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "default": "'md'",
        "description": "Segment height 28, 32 or 40 px."
      },
      {
        "name": "highlightClassName",
        "type": "string",
        "default": "'bg-white dark:bg-neutral-700'",
        "description": "Classes of the resting pill; its background is the lens colour."
      },
      {
        "name": "GlassLens value",
        "type": "string | number | null",
        "default": "—",
        "description": "Your own markup: the selected value; any change moves the lens."
      },
      {
        "name": "GlassLens disabled",
        "type": "boolean",
        "default": "false",
        "description": "No lens; the highlight simply jumps."
      }
    ],
    "accessibility": [
      "Radiogroup pattern: one tab stop, arrow keys move the selection.",
      "Icon-only options take an aria-label each.",
      "With reduced motion the pill simply jumps."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/tabs",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tabs.json"
  },
  {
    "id": "select",
    "name": "GlassSelect",
    "group": "Navigation",
    "verb": "Stretch",
    "item": "select",
    "importFrom": "@/components/liquid-glass/glass-select",
    "summary": "A select whose list swells out of its button as one body of glass, holds on by a neck that stretches and snaps, and closes by the same motion played backwards.",
    "useFor": [
      "Picking one option from a short list that should stay out of the way until asked for.",
      "A form field: the value is submitted under name."
    ],
    "notFor": [
      "Two to five options that fit on one line: use Tabs.",
      "An on/off setting: use Switch.",
      "Several of these on one screen: one stretching list is a moment, a form full of them is noise."
    ],
    "usage": "import { GlassSelect } from '@/components/liquid-glass/glass-select'\n\nconst [speed, setSpeed] = useState<string | null>(null)\n\n<GlassSelect\n  label=\"Delivery\"\n  placeholder=\"Choose a speed\"\n  value={speed}\n  onValueChange={setSpeed}\n  options={[\n    { value: 'standard', label: 'Standard' },\n    { value: 'express', label: 'Express' },\n    { value: 'pickup', label: 'Pickup', disabled: true },\n  ]}\n/>",
    "props": [
      {
        "name": "tempo",
        "type": "'default' | 'quick'",
        "default": "'default'",
        "description": "On GlassSelect: quick: it opens in 250 ms and closes in 200 (Emil Kowalski's timings), the same motion played faster. Left out: the page's tempo (setGlassTempo), else default, the speed it was made with."
      },
      {
        "name": "label",
        "type": "ReactNode",
        "default": "—",
        "description": "The field's label, tied to the button."
      },
      {
        "name": "options",
        "type": "{ value: string; label: ReactNode; disabled?: boolean }[]",
        "default": "—",
        "description": "The choices, in order."
      },
      {
        "name": "value",
        "type": "string | null",
        "default": "—",
        "description": "The selected value (controlled). null = nothing selected."
      },
      {
        "name": "defaultValue",
        "type": "string | null",
        "default": "—",
        "description": "The starting value when the select keeps its own state."
      },
      {
        "name": "onValueChange",
        "type": "(value: string | null) => void",
        "default": "—",
        "description": "Called with the new value."
      },
      {
        "name": "placeholder",
        "type": "string",
        "default": "—",
        "description": "Shown on the button while nothing is selected."
      },
      {
        "name": "name",
        "type": "string",
        "default": "—",
        "description": "Submits the value with a form under this name."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "default": "false",
        "description": "Dimmed and not interactive."
      },
      {
        "name": "className",
        "type": "string",
        "default": "—",
        "description": "Classes for the field (label and button); it is 16rem wide by default."
      },
      {
        "name": "useGlassPopup({ matchWidth })",
        "type": "boolean",
        "default": "false",
        "description": "Your own popup: keep the surface exactly as wide as its control."
      }
    ],
    "accessibility": [
      "A combobox button that opens a listbox (the WAI-ARIA select pattern), labelled by label.",
      "Arrow keys, Home and End move through the options, typing a letter jumps to a match, Enter selects, Escape closes and returns focus to the button. Disabled options are skipped.",
      "With reduced motion the list opens and closes at once, with no stretch or jolt.",
      "Without WebGL2 it is a plain frosted list."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/select",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/select.json"
  },
  {
    "id": "dropdown",
    "name": "GlassDropdownMenu",
    "group": "Navigation",
    "verb": "Open",
    "item": "dropdown-menu",
    "importFrom": "@/components/liquid-glass/glass-dropdown-menu",
    "summary": "A menu of actions that swells out of the control that opens it as one body of glass: a button of its own, or a whole Button Group.",
    "useFor": [
      "A handful of actions on one thing, kept out of the way until asked for: Rename, Duplicate, Delete.",
      "The overflow of a Button Group: the three dots at its end."
    ],
    "notFor": [
      "Picking a value that stays selected: use Select.",
      "Two or three actions that fit on screen: show them in a Button Group.",
      "Several of these on one screen: one stretching list is a moment, many are noise."
    ],
    "usage": "import {\n  GlassDropdownMenu,\n  GlassDropdownMenuContent,\n  GlassDropdownMenuItem,\n  GlassDropdownMenuSeparator,\n  GlassDropdownMenuTrigger,\n} from '@/components/liquid-glass/glass-dropdown-menu'\n\n<GlassDropdownMenu over=\"center\">\n  <GlassDropdownMenuTrigger>Options</GlassDropdownMenuTrigger>\n  <GlassDropdownMenuContent>\n    <GlassDropdownMenuItem onSelect={rename}>Rename</GlassDropdownMenuItem>\n    <GlassDropdownMenuItem onSelect={duplicate}>Duplicate</GlassDropdownMenuItem>\n    <GlassDropdownMenuSeparator />\n    <GlassDropdownMenuItem destructive onSelect={remove}>Delete</GlassDropdownMenuItem>\n  </GlassDropdownMenuContent>\n</GlassDropdownMenu>",
    "props": [
      {
        "name": "tempo",
        "type": "'default' | 'quick'",
        "default": "'default'",
        "description": "On GlassDropdownMenu: quick: it opens in 250 ms and closes in 200 (Emil Kowalski's timings), the same motion played faster. Left out: the page's tempo (setGlassTempo), else default, the speed it was made with."
      },
      {
        "name": "open / defaultOpen / onOpenChange",
        "type": "boolean / boolean / (open: boolean) => void",
        "default": "—",
        "description": "On GlassDropdownMenu: control the menu yourself, or let it keep its own state."
      },
      {
        "name": "over",
        "type": "'center' | 'edge'",
        "default": "—",
        "description": "On GlassDropdownMenu: the button unfolds into the menu. center: the menu settles around it. edge: it grows from the button's own edge, away from it. Left out, the list swells out of the control on a neck."
      },
      {
        "name": "from",
        "type": "'top' | 'bottom'",
        "default": "'top'",
        "description": "On GlassDropdownMenu, with over: which way the menu comes into place. top: the button is thrown down and the menu comes down from above. bottom: the other way up."
      },
      {
        "name": "GlassDropdownMenuTrigger asChild",
        "type": "boolean",
        "default": "false",
        "description": "Put the trigger on its single child (a GlassButtonGroupItem) instead of a glass button of its own."
      },
      {
        "name": "GlassDropdownMenuContent side / align",
        "type": "'top' | 'bottom' / 'start' | 'center' | 'end'",
        "default": "'bottom' / 'center'",
        "description": "Where the list opens against the trigger: below and centred by default. It flips when there is no room."
      },
      {
        "name": "GlassDropdownMenuContent sideOffset",
        "type": "number",
        "default": "12",
        "description": "The gap between the control and the list, where the neck stretches. With over=\"center\", passing it places the menu yourself."
      },
      {
        "name": "GlassDropdownMenuItem onSelect",
        "type": "() => void",
        "default": "—",
        "description": "Runs when the item is pressed; the menu then closes (closeOnSelect={false} keeps it open)."
      },
      {
        "name": "GlassDropdownMenuItem destructive",
        "type": "boolean",
        "default": "false",
        "description": "Paints the item red, for Delete."
      },
      {
        "name": "GlassDropdownMenuItem disabled",
        "type": "boolean",
        "default": "false",
        "description": "Dimmed and skipped by the keyboard."
      },
      {
        "name": "GlassDropdownMenuSeparator",
        "type": "className",
        "default": "—",
        "description": "A hairline between items."
      }
    ],
    "accessibility": [
      "A button with aria-haspopup that opens a menu of menuitems (the WAI-ARIA menu button pattern).",
      "Arrow keys, Home and End move through the items, typing a letter jumps to a match, Enter runs the item, Escape closes and returns focus to the trigger.",
      "An icon-only trigger needs an aria-label.",
      "With reduced motion the list opens and closes at once. Without WebGL2 it is a plain frosted list."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/dropdown-menu",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/dropdown-menu.json"
  },
  {
    "id": "popover",
    "name": "GlassPopover",
    "group": "Navigation",
    "verb": "Unfold",
    "item": "popover",
    "importFrom": "@/components/liquid-glass/glass-popover",
    "summary": "A small surface its button unfolds into, right where the button is: the button lets go of its label, its glass grows over it into the popover and settles, and closing folds it back.",
    "useFor": [
      "A little more about one control, or a few choices for it, without leaving the page: a reminder time, a colour, a short field.",
      "Content that belongs to the button and should come out of it and go back into it."
    ],
    "notFor": [
      "A plain list of actions: use Dropdown Menu. Picking a value for a form: use Select.",
      "A hint shown on hover: the button is hidden while the popover is out, so it must be pressed."
    ],
    "usage": "import {\n  GlassPopover,\n  GlassPopoverClose,\n  GlassPopoverContent,\n  GlassPopoverTitle,\n  GlassPopoverTrigger,\n} from '@/components/liquid-glass/glass-popover'\n\n<GlassPopover>\n  <GlassPopoverTrigger>Remind me</GlassPopoverTrigger>\n  <GlassPopoverContent>\n    <GlassPopoverTitle>Remind me</GlassPopoverTitle>\n    <GlassPopoverClose onClick={() => remind('hour')}>In an hour</GlassPopoverClose>\n    <GlassPopoverClose onClick={() => remind('tomorrow')}>Tomorrow morning</GlassPopoverClose>\n  </GlassPopoverContent>\n</GlassPopover>",
    "props": [
      {
        "name": "tempo",
        "type": "'default' | 'quick'",
        "default": "'default'",
        "description": "On GlassPopover: quick: it opens in 250 ms and closes in 200 (Emil Kowalski's timings), the same motion played faster. Left out: the page's tempo (setGlassTempo), else default, the speed it was made with."
      },
      {
        "name": "open / defaultOpen / onOpenChange",
        "type": "boolean / boolean / (open: boolean) => void",
        "default": "—",
        "description": "On GlassPopover: control the popover yourself, or let it keep its own state."
      },
      {
        "name": "modal",
        "type": "boolean | 'trap-focus'",
        "default": "false",
        "description": "false leaves the page usable, and focus leaving the popover closes it; true makes the page inert."
      },
      {
        "name": "GlassPopoverTrigger className",
        "type": "string",
        "default": "—",
        "description": "Classes for the button: 3rem tall with Button's glass by default. Any height works: the popover follows it."
      },
      {
        "name": "from",
        "type": "'bottom' | 'top'",
        "default": "'bottom'",
        "description": "On GlassPopover: which way the popover comes into place. bottom: the button is thrown up and the popover comes up from below. top: the button is thrown down and it comes down from above."
      },
      {
        "name": "GlassPopoverContent over",
        "type": "'center' | 'edge'",
        "default": "'center'",
        "description": "Where it lies over the button: around it, the button in its middle, or from the button's own edge."
      },
      {
        "name": "GlassPopoverContent side / align",
        "type": "'top' | 'bottom' / 'start' | 'center' | 'end'",
        "default": "'bottom' / 'center'",
        "description": "side, with over=\"edge\": which way it grows from the button (down or up); it flips when there is no room. align: how it lines up with the button."
      },
      {
        "name": "GlassPopoverContent sideOffset",
        "type": "number",
        "default": "—",
        "description": "Place it yourself. Left out, the popover lies over the button as over says."
      },
      {
        "name": "GlassPopoverContent className",
        "type": "string",
        "default": "—",
        "description": "Classes for the popover: w-72, rounded-[26px], p-4 by default."
      },
      {
        "name": "GlassPopoverTitle / GlassPopoverDescription",
        "type": "className",
        "default": "—",
        "description": "Name the popover and say what it is for."
      },
      {
        "name": "GlassPopoverClose variant",
        "type": "'quiet' | 'solid'",
        "default": "'quiet'",
        "description": "A soft button in the popover's own tone, or the main action. It closes the popover; onClick runs as it does."
      }
    ],
    "accessibility": [
      "A button with aria-expanded that opens a dialog named by its title.",
      "Focus moves into the popover as it opens. Escape, a press outside, focus leaving and every Close part close it, and focus returns to the button.",
      "An icon-only button needs an aria-label.",
      "With reduced motion the popover opens and closes at once. Without WebGL2 it is a plain frosted panel."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/popover",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/popover.json"
  },
  {
    "id": "menu",
    "name": "GlassMenu",
    "group": "Navigation",
    "verb": "Grow",
    "item": "menu",
    "importFrom": "@/components/liquid-glass/glass-menu",
    "summary": "A menu its button grows into: the button's own glass pours towards where the menu lies, below, above or beside it, and runs the same way back. With submenus, checkbox and radio items, groups and shortcuts.",
    "useFor": [
      "A menu with structure: options that stay checked, one choice among a few, groups with a label, a submenu.",
      "A menu that must open to one side: above a bottom bar, beside a sidebar row.",
      "The three dots of a card or a row: a small round button that becomes its menu."
    ],
    "notFor": [
      "A few plain actions out of a button or a Button Group: use Dropdown Menu.",
      "Picking a value that stays shown on the control: use Select.",
      "A short form or a note about one control: use Popover."
    ],
    "usage": "import {\n  GlassMenu,\n  GlassMenuContent,\n  GlassMenuItem,\n  GlassMenuSeparator,\n  GlassMenuTrigger,\n} from '@/components/liquid-glass/glass-menu'\n\n<GlassMenu>\n  <GlassMenuTrigger aria-label=\"More\" className=\"w-12 px-0\"><Ellipsis /></GlassMenuTrigger>\n  <GlassMenuContent align=\"end\">\n    <GlassMenuItem onSelect={save}>Save to library</GlassMenuItem>\n    <GlassMenuItem onSelect={share}>Share</GlassMenuItem>\n    <GlassMenuSeparator />\n    <GlassMenuItem destructive onSelect={remove}>Delete</GlassMenuItem>\n  </GlassMenuContent>\n</GlassMenu>",
    "props": [
      {
        "name": "tempo",
        "type": "'default' | 'quick'",
        "default": "'default'",
        "description": "On GlassMenu: quick: it opens in 250 ms and closes in 200 (Emil Kowalski's timings), the same motion played faster. Left out: the page's tempo (setGlassTempo), else default, the speed it was made with."
      },
      {
        "name": "open / defaultOpen / onOpenChange",
        "type": "boolean / boolean / (open: boolean) => void",
        "default": "—",
        "description": "On GlassMenu: control the menu yourself, or let it keep its own state."
      },
      {
        "name": "GlassMenuTrigger className",
        "type": "string",
        "default": "—",
        "description": "The button is a pill 48px tall. w-12 px-0 makes it round for a single icon (give it an aria-label)."
      },
      {
        "name": "GlassMenuTrigger asChild",
        "type": "boolean",
        "default": "false",
        "description": "Put the trigger on its single child (a GlassButtonGroupItem) instead of a glass button of its own: the group's glass grows into the menu."
      },
      {
        "name": "GlassMenuContent side",
        "type": "'bottom' | 'top' | 'left' | 'right'",
        "default": "'bottom'",
        "description": "Where the menu lies against its button. It flips when there is no room."
      },
      {
        "name": "GlassMenuContent align",
        "type": "'start' | 'center' | 'end'",
        "default": "'start'",
        "description": "How the menu lines up with the button along that side."
      },
      {
        "name": "GlassMenuContent sideOffset",
        "type": "number",
        "default": "8",
        "description": "The gap between the button and the menu, in px."
      },
      {
        "name": "GlassMenuItem onSelect",
        "type": "() => void",
        "default": "—",
        "description": "Runs when the item is pressed; the menu then closes (closeOnSelect={false} keeps it open)."
      },
      {
        "name": "GlassMenuItem destructive / disabled",
        "type": "boolean",
        "default": "false",
        "description": "destructive paints the item red, for Delete. disabled dims it and the keyboard skips it."
      },
      {
        "name": "GlassMenuItem shortcut",
        "type": "string",
        "default": "—",
        "description": "The item's keys, as Mod+R. Put a GlassMenuShortcut inside the item to show them."
      },
      {
        "name": "GlassMenuCheckboxItem value",
        "type": "string",
        "default": "—",
        "description": "Names the option (required)."
      },
      {
        "name": "GlassMenuCheckboxItem checked / defaultChecked / onCheckedChange",
        "type": "boolean / boolean / (checked: boolean) => void",
        "default": "—",
        "description": "The option's state, yours or its own. A check shows at its end while it is on."
      },
      {
        "name": "GlassMenuRadioGroup value / defaultValue / onValueChange",
        "type": "string / string / (value: string) => void",
        "default": "—",
        "description": "The one value its GlassMenuRadioItems share; each item carries its own value."
      },
      {
        "name": "GlassMenuGroup / GlassMenuLabel",
        "type": "children",
        "default": "—",
        "description": "A set of items and its quiet heading."
      },
      {
        "name": "GlassMenuSeparator",
        "type": "className",
        "default": "—",
        "description": "A hairline between items."
      },
      {
        "name": "GlassMenuSub / GlassMenuSubTrigger / GlassMenuSubContent",
        "type": "children",
        "default": "—",
        "description": "A submenu, the row that opens it and its card. GlassMenuSubContent takes side, align and sideOffset too."
      }
    ],
    "accessibility": [
      "A button with aria-haspopup that opens a menu of menuitem, menuitemcheckbox and menuitemradio rows (the WAI-ARIA menu button pattern).",
      "Arrow keys, Home and End move through the items, typing a letter jumps to a match, Enter or Space runs the item. The right arrow opens a submenu and the left arrow closes it. Escape closes the menu and returns focus to the button.",
      "The button is hidden while the menu is out, and still there for the keyboard and for screen readers: focus returns to it on close.",
      "An icon-only button needs an aria-label.",
      "With reduced motion the menu opens and closes at once. Without WebGL2 it is a plain frosted list."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/menu",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/menu.json"
  },
  {
    "id": "search",
    "name": "GlassSearch",
    "group": "Navigation",
    "verb": "Find",
    "item": "search",
    "importFrom": "@/components/liquid-glass/glass-search",
    "summary": "A search field that looks in several layers at once. Left empty, it lets its layers bud off its end as droplets; typed in, they melt back and the field grows down into its results.",
    "useFor": [
      "Finding one thing among several kinds of things from a single field: apps, files, people, actions.",
      "A command palette that lives on the page instead of in a dialog.",
      "Sources that answer at different speeds: each layer joins the list when it is ready."
    ],
    "notFor": [
      "Picking a value for a form: use Select.",
      "A handful of known actions: use Menu or Dropdown Menu.",
      "Filtering one list of one kind of thing: a plain input does it. The layers are the point here."
    ],
    "usage": "import { GlassSearch } from '@/components/liquid-glass/glass-search'\n\n<GlassSearch\n  label=\"Search\"\n  placeholder=\"Search\"\n  className=\"w-full max-w-md\"\n  onAction={(item, layer) => open(layer.value, item.value)}\n  layers={[\n    {\n      value: 'apps',\n      label: 'Apps',\n      icon: <LayoutGrid />,\n      items: [\n        { value: 'notes', label: 'Notes' },\n        { value: 'quran', label: 'Quran' },\n      ],\n    },\n    {\n      value: 'people',\n      label: 'People',\n      icon: <Users />,\n      items: [{ value: 'muadh', label: 'Muadh ibn Jabal', description: 'Teacher of Yemen' }],\n    },\n  ]}\n/>",
    "props": [
      {
        "name": "tempo",
        "type": "'default' | 'quick'",
        "default": "'default'",
        "description": "On GlassSearch: quick: it opens in 250 ms and closes in 200 (Emil Kowalski's timings), the same motion played faster. Left out: the page's tempo (setGlassTempo), else default, the speed it was made with."
      },
      {
        "name": "layers",
        "type": "GlassSearchLayer[]",
        "default": "—",
        "description": "What the field looks in, in order: { value, label, icon, items?, search? }."
      },
      {
        "name": "layers[].items",
        "type": "{ value: string; label: string; description?: string; icon?: ReactNode; keywords?: string[]; disabled?: boolean }[]",
        "default": "—",
        "description": "Results known up front. Typing ranks them."
      },
      {
        "name": "layers[].search",
        "type": "(query: string, signal: AbortSignal) => Promise",
        "default": "—",
        "description": "Results that take a while. Aborted when the text changes; what it resolves with is ranked, not filtered again."
      },
      {
        "name": "label",
        "type": "string",
        "default": "—",
        "description": "The field's accessible name."
      },
      {
        "name": "placeholder",
        "type": "string",
        "default": "—",
        "description": "Shown while the field is empty. One too long for the field flows through it without end, as a marquee does."
      },
      {
        "name": "onAction",
        "type": "(item, layer) => unknown",
        "default": "—",
        "description": "Called when a result is chosen (Enter or a press). Return a promise and the result stays pending until it settles; then the field empties."
      },
      {
        "name": "onQueryChange",
        "type": "(query: string) => void",
        "default": "—",
        "description": "Called with the text as it changes."
      },
      {
        "name": "defaultLayer",
        "type": "string | null",
        "default": "null",
        "description": "The layer the field looks in alone at first. null = every layer."
      },
      {
        "name": "onLayerChange",
        "type": "(layer: string | null) => void",
        "default": "—",
        "description": "Called when one layer is chosen or let go."
      },
      {
        "name": "layersAfter",
        "type": "number",
        "default": "2000",
        "description": "How long the empty field waits, under focus or the pointer, before its layers bud off (ms)."
      },
      {
        "name": "arrive",
        "type": "boolean",
        "default": "false",
        "description": "Play the field's arrival when it mounts: it comes in a little large, out of a blur. For a field that is summoned, in a dialog or on a shortcut."
      },
      {
        "name": "empty",
        "type": "ReactNode",
        "default": "'No results'",
        "description": "Shown when nothing matches. Write it in the page's language."
      },
      {
        "name": "limit",
        "type": "number",
        "default": "50",
        "description": "The most results listed at once."
      },
      {
        "name": "material",
        "type": "'clear' | 'tinted'",
        "default": "'clear'",
        "description": "Clear glass frosts and bends what is behind; tinted takes the colour of your own bg- class."
      },
      {
        "name": "tint",
        "type": "number",
        "default": "0.74",
        "description": "Clear glass: how much tint covers the backdrop (0–1)."
      },
      {
        "name": "blur",
        "type": "number",
        "default": "3.5",
        "description": "Clear glass: how much the backdrop is frosted, in px."
      },
      {
        "name": "className",
        "type": "string",
        "default": "—",
        "description": "Sizes the field; it is 20rem wide by default and always 48px tall at rest."
      }
    ],
    "accessibility": [
      "A combobox text field that controls a listbox (UI SDK's Command): focus stays in the field while the arrow keys move the highlight, and result counts are announced after typing pauses.",
      "Enter runs the highlighted result. Tab or the right arrow at the end of the text takes the completion. Escape empties the field, then lets the chosen layer go; Backspace in the empty field does the same.",
      "Droplets and chips are buttons named by their layer's label. The droplets leave the tab order while they are melted in.",
      "With reduced motion the droplets and the results appear at once, with no budding or growth.",
      "Without WebGL2 it is a plain frosted field with round buttons at its end."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/search",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/search.json"
  },
  {
    "id": "input",
    "name": "GlassInput",
    "group": "Form",
    "verb": "Type",
    "item": "input",
    "importFrom": "@/components/liquid-glass/glass-input",
    "summary": "A text field of frosted glass. Type in it and its clear button pinches off its end as a droplet; clear it and the droplet melts back in. A value that fails its check shakes the field, and its message rises in under it.",
    "useFor": [
      "Short text in a form: a name, an email address, a website, a code.",
      "A value someone types once and gets right: a username, a coupon, a reference number.",
      "Text with fixed words around it (https://, .com, a unit) that are not part of the value."
    ],
    "notFor": [
      "Looking in several kinds of things at once, with results: use Search.",
      "Choosing from a known list: use Select.",
      "Long text over several lines: a textarea."
    ],
    "usage": "import { Field, FieldLabel } from '@ui-sdk/react/field'\nimport { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input'\n\n<form onSubmit={subscribe}>\n  <Field name=\"email\">\n    <FieldLabel>Email</FieldLabel>\n    <GlassInput type=\"email\" required autoComplete=\"email\" placeholder=\"you@example.com\" clearLabel=\"Clear email\" />\n    <GlassInputError match=\"valueMissing\">Enter your email address.</GlassInputError>\n    <GlassInputError match=\"typeMismatch\">Enter a valid email address.</GlassInputError>\n  </Field>\n  <GlassButton type=\"submit\">Subscribe</GlassButton>\n</form>",
    "props": [
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "default": "'md'",
        "description": "32, 40 or 48 px tall."
      },
      {
        "name": "start",
        "type": "ReactNode",
        "default": "—",
        "description": "Inside the glass, before the text: an icon, or text such as https://. Not part of the value."
      },
      {
        "name": "end",
        "type": "ReactNode",
        "default": "—",
        "description": "Inside the glass, after the text and before the droplet."
      },
      {
        "name": "clearable",
        "type": "boolean",
        "default": "true",
        "description": "A clear button that pinches off the field's end as a droplet while there is text."
      },
      {
        "name": "clearLabel",
        "type": "string",
        "default": "'Clear'",
        "description": "The clear button's accessible name. Write it in the page's language."
      },
      {
        "name": "shake",
        "type": "boolean",
        "default": "true",
        "description": "Shake from side to side when the value fails its check: on a submit, and when the Field marks it invalid. Inside a Field the whole Field shakes, its label and its message too."
      },
      {
        "name": "value / defaultValue / onValueChange",
        "type": "UI SDK Input",
        "default": "—",
        "description": "As on UI SDK's Input: the value, for a controlled field, or the one it starts with; and the change, with its reason (input-change, clear-press, reset, imperative). details.cancel() keeps the text as it was."
      },
      {
        "name": "controller",
        "type": "InputController",
        "default": "—",
        "description": "From createInputController() of @ui-sdk/react/input: reads, writes, clears and focuses the field from anywhere."
      },
      {
        "name": "material",
        "type": "'clear' | 'tinted'",
        "default": "'clear'",
        "description": "Clear glass frosts and bends what is behind; tinted takes the colour of your own bg- class."
      },
      {
        "name": "tint",
        "type": "number",
        "default": "0.74",
        "description": "Clear glass: how much tint covers the backdrop (0–1)."
      },
      {
        "name": "blur",
        "type": "number",
        "default": "3.5",
        "description": "Clear glass: how much the backdrop is frosted, in px."
      },
      {
        "name": "className",
        "type": "string",
        "default": "—",
        "description": "On the glass: its width (18rem by default) and, for tinted glass, its bg-."
      },
      {
        "name": "inputClassName",
        "type": "string",
        "default": "—",
        "description": "On the native input inside."
      },
      {
        "name": "GlassInputError match",
        "type": "ValidityKey | boolean",
        "default": "—",
        "description": "When the message shows, as on UI SDK's FieldError: a validity flag ('valueMissing', 'typeMismatch'…), true for an error of your own, or left out for any problem."
      },
      {
        "name": "GlassInputError hideAfter",
        "type": "number",
        "default": "2000",
        "description": "How long the pill stays before it goes up and out (ms); 0 keeps it while the value is wrong. The message stays for screen readers either way."
      },
      {
        "name": "GlassInputError onShownChange",
        "type": "(shown: boolean) => void",
        "default": "—",
        "description": "Called with true as the pill comes in and false as it starts to go, on the same frame. The pill takes no room, so this is how what is below makes room for it: the example moves its button down on a phone."
      },
      {
        "name": "…",
        "type": "input props",
        "default": "—",
        "description": "Every native input prop goes to the input: type, name, placeholder, autoComplete, required, pattern, disabled, readOnly…"
      }
    ],
    "accessibility": [
      "A native : text editing, selection, autocomplete and the form behave as they always do. Name it with a Field's label or aria-label.",
      "The clear button is a button named by clearLabel. It is in the tab order only while there is text; pressing it empties the field, reports clear-press and puts the caret back.",
      "Inside a Field, an invalid value marks the input aria-invalid and the Field's errors describe it.",
      "A failed check marks the input aria-invalid, describes it with the message (UI SDK's FieldError) and moves the focus to it. The pill is a picture of that message, hidden from screen readers, and the message stays after the pill has gone.",
      "With reduced motion the cross and the pill fade in and out, and the field does not shake; the droplet's own motion is the engine's, which reduced motion stills.",
      "Without WebGL2 it is a plain frosted field with a clear button at its end."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/input",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/input.json"
  },
  {
    "id": "slider",
    "name": "RangeSlider",
    "group": "Form",
    "verb": "Slide",
    "item": "slider",
    "importFrom": "@/components/liquid-glass/controls/RangeSlider",
    "summary": "A range slider with a glass thumb: a small pill at rest that opens into a wide lens while you hold it.",
    "useFor": [
      "Picking a value on a continuous range: volume, brightness, opacity."
    ],
    "notFor": [
      "Exact numbers the user must type: use a number input.",
      "Confirming one action: that is Slide to Confirm."
    ],
    "usage": "import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'\n\nconst [volume, setVolume] = useState(60)\n\n<RangeSlider label=\"Volume\" value={volume} onChange={setVolume} />",
    "props": [
      {
        "name": "value",
        "type": "number",
        "default": "50",
        "description": "Current value."
      },
      {
        "name": "onChange",
        "type": "(value: number) => void",
        "default": "—",
        "description": "Called with the new value."
      },
      {
        "name": "min / max / step",
        "type": "number",
        "default": "0 / 100 / 1",
        "description": "The range and its step."
      },
      {
        "name": "label",
        "type": "string",
        "default": "'Volume'",
        "description": "Label above the track; an empty string hides it."
      },
      {
        "name": "name",
        "type": "string",
        "default": "—",
        "description": "Submits the value under this name with the form around it."
      },
      {
        "name": "showValue",
        "type": "boolean",
        "default": "true",
        "description": "Shows the value next to the label."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg' | 'xl'",
        "default": "'md'",
        "description": "Track height 8, 12, 18 or 26 px; the glass scales with it."
      },
      {
        "name": "startIcon / endIcon",
        "type": "IconName | 'none'",
        "default": "'none'",
        "description": "Icons at either end of the track."
      },
      {
        "name": "color",
        "type": "string",
        "default": "'#3291FF'",
        "description": "The filled part of the track: a hex, rgb() or named colour, not a CSS variable."
      },
      {
        "name": "theme",
        "type": "'light' | 'dark'",
        "default": "—",
        "description": "Overrides the page theme for this slider."
      },
      {
        "name": "restFrost",
        "type": "number",
        "default": "1",
        "description": "The thumb at rest: 1 = a white pill, 0 = clear glass. Held, it is always clear glass."
      },
      {
        "name": "refraction",
        "type": "number",
        "default": "37",
        "description": "How far the lens bends what lies beneath."
      },
      {
        "name": "dispersion / rimIntensity / magnification",
        "type": "number",
        "default": "0.12 / 0.55 / 0",
        "description": "Colour fringing, rim light and zoom of the lens."
      },
      {
        "name": "motionStretch / motionSmoothing",
        "type": "number",
        "default": "3 / 30",
        "description": "Squash and stretch with speed; how tightly the glass follows."
      },
      {
        "name": "pressSpeed / pressBounce",
        "type": "number",
        "default": "16 / 0.4",
        "description": "The spring that opens and closes the lens."
      }
    ],
    "accessibility": [
      "A native range input does the work: arrow keys, Home, End and Page Up / Down, and screen readers announce the value.",
      "The label names the input.",
      "With reduced motion the glass follows without springs."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/slider",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/slider.json"
  },
  {
    "id": "switch",
    "name": "Switch",
    "group": "Form",
    "verb": "Flip",
    "item": "switch",
    "importFrom": "@/components/liquid-glass/controls/Switch",
    "summary": "An on/off toggle whose knob swells into a clear lens while it crosses the track.",
    "useFor": [
      "A setting that takes effect at once: Wi-Fi, notifications, dark mode."
    ],
    "notFor": [
      "A choice that is saved later with a form: use Checkbox.",
      "More than two states: use Tabs."
    ],
    "usage": "import { Switch } from '@/components/liquid-glass/controls/Switch'\n\nconst [on, setOn] = useState(false)\n\n<Switch label=\"Notifications\" description=\"Banners and sounds\" checked={on} onChange={setOn} />",
    "props": [
      {
        "name": "checked",
        "type": "boolean",
        "default": "false",
        "description": "On or off."
      },
      {
        "name": "onChange",
        "type": "(checked: boolean) => void",
        "default": "—",
        "description": "Called with the new state."
      },
      {
        "name": "label",
        "type": "string",
        "default": "'Notifications'",
        "description": "Text beside the switch; an empty string leaves the switch alone."
      },
      {
        "name": "description",
        "type": "string",
        "default": "—",
        "description": "A second, quieter line under the label."
      },
      {
        "name": "name",
        "type": "string",
        "default": "—",
        "description": "Submits with the form around it under this name."
      },
      {
        "name": "labelSide",
        "type": "'left' | 'right'",
        "default": "'right'",
        "description": "Which side the label sits on."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "default": "'md'",
        "description": "Track height 22, 28 or 36 px."
      },
      {
        "name": "color",
        "type": "string",
        "default": "'#3291FF'",
        "description": "The track while on: a hex, rgb() or named colour, not a CSS variable."
      },
      {
        "name": "theme",
        "type": "'light' | 'dark'",
        "default": "—",
        "description": "Overrides the page theme for this switch."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "default": "false",
        "description": "Dimmed and not interactive."
      },
      {
        "name": "lensScale",
        "type": "number",
        "default": "1.55",
        "description": "Size of the travelling lens relative to the resting knob."
      },
      {
        "name": "refraction / knobBounce",
        "type": "number",
        "default": "26 / 0.3",
        "description": "How far the lens bends the track; how much the knob overshoots."
      }
    ],
    "accessibility": [
      "A with aria-checked: Space and Enter flip it.",
      "The label is a real tied to the button.",
      "With reduced motion the knob simply jumps."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/switch",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/switch.json"
  },
  {
    "id": "checkbox",
    "name": "Checkbox",
    "group": "Form",
    "verb": "Tick",
    "item": "checkbox",
    "importFrom": "@/components/liquid-glass/controls/Checkbox",
    "summary": "A checkbox under a cap of clear glass: the box and its mark are always seen through the lens.",
    "useFor": [
      "Choosing any number of items in a list or a form.",
      "Agreeing to something that is submitted later."
    ],
    "notFor": [
      "A setting that takes effect at once: use Switch.",
      "One choice out of several: use Tabs."
    ],
    "usage": "import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'\n\nconst [remember, setRemember] = useState(true)\n\n<Checkbox label=\"Remember this device\" checked={remember} onChange={setRemember} />",
    "props": [
      {
        "name": "checked",
        "type": "boolean",
        "default": "true",
        "description": "Checked or not."
      },
      {
        "name": "onChange",
        "type": "(checked: boolean) => void",
        "default": "—",
        "description": "Called with the new state."
      },
      {
        "name": "label",
        "type": "string",
        "default": "'Remember this device'",
        "description": "Text beside the box; an empty string leaves the box alone."
      },
      {
        "name": "description",
        "type": "string",
        "default": "—",
        "description": "A second, quieter line under the label."
      },
      {
        "name": "name",
        "type": "string",
        "default": "—",
        "description": "Submits with the form around it under this name."
      },
      {
        "name": "shape",
        "type": "'rounded' | 'circle'",
        "default": "'rounded'",
        "description": "A rounded square or a circle."
      },
      {
        "name": "size",
        "type": "'sm' | 'md' | 'lg'",
        "default": "'md'",
        "description": "Box size 18, 22 or 28 px."
      },
      {
        "name": "color",
        "type": "string",
        "default": "'#3291FF'",
        "description": "The box while checked: a hex, rgb() or named colour, not a CSS variable."
      },
      {
        "name": "theme",
        "type": "'light' | 'dark'",
        "default": "—",
        "description": "Overrides the page theme for this checkbox."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "default": "false",
        "description": "Dimmed and not interactive."
      },
      {
        "name": "swell",
        "type": "number",
        "default": "1.18",
        "description": "How much the cap grows while pressed."
      }
    ],
    "accessibility": [
      "A with aria-checked: Space toggles it.",
      "The label is a real tied to the button.",
      "With reduced motion the mark and the cap change without springs."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/checkbox",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/checkbox.json"
  },
  {
    "id": "date-reel",
    "name": "GlassDateReel",
    "group": "Form",
    "verb": "Spin",
    "item": "date-reel",
    "importFrom": "@/components/liquid-glass/glass-date-reel",
    "summary": "A date and time picker of wheels that turn like a drum. Flick one and it glides on and lands on an entry; drag one past its end and it stretches and comes back. Every wheel is a segment of UI SDK's Date Input, so the keyboard, typing and the form work as in any date field.",
    "useFor": [
      "A time that is near and roughly known: sending later, a reminder, a booking in the next weeks.",
      "A time alone (mode=\"time\"), with a minute step that matches what can be booked (minuteStep).",
      "A touch screen, where turning a wheel is quicker than typing digits."
    ],
    "notFor": [
      "A date people know by heart (a birthday) or one far off: typing it is quicker. Use UI SDK's Date Input.",
      "Choosing a day by where it falls in the week or month: a calendar shows that, a wheel does not."
    ],
    "usage": "import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'\n\n<GlassDateReel aria-label=\"Send at\" defaultValue=\"2026-12-10T09:00\" minuteStep={5} onValueChange={(value) => schedule(value)} />",
    "props": [
      {
        "name": "mode",
        "type": "'datetime' | 'date' | 'time'",
        "default": "'datetime'",
        "description": "Which wheels: the date and the time, the date alone, or the time alone (on UI SDK's Time Input)."
      },
      {
        "name": "value / defaultValue / onValueChange",
        "type": "string | null",
        "default": "—",
        "description": "As on UI SDK's Date Input, with the reason for each change. Left out, the wheels start at now."
      },
      {
        "name": "min / max",
        "type": "string",
        "default": "—",
        "description": "The earliest and latest value (ISO); outside them the value is invalid and the text on the band turns red. They also bound the year wheel (100 years back and 20 ahead by default)."
      },
      {
        "name": "minuteStep",
        "type": "1 | 5 | 10 | 15 | 30",
        "default": "1",
        "description": "Minutes between two entries of the minute wheel. The arrow keys go from entry to entry, and a typed minute between two is taken to the nearer one."
      },
      {
        "name": "hourCycle",
        "type": "12 | 24",
        "default": "—",
        "description": "A 12 or 24 hour clock. Defaults to the locale's: 12 in American English, 24 in Turkish."
      },
      {
        "name": "locale",
        "type": "string",
        "default": "—",
        "description": "The order of the wheels, the month names and the clock (AM/PM only where the language uses a 12 hour clock). Defaults to the page's language."
      },
      {
        "name": "unavailable",
        "type": "DateMatchers",
        "default": "—",
        "description": "Dates that can't be chosen, as in UI SDK's Calendar."
      },
      {
        "name": "intro",
        "type": "boolean",
        "default": "true",
        "description": "The wheels turn in one after another the first time the picker is seen."
      },
      {
        "name": "controller",
        "type": "DateInputController",
        "default": "—",
        "description": "UI SDK's controller, to set, clear or focus it from elsewhere: the wheels turn to a value set this way."
      },
      {
        "name": "name / form / required / disabled / readOnly",
        "type": "UI SDK Date Input",
        "default": "—",
        "description": "As on UI SDK's Date Input: the form submits the ISO value under name."
      }
    ],
    "accessibility": [
      "It is UI SDK's group of spinbuttons, named by its Field's label or aria-label: each wheel is the input of its segment, named by its unit and read with its value.",
      "Tab moves from wheel to wheel; the arrow keys, Page Up and Page Down, Home and End and digits change the focused one, and the wheel turns to what they set.",
      "On a phone a press turns the wheel and brings up no keyboard.",
      "With reduced motion the wheels go to their entry at once and only fade in."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/date-reel",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/date-reel.json"
  },
  {
    "id": "card",
    "name": "GlassCard",
    "group": "Surfaces",
    "verb": "Hold",
    "item": "card",
    "importFrom": "@/components/liquid-glass",
    "summary": "A card made of frosted glass. Your content sits on it; its face blurs and tints whatever lies behind so the text stays readable, and its rim pulls it towards the centre.",
    "useFor": [
      "A small surface of content over colour, imagery or motion: a widget, a now-playing card, a summary.",
      "One or two cards, where what is behind them is part of the design."
    ],
    "notFor": [
      "Long text and forms: the backdrop shows through. Use a plain card.",
      "A card on a flat background: there is nothing to bend.",
      "One clickable action: use GlassButton."
    ],
    "usage": "import { GlassCard } from '@/components/liquid-glass'\n\n<GlassCard className=\"w-64 p-5\">\n  <p className=\"font-semibold\">Wednesday</p>\n  <p className=\"text-sm opacity-60\">Design review · 10:00</p>\n</GlassCard>\n\n// Something moves behind it: repaint what it bends every frame.\n<GlassCard live className=\"size-44 p-4\">…</GlassCard>\n\n// Clearer glass: no frost, less tint.\n<GlassCard blur={0} tint={0.3} className=\"w-64 p-5\">…</GlassCard>",
    "props": [
      {
        "name": "children",
        "type": "ReactNode",
        "default": "—",
        "description": "The card's content."
      },
      {
        "name": "material",
        "type": "'clear' | 'tinted'",
        "default": "'clear'",
        "description": "Clear bends what is behind; tinted uses the background colour."
      },
      {
        "name": "tint",
        "type": "number",
        "default": "0.85 / 0.62",
        "description": "Clear glass only: how much tint covers the backdrop (0–1): white on a light page (0.85), a dark grey on a dark one (0.62). Yours applies to both."
      },
      {
        "name": "blur",
        "type": "number",
        "default": "3",
        "description": "Clear glass only: how much the backdrop is frosted, in px like CSS blur(). 0 shows it sharp."
      },
      {
        "name": "live",
        "type": "boolean",
        "default": "false",
        "description": "Repaint the backdrop every frame, for content that moves behind the card."
      },
      {
        "name": "className",
        "type": "string",
        "default": "—",
        "description": "Size, padding, corners (rounded-) and, for tinted glass, colour (bg-)."
      },
      {
        "name": "…rest",
        "type": "div attributes",
        "default": "—",
        "description": "Passed to the (role, aria-label, onClick…)."
      }
    ],
    "accessibility": [
      "A plain : when the card stands for one thing, name it (role=\"group\" with an aria-label).",
      "The glass canvas is aria-hidden; only your content is read.",
      "Content that moves behind it should respect reduced motion: the rows above stop."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/card",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json"
  },
  {
    "id": "badge",
    "name": "GlassBadge",
    "group": "Surfaces",
    "verb": "Flow",
    "item": "badge",
    "importFrom": "@/components/liquid-glass",
    "summary": "A small glass badge with its text flowing through the lens.",
    "useFor": [
      "One short word on a card or a tab: New, Beta, Live."
    ],
    "notFor": [
      "Counts or status that must be read at a glance: the text is moving.",
      "Several on one screen: the motion competes."
    ],
    "usage": "import { GlassBadge } from '@/components/liquid-glass'\n\n<div className=\"relative\">\n  <Card />\n  <GlassBadge className=\"absolute -top-2 -right-2\">New</GlassBadge>\n</div>",
    "props": [
      {
        "name": "children",
        "type": "string",
        "default": "—",
        "description": "The text: one short word."
      },
      {
        "name": "dotColor",
        "type": "string",
        "default": "currentColor",
        "description": "Separator colour between repeats."
      },
      {
        "name": "speed",
        "type": "number",
        "default": "0.4",
        "description": "Loops per second at rest."
      },
      {
        "name": "tint",
        "type": "number",
        "default": "0.82",
        "description": "Opacity of the badge colour over the backdrop."
      },
      {
        "name": "className",
        "type": "string",
        "default": "—",
        "description": "Position and colour (bg-, text-)."
      }
    ],
    "accessibility": [
      "The text is announced once, not as a loop.",
      "With reduced motion the text stands still, centred."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/badge",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/badge.json"
  },
  {
    "id": "dialog",
    "name": "GlassDialog",
    "group": "Surfaces",
    "verb": "Rise",
    "item": "dialog",
    "importFrom": "@/components/liquid-glass/glass-dialog",
    "summary": "A pane of glass that rises over the whole page: the page dims and waits, the pane comes up in the middle of the screen in Card's frosted glass, a little past its size, then settled, and keeps the focus until it is closed.",
    "useFor": [
      "A task the rest of the page should wait for: renaming something, a short form, a choice that needs a sentence of context.",
      "Something that can be opened from anywhere: a menu item, a keyboard shortcut, your own code. It belongs to the page, not to one button."
    ],
    "notFor": [
      "A little more about one control: use Popover, which comes out of its button and leaves the page usable.",
      "A list of actions: use Menu or Dropdown Menu. Picking a value: use Select.",
      "News that asks nothing of the visitor (saved, copied): do not take the page away for it.",
      "Asking before something common that can be undone (moving a file to the trash), or anything as the page loads: ask only before what cannot be taken back."
    ],
    "usage": "import {\n  GlassDialog,\n  GlassDialogClose,\n  GlassDialogContent,\n  GlassDialogDescription,\n  GlassDialogFooter,\n  GlassDialogTitle,\n  GlassDialogTrigger,\n} from '@/components/liquid-glass/glass-dialog'\n\n<GlassDialog>\n  <GlassDialogTrigger>Archive</GlassDialogTrigger>\n  <GlassDialogContent>\n    <GlassDialogTitle>Archive this board?</GlassDialogTitle>\n    <GlassDialogDescription>It leaves the sidebar. You can bring it back from Settings.</GlassDialogDescription>\n    <GlassDialogFooter>\n      <GlassDialogClose>Cancel</GlassDialogClose>\n      <GlassDialogClose variant=\"solid\" onClick={archive}>Archive</GlassDialogClose>\n    </GlassDialogFooter>\n  </GlassDialogContent>\n</GlassDialog>",
    "props": [
      {
        "name": "open / defaultOpen / onOpenChange",
        "type": "boolean / boolean / (open: boolean, details) => void",
        "default": "—",
        "description": "On GlassDialog: control the dialog yourself, or let it keep its own state. details.reason says why it changed and details.returnValue what closed it."
      },
      {
        "name": "alert",
        "type": "boolean",
        "default": "false",
        "description": "An alert dialog: always modal, a press outside does not close it, focus starts on the first Close part, and its role is alertdialog. Its controller comes from createAlertDialogController() or createConfirm()."
      },
      {
        "name": "modal",
        "type": "boolean | 'trap-focus'",
        "default": "true",
        "description": "true: the page is inert and does not scroll. trap-focus: Tab stays in the pane, the page still scrolls and takes presses. false: a pane beside the page, with no dim."
      },
      {
        "name": "dismissible",
        "type": "boolean",
        "default": "true",
        "description": "Whether Escape and a press outside close it. false while a form has unsaved changes; onDismissAttempt then tells you someone tried."
      },
      {
        "name": "controller",
        "type": "DialogController",
        "default": "—",
        "description": "From createDialogController(): opens and closes the dialog from anywhere, and connects triggers outside it."
      },
      {
        "name": "GlassDialogTrigger material / size / icon / iconPosition / tint / pull",
        "type": "GlassButton props",
        "default": "—",
        "description": "The trigger is a GlassButton: clear glass, md, by default."
      },
      {
        "name": "GlassDialogTrigger asChild",
        "type": "boolean",
        "default": "false",
        "description": "Put the trigger on its single child (your own button, a GlassButtonGroupItem) instead of a GlassButton."
      },
      {
        "name": "GlassDialogTrigger shortcut",
        "type": "string",
        "default": "—",
        "description": "Keys that open it, as mod+k (Command on Apple platforms, Control elsewhere)."
      },
      {
        "name": "GlassDialogContent dim",
        "type": "number",
        "default": "0.3",
        "description": "How dark the page goes behind the pane, 0–1. 0 leaves it as it is."
      },
      {
        "name": "GlassDialogContent tint / blur / optics",
        "type": "number / number / GlassOptics",
        "default": "0.6 / 10.25",
        "description": "The pane's glass, as on Card: how much tint covers the page, how much it is frosted (px), and the fine-tuning."
      },
      {
        "name": "GlassDialogContent inline",
        "type": "boolean",
        "default": "false",
        "description": "Keep the pane and its dim inside the positioned box around the dialog instead of over the page."
      },
      {
        "name": "GlassDialogContent initialFocus / finalFocus",
        "type": "string | Element | () => Element",
        "default": "—",
        "description": "Where focus goes as it opens (default: the first focusable element) and after it closes (default: where it was)."
      },
      {
        "name": "GlassDialogContent className",
        "type": "string",
        "default": "—",
        "description": "Classes for the pane: w-[min(28rem,calc(100%-2rem))] (20rem for an alert), rounded-[38px], px-[22px] pt-[23px] pb-3.5, gap-4 by default."
      },
      {
        "name": "GlassDialogIcon",
        "type": "className",
        "default": "—",
        "description": "An icon over the title, at its leading edge: your app's mark or a symbol of what the pane is about."
      },
      {
        "name": "GlassDialogTitle / GlassDialogDescription",
        "type": "className",
        "default": "—",
        "description": "Name the dialog and say what it is for."
      },
      {
        "name": "GlassDialogFooter stack",
        "type": "boolean",
        "default": "—",
        "description": "The answers, written Cancel first. One or two share the row in one width; three, or two that do not fit, stack with the main action on top. true stacks them always, false keeps three in a row."
      },
      {
        "name": "GlassDialogClose variant",
        "type": "'quiet' | 'solid' | 'destructive'",
        "default": "'quiet'",
        "description": "A soft button in the pane's own tone (Cancel and every other answer), the main action in Apple's blue (systemBlue), or Apple's red (systemRed) in words on the soft button for an answer that destroys what the visitor did not set out to destroy. It closes the dialog; onClick runs as it does."
      },
      {
        "name": "GlassDialogClose type / value / action",
        "type": "'submit' / string / () => unknown",
        "default": "—",
        "description": "type=\"submit\" submits the around it. value is reported as the returnValue. An action that returns a Promise keeps the dialog open, and the button pending, until it settles."
      }
    ],
    "accessibility": [
      "A modal dialog (an alertdialog with alert) named by its title and described by its description: always give it a GlassDialogTitle.",
      "Focus moves into the pane as it opens and Tab stays inside it; the rest of the page is inert and does not scroll.",
      "Escape, a press outside and every Close part close it, and focus returns to the trigger, or to where it was. An alert dialog is not closed by a press outside.",
      "An icon-only trigger or Close part needs an aria-label.",
      "With reduced motion the pane only fades. Without WebGL2 it is a plain frosted panel."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/dialog",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/dialog.json"
  },
  {
    "id": "accordion",
    "name": "GlassAccordion",
    "group": "Surfaces",
    "verb": "Expand",
    "item": "accordion",
    "importFrom": "@/components/liquid-glass/glass-accordion",
    "summary": "A list of glass pills that each open into a card: the pill grows in width and height into a card with its content while the others make room, and up and down buttons step from card to card. A block of tiles that part is its other form.",
    "useFor": [
      "A short list of things to look at one at a time, each with a few lines to say: the five pillars of Islam, the features of a product on a landing page, the steps of a tour beside a picture.",
      "Questions and answers, the sections of a settings page, the details of an order: use the tiles (variant=\"tiles\")."
    ],
    "notFor": [
      "Switching between views of the same thing, where one is always shown: use Tabs.",
      "Actions, or a value to pick: use Menu, Dropdown Menu or Select.",
      "Content everyone needs to read: do not hide it behind a press."
    ],
    "usage": "import {\n  GlassAccordion,\n  GlassAccordionClose,\n  GlassAccordionContent,\n  GlassAccordionItem,\n  GlassAccordionList,\n  GlassAccordionNext,\n  GlassAccordionPrevious,\n  GlassAccordionTrigger,\n} from '@/components/liquid-glass/glass-accordion'\n\n<GlassAccordion>\n  <GlassAccordionPrevious />\n  <GlassAccordionNext />\n\n  <GlassAccordionList>\n    <GlassAccordionItem value=\"salah\">\n      <GlassAccordionTrigger>Salah</GlassAccordionTrigger>\n      <GlassAccordionContent>Five prayers a day, facing the Kaaba.</GlassAccordionContent>\n    </GlassAccordionItem>\n    <GlassAccordionItem value=\"sawm\">\n      <GlassAccordionTrigger>Sawm</GlassAccordionTrigger>\n      <GlassAccordionContent>The fast of Ramadan, from dawn until sunset.</GlassAccordionContent>\n    </GlassAccordionItem>\n  </GlassAccordionList>\n\n  <GlassAccordionClose />\n</GlassAccordion>",
    "props": [
      {
        "name": "tempo",
        "type": "'default' | 'quick'",
        "default": "'default'",
        "description": "On GlassAccordion: quick: a card opens in 0.3 s and closes in 0.25 instead of 0.45, and the tiles move on a stiffer spring (Emil Kowalski's timings). Left out: the page's tempo (setGlassTempo), else default, the speed it was made with."
      },
      {
        "name": "variant",
        "type": "'pills' | 'tiles'",
        "default": "'pills'",
        "description": "Pills that each open into a card, or a block of tiles that part to let one open."
      },
      {
        "name": "value / defaultValue / onValueChange",
        "type": "string[] / string[] / (value: string[], details) => void",
        "default": "—",
        "description": "On GlassAccordion: the values of the open items. Control them yourself, or let the accordion keep its own state."
      },
      {
        "name": "multiple",
        "type": "boolean",
        "default": "false",
        "description": "Whether several items can be open at once."
      },
      {
        "name": "collapsible",
        "type": "boolean",
        "default": "true",
        "description": "Whether the open item can close. false keeps one open."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "default": "false",
        "description": "Stops every item from opening or closing. On GlassAccordionItem: that item."
      },
      {
        "name": "bounce",
        "type": "boolean",
        "default": "true",
        "description": "Tiles: whether the height goes a little past its size before it settles."
      },
      {
        "name": "tint / blur / optics",
        "type": "number / number / GlassOptics",
        "default": "0.6 / 10.25",
        "description": "The glass, as on Card: how much tint covers the page, how much it is frosted (px), and the fine-tuning."
      },
      {
        "name": "keepMounted / hiddenUntilFound",
        "type": "boolean",
        "default": "false",
        "description": "Keep closed content in the page, hidden; let find in page open it. Also on GlassAccordionContent, for one item."
      },
      {
        "name": "controller",
        "type": "AccordionController",
        "default": "—",
        "description": "From createAccordionController(): opens, closes and toggles items from anywhere (open(value), closeAll())."
      },
      {
        "name": "GlassAccordionList className",
        "type": "string",
        "default": "—",
        "description": "Pills: the column the items stand in (flex flex-col items-start gap-3)."
      },
      {
        "name": "GlassAccordionItem value",
        "type": "string",
        "default": "—",
        "description": "Names the item in the accordion's value; the up and down buttons step only to items that have one. onOpenChange runs before it opens or closes."
      },
      {
        "name": "GlassAccordionItem className",
        "type": "string",
        "default": "—",
        "description": "Classes for the pill (its corners are 28 px; its size belongs to the motion) or for the tile (px-6 by default; its 18 px corners and the 10 px around an open tile belong to the motion)."
      },
      {
        "name": "GlassAccordionTrigger / GlassAccordionContent className",
        "type": "string",
        "default": "—",
        "description": "Classes for the label (a pill's: h-14 ps-3.5 pe-8 text-base font-medium) and for the content (a card's: p-7 text-base)."
      },
      {
        "name": "GlassAccordionPrevious / Next / Close",
        "type": "button props",
        "default": "—",
        "description": "Pills: the kit's own GlassButton, as 36 px discs. className places them, aria-label names them in your language (default Previous, Next, Close), and children replaces the icon."
      }
    ],
    "accessibility": [
      "Every label is a inside a heading (h3), with aria-expanded and aria-controls; its content is a region named by the label.",
      "Pills: focus moves into the card as it opens, and Escape or Close returns it to the pill. The up and down buttons keep focus, so pressing one again keeps stepping; at an end they are aria-disabled, not removed.",
      "Tiles: Tab moves from question to question; Enter and Space open and close.",
      "Closed content is out of the page, or hidden with keepMounted, so it is never read or focused while closed.",
      "With reduced motion a card or a tile takes its size at once and the content only fades. Without WebGL2 the pills and the tiles are plain frosted panels."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/accordion",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/accordion.json"
  },
  {
    "id": "toaster",
    "name": "GlassToaster",
    "group": "Surfaces",
    "verb": "Arrive",
    "item": "toast",
    "importFrom": "@/components/liquid-glass/glass-toast",
    "summary": "News that arrives on the page: the page leans in towards the place where a toast is about to stand, the toast comes up out of it, and a ripple runs out as the page lets go. Toasts pile up behind the newest one; press the pile and it opens into a list under a header of glass buttons that shows less or clears it. Each toast is swiped away.",
    "useFor": [
      "News that asks nothing of the visitor, or offers one way back: saved, sent, copied, archived with an Undo.",
      "The outcome of something that took a moment: an upload, a save over a slow connection. One toast loads, then turns into the result.",
      "Something nobody pressed: a message from someone else, a payment that came in."
    ],
    "notFor": [
      "A question that must be answered: use Dialog with alert. A toast leaves by itself.",
      "What is wrong with one field of a form: say it beside the field, where it stays.",
      "Every row checked or every key typed: the page leaning in marks a moment, and a moment that repeats is noise. Keep such toasts rare, or give the toaster gather={false}."
    ],
    "usage": "import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'\n\n// Once, near the root of your app.\n<GlassToaster />\n\n// From anywhere: a component, a server action's callback, plain code.\ntoast('Event created')\ntoast.success('Changes saved', { description: 'Friday at 10:00' })\ntoast('Message archived', { action: { label: 'Undo', onAction: restore } })",
    "props": [
      {
        "name": "toast(message, options) / toast(options)",
        "type": "(…) => string",
        "default": "—",
        "description": "Shows a toast and returns its id. toast.success, .info, .warning, .error and .loading set the type; toast.promise(promise, { loading, success, error }) follows a promise; toast.update(id, options) changes one and toast.dismiss(id?) closes one, or all."
      },
      {
        "name": "title / description",
        "type": "ReactNode",
        "default": "—",
        "description": "On a toast: the main message, and more detail under it."
      },
      {
        "name": "duration",
        "type": "number",
        "default": "5000",
        "description": "On a toast, or in createToaster({ duration }): how long it shows, in ms. Infinity keeps it until it is dismissed. Timers wait while the pointer or focus is in the stack, and while the page is hidden."
      },
      {
        "name": "action",
        "type": "{ label, onAction?, href?, dismiss? }",
        "default": "—",
        "description": "On a toast: a button that does something, like Undo. A Promise from onAction keeps the toast open until it settles; href makes it a link."
      },
      {
        "name": "cancel / dismissible / onDismiss",
        "type": "{ label, onCancel? } / boolean / (details) => void",
        "default": "—",
        "description": "On a toast: a button that only dismisses it, whether the visitor can dismiss it (default true), and a callback with the reason it closes; details.cancel() keeps it."
      },
      {
        "name": "id / type / priority / data",
        "type": "string / ToastType / 'polite' | 'assertive' / unknown",
        "default": "—",
        "description": "On a toast: an id of your own (a toast with an id that is showing is updated in place), its type, how it is announced, and anything else for your own rendering."
      },
      {
        "name": "GlassToaster side / align",
        "type": "'top' | 'bottom' / 'start' | 'center' | 'end'",
        "default": "'top' / 'end'",
        "description": "Where the stack stands: the top right corner by default. On either side the newest is on top and the rest show under it. Swiping towards the side dismisses a toast and, unless it is centred, so does swiping towards the end it is aligned to."
      },
      {
        "name": "GlassToaster gather",
        "type": "boolean",
        "default": "true",
        "description": "The page leans in towards a toast as it arrives, and ripples as it lets go. false leaves the page still."
      },
      {
        "name": "GlassToaster maxVisible / expanded",
        "type": "number / boolean",
        "default": "3 / false",
        "description": "How many toasts show at once (the rest wait, with their timers stopped), and whether the stack is always a list (its header then has no Show less)."
      },
      {
        "name": "GlassToaster title / labels",
        "type": "ReactNode / { less?: string; clear?: string }",
        "default": "— / { less: 'Show less', clear: 'Clear' }",
        "description": "The name of the open list, at the start of its header (left out: the two buttons alone), and the words on those buttons, in the page's language."
      },
      {
        "name": "GlassToaster offset",
        "type": "number",
        "default": "16",
        "description": "How far the stack keeps from the edges of the screen, in px."
      },
      {
        "name": "GlassToaster toaster",
        "type": "Toaster",
        "default": "—",
        "description": "From createToaster(): a second queue, for a second toaster with its own toasts."
      },
      {
        "name": "GlassToaster shortcut / aria-label",
        "type": "string | null / string",
        "default": "'F6' / 'Notifications'",
        "description": "The key that moves focus into the stack and back (null turns it off), and the name of the region: set it in the page's language."
      },
      {
        "name": "GlassToaster tint / blur / optics",
        "type": "number / number / GlassOptics",
        "default": "0.6 / 10.25",
        "description": "The toasts' glass, as on Card: how much tint covers the page, how much it is frosted (px), and the fine-tuning."
      },
      {
        "name": "GlassToaster children",
        "type": "(toast, item) => ReactNode",
        "default": "—",
        "description": "Renders each toast, with GlassToast and its parts. Left out, a toast shows its icon, title, description, cancel button and action."
      },
      {
        "name": "GlassToast icon",
        "type": "ReactNode",
        "default": "—",
        "description": "What stands before the text, in place of the type's icon. null: nothing."
      },
      {
        "name": "GlassToast className",
        "type": "string",
        "default": "—",
        "description": "Classes for the pane: rounded-[22px] by default."
      },
      {
        "name": "GlassToastTitle / GlassToastDescription",
        "type": "children, className",
        "default": "—",
        "description": "The toast's title and description; the toast's own text when they have no children."
      },
      {
        "name": "GlassToastAction onAction / dismiss",
        "type": "(event, details) => unknown / boolean",
        "default": "—",
        "description": "The action's button. onAction runs in place of the toast's own; dismiss={false} keeps the toast open after it."
      },
      {
        "name": "GlassToastClose action",
        "type": "() => unknown",
        "default": "—",
        "description": "A text button that closes the toast. Its action runs first; a Promise from it keeps the toast open until it settles."
      }
    ],
    "accessibility": [
      "Every toast is announced once through a live region, without taking focus: politely, and an error at once. Keep messages short, and give one that has to stay duration: Infinity.",
      "While it has toasts the stack is a landmark named Notifications: set aria-label in the page's language.",
      "F6 moves focus to the newest toast and back, and the pile opens into a list as the keyboard's focus comes in; Tab goes through the header's buttons, the toasts and their buttons, and Escape dismisses the toast that has focus. The stack stays reachable over a modal dialog.",
      "The timers wait while the pointer or focus is in the stack, while the page is hidden and while its window is inactive.",
      "With reduced motion the page stays still and a toast only fades. Without WebGL2 it is a plain frosted panel, and the page stays still too."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/toast",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/toast.json"
  },
  {
    "id": "lens",
    "name": "GlassLens",
    "group": "Motion",
    "verb": "Travel",
    "item": "tabs",
    "importFrom": "@/components/liquid-glass",
    "summary": "The travelling glass lens under GlassTabs, on your own radio group or tab list.",
    "useFor": [
      "Your own Radix Tabs or radio group that should move like GlassTabs."
    ],
    "notFor": [
      "A full tabs component: use GlassTabs.",
      "A static selected background: use a plain element."
    ],
    "usage": "import { GlassLens } from '@/components/liquid-glass'\n\n<div role=\"radiogroup\" className=\"relative isolate flex gap-1 rounded-2xl p-1.5\">\n  <GlassLens value={value} />\n  {options.map((option) => (\n    <button key={option.value} onClick={() => setValue(option.value)}>\n      {option.label}\n    </button>\n  ))}\n</div>",
    "props": [
      {
        "name": "value",
        "type": "string",
        "default": "-",
        "description": "The selected value the lens travels to."
      },
      {
        "name": "orientation",
        "type": "'horizontal' | 'vertical'",
        "default": "'horizontal'",
        "description": "The direction the lens travels."
      },
      {
        "name": "disabled",
        "type": "boolean",
        "default": "false",
        "description": "Keeps the lens still."
      }
    ],
    "accessibility": [
      "Put the lens inside your own radio group or tab list; it is decorative and aria-hidden."
    ],
    "docs": "https://liquidglass.onemorethink.dev/docs/tabs",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/tabs.json"
  },
  {
    "id": "sweep",
    "name": "sweepPage",
    "group": "Motion",
    "verb": "Turn",
    "item": "sweep",
    "importFrom": "@/components/liquid-glass/glass-sweep",
    "summary": "A page that turns behind a wave of colour: the page leans in towards where the wave will come from while the work runs and is struck further in when it is done, a wave crosses the screen, bending and blurring the page as it passes and leaving its colour on the edges, and the next page is there behind it. You choose where it comes from and what it is coloured with.",
    "useFor": [
      "The one step that changes everything on the screen: signing in, paying, opening the product from its landing page.",
      "A page that has to wait for something first (a route that loads, a request): the lean is the wait, and the wave leaves when it is over.",
      "The end of a Slide to Confirm: the page starts leaning in while the thumb is still being pulled (pullPage)."
    ],
    "notFor": [
      "Every link and every tab: it takes the whole screen for two seconds. Ordinary navigation just navigates.",
      "Something that changes a part of the page: a Dialog, a Popover or an Accordion opens where it is.",
      "News nobody asked for: that is Toast. Its page leans in the same way, and stays the same page."
    ],
    "usage": "import { GlassButton } from '@/components/liquid-glass'\nimport { sweepFrom, sweepPage } from '@/components/liquid-glass/glass-sweep'\n\nfunction open(button: Element) {\n  const work = router.preloadRoute({ to: '/app' })      // what the page waits on\n  const change = () => router.navigate({ to: '/app' })  // what turns it\n  // false: nothing plays here (reduced motion, no WebGL, no view transitions).\n  if (!sweepPage({ ...sweepFrom(button), work, change })) work.then(change)\n}\n\n<GlassButton onClick={(event) => open(event.currentTarget)}>Open the app</GlassButton>",
    "props": [
      {
        "name": "sweepPage(options)",
        "type": "(options) => boolean",
        "default": "—",
        "description": "Turns the page behind a wave. Returns false when nothing plays (reduced motion, no WebGL, no view transitions, a hidden page, or a sweep already on the screen): change is not called then."
      },
      {
        "name": "work",
        "type": "Promise",
        "default": "—",
        "description": "What the page waits on. It leans in for as long as this takes (SWEEP.gather ms at the least), and the wave leaves when it settles. If it rejects, the page is let go and nothing turns."
      },
      {
        "name": "change",
        "type": "() => unknown",
        "default": "—",
        "description": "Turns the page. It runs inside the view transition, so what it returns is waited for, 200 ms at most: a page that takes longer is not held under a still picture, and the wave runs over it once it is there."
      },
      {
        "name": "from",
        "type": "'top' | 'bottom' | 'left' | 'right' | 'center'",
        "default": "SWEEP.from (top)",
        "description": "Where the wave comes from: a side of the screen, or center, a ring that opens from at, from under the control."
      },
      {
        "name": "colors",
        "type": "string[] | null",
        "default": "SWEEP.colors (null)",
        "description": "Four colours of your own (hex), read from the back of the wave to its front: deep, vivid, light, pale. null is the kit's palette."
      },
      {
        "name": "at",
        "type": "{ x: number; y: number }",
        "default": "—",
        "description": "The point of the viewport the page leans in towards, in CSS px. sweepFrom gives where the wave comes from: the place on that side of the screen in line with the control, or the control's middle for center."
      },
      {
        "name": "keep",
        "type": "Element",
        "default": "—",
        "description": "The element that was pressed: it is left as it is, live, while the page leans in around it, and takes no press until the turn is over. sweepFrom gives the control, or the box around it marked data-sweep-keep."
      },
      {
        "name": "under",
        "type": "Element | null",
        "default": "keep",
        "description": "What a ring (center) comes out from under: the wave goes around it, and it stays in front until the ring has left it behind. sweepFrom gives the control itself. null: nothing is kept clear, and the ring crosses what was pressed too (for clear glass, which would otherwise be a hole in the wave)."
      },
      {
        "name": "span",
        "type": "number",
        "default": "—",
        "description": "How far the lean reaches, in CSS px. Default: the shorter side of the screen. sweepFrom stops it short of anything above the control marked data-sweep-above."
      },
      {
        "name": "above",
        "type": "number",
        "default": "—",
        "description": "A line of the viewport the lean does not reach above, in CSS px from its top: what runs by itself up there (a marquee) is left alone. sweepFrom gives the bottom of anything above the control marked data-sweep-above."
      },
      {
        "name": "tune",
        "type": "Partial",
        "default": "—",
        "description": "Numbers of SWEEP for this turn alone (see \"A turn of its own\"). from and colors win over it."
      },
      {
        "name": "sweepFrom(control, from?)",
        "type": "(Element, from?) => { at, keep, under, span, above, from }",
        "default": "—",
        "description": "What a sweep from a control is given, ready to spread into sweepPage. The point is where the wave comes from: on a side, the place of that side in line with the control; with center, the control's middle, or for a slide the far end of its track, where the slide ended."
      },
      {
        "name": "pullPage(slider, from?)",
        "type": "(Element, from?) => () => void",
        "default": "—",
        "description": "The page leans in as a slide is pulled, before its sweep; slider is the element with role=\"slider\". Returns what stops it."
      },
      {
        "name": "warmSweep(control?, from?)",
        "type": "(Element?, from?) => () => void",
        "default": "—",
        "description": "Makes what the first sweep needs ahead of it, while the page is idle: the lean's picture of the page and the shaders of the lean and of the wave. Made as they are first needed, they are made in the middle of the gesture, and the first turn drops frames a repeat does not. pullPage calls it by itself, SWEEP.warm ms after it is called (0: never); call it yourself for a sweep that starts from a button. Returns what stops it."
      },
      {
        "name": "SWEEP",
        "type": "object",
        "default": "—",
        "description": "The defaults every sweep reads as it begins: from, colors, and the numbers of the turn (see above)."
      }
    ],
    "accessibility": [],
    "docs": "https://liquidglass.onemorethink.dev/docs/sweep",
    "install": "npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/sweep.json"
  }
]
