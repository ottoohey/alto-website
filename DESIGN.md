---
name: almo
description: AI training and automation consultancy for small businesses
colors:
  old-growth: "#1B3A28"
  harvest-paper: "#E8E4DA"
  soft-understory: "#C4D5BC"
  pale-linen: "#F2EFE8"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "3.75rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "0.025em"
rounded:
  md: "6px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "56px"
components:
  button-primary:
    backgroundColor: "{colors.old-growth}"
    textColor: "{colors.harvest-paper}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.old-growth}"
    textColor: "{colors.harvest-paper}"
---

# Design System: almo

## 1. Overview

**Creative North Star: "The Honest Clearing"**

Open land, direct light, nothing concealed. The almo design system is built on the visual language of the natural world — earthy, warm, and material. It carries the same directness as the company's voice: no gradients performing depth that isn't there, no blur suggesting sophistication that hasn't been earned. The palette traces to things grown, not manufactured. The typography is authoritative without being formal.

The system deliberately refuses the three dominant failure modes of its category: the generic AI SaaS (dark backgrounds, neon or purple gradients, cold abstractions that alienate non-technical founders), the corporate consulting aesthetic (navy, formal imagery, enterprise-speak that makes SMB owners feel like a sales target), and the SaaS landing page cliché (hero metrics, gradient text, identical icon grids). Those conventions exist because they're safe. almo is not trying to be safe.

Depth is expressed through tonal contrast — pale linen on harvest paper — never through shadows. Emphasis comes from typographic weight and scale, never from decorative color. The clearest signal that something has gone wrong: it looks like any of the three things above.

**Key Characteristics:**
- Earthy palette: four values, all found in nature
- Flat by default: no shadows, no gradients, no glass
- Serif-led hierarchy: Playfair Display carries all headlines
- Direct copy: the design steps back so the text can step forward
- Quiet tactility: interactive elements respond physically, not theatrically

## 2. Colors: The Earthen Palette

Four colors. All traced to the natural world. Nothing manufactured.

### Primary
- **Old Growth** (#1B3A28): The deep forest floor. Used for all primary text, button backgrounds, dividers, and icon strokes. The system's anchor. Everything that needs to say "this matters" is Old Growth.

### Neutral
- **Harvest Paper** (#E8E4DA): Sun-dried, warm off-white. The base canvas for every surface. Not white — white would feel clinical. This has warmth from the earth it came from.
- **Soft Understory** (#C4D5BC): The mid-tone bridge. Used for dividers, section separators, and subtle accents where Old Growth would be too heavy. The color of fern in partial shade.
- **Pale Linen** (#F2EFE8): The lightest surface. Reserved for elevated sections or tonal variation that doesn't introduce a new color — one shade lighter than Harvest Paper.

**The Earthen Palette Rule.** Every color traces to something grown. Before adding a new color, ask: does this exist in a forest clearing? If the answer is no, it doesn't belong here.

**The No Pure Extremes Rule.** There is no #000000 and no #FFFFFF. Every dark is tinted warm green; every light carries the same warmth. Pure extremes read as artificial against this palette.

## 3. Typography: The Editorial Pair

**Display Font:** Playfair Display (Georgia, serif fallback)
**Body Font:** Inter (system-ui, sans-serif fallback)

The pairing reads like a newspaper front page meets a working manual. Playfair Display has the weight of something printed, authoritative, considered. Inter is precise and invisible — it clears the way for the serif to do its work.

### Hierarchy
- **Display** (Playfair Display, 700, 3.75rem, line-height 1.1, tracking -0.025em): The hero headline. Used once per page section, maximum. Carries the most direct or provocative claim on the page.
- **Headline** (Playfair Display, 700, 2.25rem, line-height 1.2): Section headings. Every `<h2>`. One or two lines maximum — if it wraps longer, the claim needs editing, not reflowing.
- **Title** (Playfair Display, 400, 1.25rem, line-height 1.4): Navigation branding and sub-section labels. The weight drop from 700 to 400 reads as a distinct hierarchy level.
- **Body** (Inter, 400, 1rem, line-height 1.625): All paragraph copy. Cap at 70ch. A line of body running wider than 70 characters is fighting the reader.
- **Label** (Inter, 500, 0.875rem, line-height 1.25, tracking 0.025em): Navigation links, service labels, captions, small UI text. Tracked slightly out to hold at small size.

**The Serif Leads Rule.** Playfair Display carries every heading — display, headline, title. Inter never competes for hierarchy. The moment Inter appears at a large size that competes with Playfair, the system breaks. If you're setting a large Inter heading, use Playfair instead.

## 4. Elevation

This system is flat by design. No surface carries a `box-shadow`. Depth is expressed through two mechanisms: tonal contrast (a Pale Linen section sitting on a Harvest Paper page reads as one level higher) and typographic weight (heavy Playfair over lighter Inter reads as foreground over background). Neither mechanism requires manufactured depth.

The flatness is not minimal-by-default laziness — it is a principled position. Shadows would introduce a theatrical quality inconsistent with "The Honest Clearing." Real clearings don't have drop shadows.

**The No-Shadow Rule.** No `box-shadow` on any surface at any state. If you need to signal elevation, change the background from Harvest Paper to Pale Linen. If you need to signal interaction, use `transform: translateY(-1px)`. Never a shadow.

## 5. Components

### Buttons
The primary button is the single call-to-action on the page. It should feel like pressing something real — a physical object — not a pixel changing state.

- **Shape:** Gently rounded (6px radius). Rounded enough to avoid harshness, angular enough to avoid playfulness.
- **Primary:** Old Growth background (#1B3A28), Harvest Paper text (#E8E4DA), 12px/24px padding, Inter 500 at 0.875rem.
- **Hover:** `translateY(-1px)` — lifts 1px toward the user, opacity drops to ~92%. No color change, no scale, no glow. The motion is physical, not performative.
- **Focus (keyboard):** 2px Old Growth outline, 3px offset. Visible and on-brand.
- **Active:** returns to `translateY(0)`, opacity 85%.

### Navigation
- Sticky top bar, Harvest Paper background. No border, no shadow — it merges with the page below it.
- Links in Inter label size (0.875rem), Old Growth at 60% opacity at rest, 100% on hover. `transition-colors` only.
- **Signature behavior:** The logo transitions between "a little more obvious." at rest and "almo." on scroll past 60px. The container width animates via CSS `width` transition (0.5s ease); the two text values cross-fade by opacity. The brand name is the interaction — it earns its space before contracting.

### Service Strip
- Three equal columns divided by 1px Soft Understory borders at 20% opacity. Not cards: no background, no radius, no shadow.
- Each column: centered icon (Old Growth 60% opacity, 36px) + Inter label (600, 0.875rem, tracking-wide) + Inter descriptor (0.75rem, Old Growth 50%).
- This is a list of capabilities, not a feature grid. The divider is structural, not decorative.

## 6. Do's and Don'ts

### Do:
- **Do** use Old Growth (#1B3A28) for all primary text, interactive elements, and foreground intent. One dark color carries everything.
- **Do** set body copy at 1rem / 1.625 leading, capped at 70ch. Wider than that, the line length is working against the reader.
- **Do** use Playfair Display for every heading level. Inter never appears at headline scale.
- **Do** express depth through background tints (Pale Linen on Harvest Paper), never through `box-shadow`.
- **Do** let the copy lead. The design's job is to clear the stage so the text can earn the room.
- **Do** respond to hover with `translateY(-1px)` — quiet, physical, not theatrical.

### Don't:
- **Don't** use dark backgrounds with neon or purple gradients. That is the generic AI SaaS aesthetic this brand explicitly rejects.
- **Don't** use navy, formal stock photography, or enterprise-style copy. Corporate consulting is an anti-reference, not a starting point.
- **Don't** use hero metrics, gradient text, or identical 3-column icon grids with icon + heading + blurb. These are SaaS landing page clichés, prohibited by name.
- **Don't** add `box-shadow` to any surface at any state. The No-Shadow Rule is absolute.
- **Don't** use `background-clip: text` with a gradient. Gradient text is prohibited regardless of hue.
- **Don't** add a colored `border-left` or `border-right` stripe greater than 1px as a decorative accent.
- **Don't** use #000000 or #FFFFFF anywhere. Every dark and every light must carry the warm green-yellow tint.
- **Don't** introduce a new color without the Earthen Palette test: does this exist in a forest clearing?
