---
name: ocean-palette
description: >-
  Definitive 5-color Oceanic Navy & Cyan B2B palette system (#03045e, #0077b6,
  #00b4d8, #90e0ef, #caf0f8). Use whenever styling, updating, or reviewing UI
  components, backgrounds, gradients, buttons, borders, or effects in this
  portfolio to keep brand color consistency and WCAG contrast without purple/violet AI slop.
---

# Ocean Palette Design System Skill

## 1. Core Brand Tokens (Exact 5-Color Scale)

| Token | Hex | Role | Contrast Usage |
|---|---|---|---|
| `--brand-navy` | `#03045e` | Deep Midnight Navy | Dark surface anchors, strong light-mode headings, deep gradient stops, dark-mode card accents |
| `--brand-blue` | `#0077b6` | Primary Sapphire Blue | Primary CTAs, interactive links, light-mode icon & label accent, Calendly primary color, focus rings |
| `--brand-cyan` | `#00b4d8` | Vibrant Cyan | Secondary brand accent, gradient midpoints, dark-mode primary icons/metrics, shader & MicroSlats energy |
| `--brand-ice` | `#90e0ef` | Soft Sky Ice | Dark-mode hover/text highlights, subtle border highlights, soft gradient highlights |
| `--brand-mist` | `#caf0f8` | Crisp Mist Cyan | Light-mode tinted badges, soft card headers, selection/glint highlights |

## 2. Rules of Application

1. **Zero Purple / Violet / Fuchsia:** Never reintroduce `purple-*`, `violet-*`, `indigo-*`, `fuchsia-*`, `#8b5cf6`, or `#a855f7` for brand accents.
2. **Light Mode Contrast:**
   - Never use `#90e0ef` or `#caf0f8` as text or thin icon colors on white/light backgrounds (low contrast).
   - Always use `#03045e` or `#0077b6` for text, badges, and icons on light surfaces, and `#caf0f8` / `#00b4d8/10` as background fills.
3. **Dark Mode Contrast:**
   - Base surfaces stay deep neutral-navy (`#050508` / `#090910` / `#03045e` tints).
   - Text highlights and icons use `#00b4d8`, `#90e0ef`, or `#caf0f8` for crisp readability.
4. **Primary CTA Hierarchy:**
   - Primary buttons use `bg-gradient-to-r from-[#03045e] via-[#0077b6] to-[#00b4d8]` (or `from-[#0077b6] to-[#00b4d8]`) with subtle `rgba(0, 119, 182, 0.35)` elevation.
5. **Interactive Shaders & Canvas:**
   - Hero `<ColorBends />`: `colors={["#03045e", "#0077b6", "#00b4d8"]}`
   - Footer `<MicroSlats />`: `color="#00b4d8"`, `glintColor="#caf0f8"`
