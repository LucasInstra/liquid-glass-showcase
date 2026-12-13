export const componentFileById: Record<string, string> = {
  button: 'glass-button.tsx',
  'action-button': 'glass-action-button.tsx',
  slide: 'glass-slide-to-confirm.tsx',
  'button-group': 'glass-button-group.tsx',
  tabs: 'glass-tabs.tsx',
  select: 'glass-select.tsx',
  dropdown: 'glass-dropdown-menu.tsx',
  popover: 'glass-popover.tsx',
  menu: 'glass-menu.tsx',
  search: 'glass-search.tsx',
  input: 'glass-input.tsx',
  slider: 'controls/RangeSlider.tsx',
  switch: 'controls/Switch.tsx',
  checkbox: 'controls/Checkbox.tsx',
  'date-reel': 'glass-date-reel.tsx',
  card: 'glass-card.tsx',
  badge: 'glass-badge.tsx',
  dialog: 'glass-dialog.tsx',
  accordion: 'glass-accordion.tsx',
  toaster: 'glass-toast.tsx',
  lens: 'glass-lens.tsx',
  sweep: 'glass-sweep.ts',
}

export const componentIdByFile: Record<string, string> = Object.fromEntries(
  Object.entries(componentFileById).map(([id, file]) => [file, id]),
)
