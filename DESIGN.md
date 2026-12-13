# Design Profile — Clinical Biokinetics

Product: **Dr. George Mohsen — Outpatient Musculoskeletal Physiotherapy & Motor Rehabilitation Clinic** (Bilingual Arabic RTL & English LTR).  
Aesthetic direction: **Calm Clinical Precision** — light-first neutral surfaces with full dark-mode parity, `1px` hairline architecture, a single clinical teal accent reserved for primary booking actions and active diagnostic selection, dot status pills, and tabular clinical metrics.

---

## 1. Color System

### Light Theme (Default)
| Token | Value | Role |
| --- | --- | --- |
| `--canvas` | `#FAFAFA` | Page background |
| `--surface` | `#FFFFFF` | Primary clinical panels, cards, inputs, dialogs |
| `--surface-muted` | `#F4F5F6` | Quiet fills, hover tints, segmented track |
| `--border` | `#E5E7EB` | `1px` hairline dividers & card outlines |
| `--border-strong` | `#D1D5DB` | Input borders, interactive hover outlines |
| `--fg` | `#111827` | Headings, primary copy |
| `--fg-muted` | `#4B5563` | Body text, descriptions, secondary nav |
| `--fg-subtle` | `#6B7280` | Mono eyebrows, metadata, timestamps |

### Dark Theme (`[data-theme="dark"]`)
| Token | Value | Role |
| --- | --- | --- |
| `--canvas` | `#0A0C0D` | Page background |
| `--surface` | `#111416` | Clinical panels, cards, dialogs |
| `--surface-muted` | `#181C1F` | Quiet fills, hover tints, segmented track |
| `--border` | `rgba(255, 255, 255, 0.09)` | `1px` hairline dividers & card outlines |
| `--border-strong` | `rgba(255, 255, 255, 0.16)` | Input borders, hover outlines |
| `--fg` | `#F3F4F6` | Headings, primary copy |
| `--fg-muted` | `#9CA3AF` | Body text, descriptions |
| `--fg-subtle` | `#6B7280` | Mono eyebrows, metadata |

### Single Brand Accent (Medical Eucalyptus Teal)
| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--brand` | `#0F766E` | `#0F766E` | Primary CTA fill, active anatomical nodes, selected indicators |
| `--brand-deep` | `#115E59` | `#115E59` | Primary CTA bottom gradient stop |
| `--brand-shadow` | `#083F3B` | `#062E2B` | Primary CTA solid bottom lip |
| `--brand-text` | `#0F766E` | `#2DD4BF` | Active focus rings, mono codes, active links |
| `--brand-soft` | `rgba(15, 118, 110, 0.09)` | `rgba(45, 212, 191, 0.12)` | Subtle active tag / badge fill |

### Status Dots (6px circle inside neutral pill)
- Active / Available / Verified: `#10B981` (emerald dot)
- Info / Supervisor: `#0F766E` (teal dot)
- Rating Star: `#D97706` (muted amber)
- Destructive action text: `#DC2626` (light) / `#F87171` (dark)

---

## 2. Typography

- `--font-ui`: `'Plus Jakarta Sans', 'IBM Plex Sans Arabic', system-ui, -apple-system, sans-serif`
- `--font-mono`: `'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace`
- Maximum weights per component: `500` (medium) and `600` (semibold).
- Tight negative tracking (`-0.03em` / `-0.02em`) applies **only** to `html[lang="en"]`; `html[lang="ar"]` keeps `letter-spacing: 0` to preserve Arabic glyph ligatures.
- Numbers, protocol IDs, star averages, and durations enforce `font-variant-numeric: tabular-nums`.

---

## 3. Spacing, Radius & Elevation (4px Grid)

- **Spacing steps**: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96px`.
- **Radius hierarchy**:
  - `8px` (`--radius-sm`): icon buttons, segmented tabs
  - `10px` (`--radius-md`): buttons, inputs, menu items
  - `14px` (`--radius-lg`): cards, clinical dossier, modality tiles
  - `18px` (`--radius-xl`): `<dialog>` modals, pathway container
  - `9999px` (`--radius-pill`): status pills, avatars
- **Four allowed shadows only**:
  1. `--shadow-btn`: `inset 0 1px 0 rgba(255,255,255,0.18), 0 2px 0 var(--brand-shadow), 0 6px 14px -6px rgba(15,118,110,0.45)`
  2. `--shadow-btn-active`: `inset 0 1px 0 rgba(255,255,255,0.10), 0 1px 0 var(--brand-shadow)`
  3. `--shadow-hairline`: `0 0 0 1px var(--border)`
  4. `--shadow-float`: `0 24px 48px -24px rgba(0,0,0,0.32), 0 0 0 1px var(--border)`

---

## 4. Motion & Accessibility Self-Check

- **Easing**: `cubic-bezier(0.2, 0, 0, 1)`; `150ms–200ms` transitions on `opacity`, `transform`, and `filter` only.
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` removes all entrance transitions and transforms.
- **Self-Check**:
  - [x] One primary brand button per view; accent used strictly for functional focus & active states
  - [x] No nested bordered cards; inner divisions use `1px` hairlines
  - [x] Uniform `1.5px`-stroke inline SVG icons; zero emoji icons or icon-font CDNs
  - [x] Accessible `<dialog>` modals with `:focus-visible` rings; zero blocking browser alert/prompt/confirm popups
  - [x] WCAG AA contrast in both Light & Dark themes, Arabic RTL & English LTR, down to `375px` width
