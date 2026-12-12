import { agentCatalog, type AgentComponent } from './catalog'

export const agentRules = [
  {
    title: 'Install, then clone to change',
    body: 'Use these installed components, or the shadcn command for the item. To change the kit itself, copy it to your own path first.',
  },
  {
    title: 'Keep the installed kit as reference',
    body: 'Do not edit src/components/liquid-glass in place. Clone it, for example to src/components/liquid-glass-local, point the imports at the clone, and edit there.',
  },
  {
    title: 'Copy how it is called',
    body: 'Use the usage code and props below. Keep the imports; the rest of the demo copy is placeholder and should be replaced.',
  },
  {
    title: 'Respect the stack',
    body: 'React 19, Tailwind CSS v4 and an @/ alias to src. Components that use UI SDK need the exact versions the install command adds.',
  },
] as const

export const agentCustomization = [
  'Props are the supported API. Start from the props table for the component.',
  'className is for layout, width, position and tinted colour: bg-*, text-* and border-*.',
  'For coloured glass use material="tinted" with a bg-* and a readable text-* class.',
  'For clear glass use tint={0..1} to set coverage, or --glass-tint for the tint colour.',
  'Never set glass heights, padding inside a pane, corners or animations; use the component size and its own layout.',
  'No custom fallback, dark-mode branch or reduced-motion guard: the kit already handles all three.',
] as const

export const agentWhyClone = [
  {
    title: 'The look is numeric',
    body: 'The glass is a live WebGL2 simulation. Its shape, light and motion come from exact constants; moving one locally changes how the rest read together.',
  },
  {
    title: 'A clone keeps the fork explicit',
    body: 'The installed copy stays clean for diffs and upgrades. The clone is yours to change, and you can always compare it with the reference.',
  },
  {
    title: 'The API is the surface',
    body: 'Material, size, tint, className and composition are already exposed. Try the props first; clone only when the API cannot express the change.',
  },
] as const

export const agentLayoutRules = [
  'Glass belongs to controls and navigation. Panels, sidebars, lists and page backgrounds use opaque or standard surfaces.',
  'Clear glass needs something to bend. Over a flat or quiet panel use material="tinted" with a bg-* and readable text-*.',
  'One height per row: 40px controls use md, 48px rows use lg. GlassSelect and GlassSearch are always 48px. Never scale a control or override its height.',
  'Actions are icons with an aria-label. Tabs, choices and the main call to action stay words.',
  'Use 8px between controls, 12px between rows, 16px inside a panel and 12px between panels. Buttons closer than 6px melt into one body.',
  'One GlassActionButton per screen. Modal dialogs are for irreversible work; undoable actions get a toast with Undo.',
] as const

export const agentDecisionRules = [
  ['One value among several', 'GlassSelect'],
  ['A few plain actions', 'GlassDropdownMenu'],
  ['Checkboxes, radios, groups or submenus', 'GlassMenu'],
  ['More about one control, page stays usable', 'GlassPopover'],
  ['The whole page waits for an answer', 'GlassDialog'],
  ['News, confirmation or a result', 'GlassToaster'],
] as const

const escapeCell = (value: string) => value.replace(/\|/g, '\\|')

const list = (items: readonly string[]) => items.map((item) => `- ${item}`).join('\n')

export function componentMarkdown(component: AgentComponent) {
  const props = component.props
    .map(
      (prop) =>
        `| \`${escapeCell(prop.name)}\` | \`${escapeCell(prop.type)}\` | \`${escapeCell(prop.default)}\` | ${escapeCell(prop.description)} |`,
    )
    .join('\n')

  return `# ${component.name}

> ${component.summary}

- **Verb:** ${component.verb}
- **Group:** ${component.group}
- **Import from:** \`${component.importFrom}\`
- **Item:** \`${component.item}\`
- **Docs:** ${component.docs}

## Install

\`\`\`bash
${component.install}
\`\`\`

## Usage

\`\`\`tsx
${component.usage}
\`\`\`

## Use it for

${list(component.useFor)}

## Not for

${list(component.notFor)}

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
${props}

## Customize

${list(agentCustomization)}

## Accessibility

${component.accessibility.length ? list(component.accessibility) : '- Follow the kit’s built-in semantics; do not replace its controls with plain divs.'}

Source: ${component.docs}`
}

export const agentGuideMarkdown = `# Liquid Glass UI — agent reference

Liquid Glass UI is a React 19 + Tailwind CSS v4 component kit whose glass is drawn in WebGL2. Each component does one thing, named by a verb. Agents may change the kit, but only in a clone: the installed files stay as the reference.

## Hard rules

${agentRules.map((rule, index) => `${index + 1}. **${rule.title}.** ${rule.body}`).join('\n')}

## Why clone before editing

${agentWhyClone.map((rule) => `- **${rule.title}.** ${rule.body}`).join('\n')}

## How to customise

${list(agentCustomization)}

## Screen layout

${list(agentLayoutRules)}

## Pick what opens

| Need | Use |
| --- | --- |
${agentDecisionRules.map(([need, use]) => `| ${need} | ${use} |`).join('\n')}

## Pick by verb

| Verb | Component | Group | Import |
| --- | --- | --- | --- |
${agentCatalog.map((component) => `| ${component.verb} | ${component.name} | ${component.group} | \`${component.importFrom}\` |`).join('\n')}

## Components

${agentCatalog.map((component) => componentMarkdown(component)).join('\n\n---\n\n')}

Generated from the local liquid-glass skill.`
