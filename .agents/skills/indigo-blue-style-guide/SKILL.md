---
name: indigo-blue-style-guide
description: >-
  Applies the monochromatic indigo-blue web style guide (#F0F0FC to #0E0E55),
  including color tokens, icon rules, typography hierarchy, UI component states,
  and CSS variables. Use whenever building, styling, or reviewing web pages,
  React/Next.js components, CSS, or Tailwind interfaces for the user's brand.
---

# Web Style Guide (Indigo-Blue Palette)

## 1. Color Palette and Semantic Tokens
- `--color-indigo-50` (`#F0F0FC`): Page background (`--bg-page`), secondary card surfaces, resting inputs.
- `--color-indigo-100` (`#C5C5F5`): Subtle borders (`--border-subtle`), dividers, badge backgrounds, soft hover states.
- `--color-indigo-200` (`#9A9AEE`): Strong/active borders (`--border-strong`), disabled states, muted icons.
- `--color-indigo-400` (`#6F6FE5`): Secondary accents, charts, muted text (`--text-muted`), secondary links.
- `--color-indigo-600` (`#4343D7`): Primary brand color (`--brand-primary`), primary CTA buttons, active links, active tabs.
- `--color-indigo-800` (`#23239F`): Hover and active states for primary actions (`--brand-hover`), H3 card titles.
- `--color-indigo-950` (`#0E0E55`): Primary headings (H1, H2), high-contrast body text (`--text-primary`), dark nav/footers.

### Neutrals and Semantic Status
- Pure White (`#FFFFFF`): Primary card surfaces (`--bg-surface`), modals, and text/icons over `#4343D7` buttons.
- Secondary Body Text (`#3D3D6B`): Long-form paragraphs and metadata (`--text-secondary`).
- Status Colors (forms/alerts only): Success `#10B981`, Warning `#F59E0B`, Error `#EF4444`.

## 2. Iconography Color Rules
- Navigation and Primary Actions: `#4343D7` at rest, `#23239F` on hover.
- Inside Primary Buttons (`#4343D7` background): `#FFFFFF` for maximum contrast.
- Informational / Body Lists: `#0E0E55` or `#6F6FE5`.
- Feature Boxes / Decorative Containers: Icon in `#4343D7` inside a rounded container with `#F0F0FC` fill and `1px solid #C5C5F5` border.
- Disabled / Inactive States: `#9A9AEE`.

## 3. UI Component States
- Primary Button: `#4343D7` bg, `#FFFFFF` text/icon, hover `#23239F` with `translateY(-1px)`.
- Secondary Button (Outline): `#FFFFFF` or transparent bg, `1.5px solid #4343D7`, text `#4343D7`; hover `#F0F0FC` bg, `#23239F` border/text.
- Cards: `#FFFFFF` on `#F0F0FC`, `1px solid #C5C5F5`, tinted shadow `0 10px 25px -5px rgba(14, 14, 85, 0.06)`.
- Inputs: `#FFFFFF`, `1px solid #C5C5F5`, text `#0E0E55`, placeholder `#9A9AEE`; focus `1.5px solid #4343D7` + `0 0 0 3px rgba(67, 67, 215, 0.18)`.
