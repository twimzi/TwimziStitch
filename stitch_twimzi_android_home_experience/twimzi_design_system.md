---
name: "Twimzi Mobile Design System"
description: "Material Design 3 system for Twimzi, combining local business discovery, social community, and B2B commerce with clean white surfaces, teal authority, and warm orange accents."
---

## Overview

Twimzi is the Digital Operating System for Every Local Business—a polished fusion of social discovery, modern marketplace commerce, and map-driven local exploration. The visual language is **Corporate / Modern** grounded in **Material Design 3**, prioritizing clarity, speed, and trust over directory clutter.

Clean white canvases (`#FFFFFF`) and crisp slate surfaces (`#F8FAFC`) let real business and product photography take center stage. **Teal (`#0D9488` / `#00685F`)** anchors brand identity, verified trust, and primary actions, while **Warm Orange (`#F97316`)** highlights trending momentum, offers, and live story rings. The interface supports both a bright, airy Light Mode (default) and a deep-navy Dark Mode (`#0F172A` / `#0B1C30`), maintaining effortless legibility on standard Android viewports.

## Colors

Brand colors are preserved verbatim alongside contrast-compliant Material Design 3 semantic roles for both Light and Dark themes.

- **Brand Teal (`#0D9488`) & Accessible Primary (`#00685F`):** Establishes brand authority, active navigation states, and primary calls to action.
- **Brand Accent (`#F97316`):** Signals urgency, trending indicators, story rings, and promotional offers.
- **Neutral Slate Surfaces (`#FFFFFF`, `#F8FAFC`):** Provide a clean, gallery-like backdrop with subtle hairline dividers (`#E2E8F0`) and soft elevation.
- **Typography Ink (`#172033`, `#64748B`):** Deep slate-navy for primary headings and readable medium slate for metadata and subtitles.

```yaml
colors:
  brand-teal: "#0D9488"
  brand-slate: "#F8FAFC"
  brand-accent: "#F97316"
  brand-ink: "#172033"
  brand-muted: "#64748B"
  teal-95: "#E6F7F5"
  teal-90: "#B3FFF3"
  accent-95: "#FFF1E6"
  accent-90: "#FFDBCA"
  pastel-products: "#E6F7F5"
  pastel-services: "#EAF2FF"
  pastel-offers: "#FFF1E6"
  pastel-manufacturers: "#EEF0FF"
  pastel-suppliers: "#E8F8F0"
  pastel-professionals: "#FEF6E6"
  pastel-businesses: "#FCECEF"
  pastel-community: "#F1F5F9"
  success: "#15803D"
  warning: "#B45309"
  light:
    primary: "#00685F"
    on-primary: "#FFFFFF"
    primary-container: "#E6F7F5"
    on-primary-container: "#003732"
    secondary: "#3F6560"
    on-secondary: "#FFFFFF"
    secondary-container: "#C2EBE3"
    on-secondary-container: "#0E3632"
    tertiary: "#C2410C"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFF1E6"
    on-tertiary-container: "#552100"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFFFFF"
    on-background: "#172033"
    surface: "#FFFFFF"
    on-surface: "#172033"
    surface-variant: "#F8FAFC"
    on-surface-variant: "#475569"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8FAFC"
    surface-container: "#F1F5F9"
    surface-container-high: "#E2E8F0"
    surface-container-highest: "#CBD5E1"
    outline: "#64748B"
    outline-variant: "#E2E8F0"
  dark:
    primary: "#4CBCAF"
    on-primary: "#003732"
    primary-container: "#005049"
    on-primary-container: "#B3FFF3"
    secondary: "#A6CFC8"
    on-secondary: "#0E3632"
    secondary-container: "#274D48"
    on-secondary-container: "#C2EBE3"
    tertiary: "#FF8D4B"
    on-tertiary: "#341100"
    tertiary-container: "#783200"
    on-tertiary-container: "#FFDBCA"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0B1320"
    on-background: "#F1F5F9"
    surface: "#0F172A"
    on-surface: "#F1F5F9"
    surface-variant: "#1E293B"
    on-surface-variant: "#94A3B8"
    surface-container-lowest: "#090F1A"
    surface-container-low: "#131C2E"
    surface-container: "#1E293B"
    surface-container-high: "#283548"
    surface-container-highest: "#334155"
    outline: "#94A3B8"
    outline-variant: "#283548"
```

## Typography

**Poppins** is used across all headline, title, body, and label roles to give Twimzi a friendly, geometric, modern Android presence. Line heights are tuned for crisp mobile scanning (`1.25` for titles, `1.45` for body copy), and numeric figures use `tabular-nums` for prices, ratings, and counts.

```yaml
typography:
  display-lg:
    fontFamily: "Poppins"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Poppins"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Poppins"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 21px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Poppins"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0px
  body-md:
    fontFamily: "Poppins"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 17px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 15px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Poppins"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
```

## Layout & Spacing

The Android mobile layout follows a **Fluid Single-Column Grid** (`390px` reference viewport) with consistent **16px (`16dp`) horizontal screen padding** (`page-margin`). Horizontal carousels bleed cleanly to the right edge with `16px` left inset and `12px` item gaps (`gutter-sm`). Section headers and vertical rhythm use `24px` (`section`) spacing to keep the dense discovery feed breathable without unnecessary height.

```yaml
spacing:
  gutter-xs: 4px
  gutter-xs-plus: 8px
  gutter-sm: 12px
  gutter-md: 16px
  gutter-lg: 20px
  section: 24px
  page-margin: 16px
```

## Elevation & Depth

Twimzi uses **Tonal Layers + Soft Ambient Shadows** paired with subtle `1px` hairline separators (`outline-variant`). Cards sit on crisp white (`surface-container-lowest`) over a clean white or subtle slate (`surface-container-low`) canvas with a soft diffused shadow (`0 2px 10px rgba(23, 32, 51, 0.05)`) rather than heavy drop shadows or thick borders. Sticky top headers and bottom navigation bars use solid surfaces with a `1px` hairline border for zero visual muddiness.

## Shapes

Rounded Material Design 3 geometry gives the interface an approachable, tactile feel. Quick Explore tiles and business cards use `16px` (`lg`), search bars and chips use `9999px` (`full`), category icon containers use `12px` (`md`), and promotional banners use `20px` (`xl`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and responsive, adhering to Material 3 easing. Tap feedback and favorite toggles land in `120ms`, while bottom sheets (Location Picker, Create Action Sheet, Story Viewer, More Menu) enter in `260ms` with a decelerating curve and exit in `180ms`. Only `transform`, `opacity`, and `color` animate.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 260ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, local-first, and business-savvy—welcoming to neighborhood shopkeepers and credible for B2B manufacturers. Avoids buzzwords or robotic directory phrasing.
- **Capitalisation:** Title Case for section headings, navigation labels, and primary CTA buttons (`Explore Now`, `Register Your Business`); sentence case for descriptions, subtitles, and feed posts.
- **Button and action labels:** Clear verb-first actions (`Explore Now`, `View Product`, `Enquire`, `Register Your Business`).
- **Numbers & Locations:** Compact Indian and global formatting (`₹1,450`, `Ludhiana, PB`, `2.4k likes`) using `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
