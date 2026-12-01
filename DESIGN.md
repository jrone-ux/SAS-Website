# SAS Website Design Guidelines

**Strategic Assistant Staffing (SAS): black, white and gold "glow glass"**
Version 1.1 · November 2026 (founders hero, nav without a box)

> **For Claude Code:** read this whole file before writing or changing any UI. It is the source of truth for colours, type, spacing, surfaces, glow, motion and components. Copy the tokens in §15 into `styles/tokens.css` and use the variables. Never hardcode a colour, shadow or easing that a token covers. Rules marked **MUST** / **NEVER** are not negotiable. When something isn't covered here, choose the quieter option and leave a `TODO(design):` comment.

---

## 1. The look in one paragraph

A calm, premium website on near-black. Surfaces are dark glass with thin white edges. Depth comes from **white light**: soft glows, a faint light beam, tiny drifting particles. **Gold appears only as an accent**, taken directly from the SAS logo: the logo itself, the main "Book a call" buttons, one headline phrase, icons and a single featured card. The page should read as *black and white first, gold second*. The signature detail is a thin orbit ring with a travelling point of white light, which echoes the swoosh in the logo.

### Design principles
1. **Black and white first, gold as the highlight.** If a screen looks "gold", remove gold until it doesn't.
2. **Light creates depth, not shadows.** Black backgrounds hide drop shadows, so use white glow and bright top edges instead.
3. **One focal point per screen.** Only one element per viewport gets the strongest glow, usually the primary call to action.
4. **Calm motion.** Everything moves slowly and with purpose. Nothing bounces, spins or scroll-jacks.
5. **Readable before beautiful.** Every text colour passes WCAG AA, and the effects never sit behind body copy.
6. **People over machines.** SAS sells trust in real assistants. Use real photos of people, never robot or "AI chip" imagery.

---

## 2. Colour

### 2.1 Brand gold (sampled from the logo)
The logo's gradient runs top to bottom: warm gold, then a bright highlight band, then deep bronze.

| Token | Hex | Use |
|---|---|---|
| `--gold-highlight` | `#FCDF5C` | Top of the button gradient, button borders, shimmer highlight |
| `--gold-500` | `#E8BC3F` | Primary gold, the middle of the gradients |
| `--gold-warm` | `#D5A037` | Top of the logo (reference only) |
| `--gold-amber` | `#C48E24` | Bottom of the button gradient, shimmer ends |
| `--gold-bronze` | `#A36F17` | Reference only |
| `--gold-deep` | `#6F4706` | Dark band in the featured card border, inner button shade |
| `--gold-text` | `#F2CD56` | Gold text and icons on black |
| `--on-gold` | `#2A1A02` | Text on any gold fill. **NEVER** put white text on gold (1.8:1, fails) |

### 2.2 Neutrals
| Token | Hex | Use |
|---|---|---|
| `--bg` | `#070707` | Page background |
| `--surface-1` | `#0A0A0A` | Card base (bottom of the gradient) |
| `--surface-2` | `#141414` | Card top (top of the gradient) |
| `--surface-3` | `#151515` | Featured card top |
| `--text-primary` | `#FFFFFF` | Headings |
| `--text-strong` | `#F5F5F7` | Ghost-button labels, emphasised copy |
| `--text-body` | `#C9C9CF` | Body copy, card text |
| `--text-nav` | `#D6D6DB` | Navigation links |
| `--text-featured` | `#E4E4E8` | Body copy inside the featured card |
| `--text-muted` | `#8E8E96` | Captions, metadata, legal. Minimum 13px |

### 2.3 White light (alphas)
| Token | Value | Use |
|---|---|---|
| `--white-02` | `rgba(255,255,255,.02)` | Bottom of glass fills |
| `--white-03` | `rgba(255,255,255,.03)` | Card inner glow, border mid-stop |
| `--white-06` | `rgba(255,255,255,.06)` | Page radial glow, CTA outer ring |
| `--white-07` | `rgba(255,255,255,.07)` | Top of the nav glass |
| `--white-09` | `rgba(255,255,255,.09)` | Top of the ghost-button glass |
| `--white-10` | `rgba(255,255,255,.10)` | Card top edge, icon-tile fill |
| `--white-12` | `rgba(255,255,255,.12)` | Nav border, orbit ring |
| `--white-14` | `rgba(255,255,255,.14)` | Inset top highlight |
| `--white-16` | `rgba(255,255,255,.16)` | Icon-tile border |
| `--white-18` | `rgba(255,255,255,.18)` | Ghost-button border, beam |
| `--white-22` | `rgba(255,255,255,.22)` | Subtle glow |
| `--white-28` | `rgba(255,255,255,.28)` | Card border bright stop |
| `--white-35` | `rgba(255,255,255,.35)` | Card hover ring |

### 2.4 Gold budget (MUST follow)
Gold is allowed **only** on:
- the logo and the "Strategic Assistant Staffing" wordmark in the nav
- primary buttons ("Book a call"), which use the metallic gradient
- **one** headline phrase per viewport, with the shimmer gradient text
- icons (stroke colour `--gold-text`)
- the border of **one** featured card per section
- the focus-visible state on gold buttons (optional)

**NEVER** use gold for glows, particles, light beams, section backgrounds, large fills, body text, borders on ordinary cards, or more than one headline phrase per viewport. **All glows are white.**

### 2.5 Contrast (checked, WCAG 2.2)
| Text | Background | Ratio | Passes |
|---|---|---|---|
| `#FFFFFF` | `#070707` | 20.1:1 | AAA |
| `#C9C9CF` body | `#070707` / `#141414` | 12.2 / 11.2:1 | AAA |
| `#D6D6DB` nav | `#070707` | 13.9:1 | AAA |
| `#F2CD56` gold text | `#070707` / `#141414` | 13.1 / 12.0:1 | AAA |
| `#8E8E96` muted | `#070707` | 6.2:1 | AA |
| `#2A1A02` on gold | `#FCDF5C` / `#E8BC3F` / `#C48E24` | 12.7 / 9.4 / 5.8:1 | AA at every stop |
| `#FFFFFF` on gold | `#E8BC3F` | 1.8:1 | **Fails, never use** |

---

## 3. Typography

**Fonts:** Sora for display and headings (geometric, confident) and Inter for everything else. Self-host both as woff2 (§13). Fallback stack: `system-ui, -apple-system, "Segoe UI", sans-serif`.

| Role | Font / weight | Size | Line height | Tracking |
|---|---|---|---|---|
| Hero title (homepage H1, uppercase) | Sora 600 | `clamp(2rem, 4.4vw, 3.5rem)` | 1.1 | 0.02em |
| Hero tagline | Sora 500 | `clamp(1.25rem, 2.2vw, 1.65rem)` | 1.3 | -0.01em |
| Display (H1 on other pages) | Sora 600 | `clamp(2.6rem, 6vw, 4.75rem)` | 1.05 | -0.035em |
| Section title (H2) | Sora 600 | `clamp(2rem, 4vw, 3rem)` | 1.1 | -0.03em |
| Card title (H3) | Sora 600 | 21px (1.3125rem) | 1.3 | -0.01em |
| Lead | Inter 400 | 18px | 1.6 | 0 |
| Body | Inter 400 | 16px | 1.6 | 0 |
| Card body | Inter 400 | 15px | 1.6 | 0 |
| Nav / small | Inter 400 | 15px | 1.4 | 0 |
| Button | Inter 600 | 16px (15px in the nav) | 1 | 0 |
| Wordmark / overline | Sora 500 | 13–14px | 1.2 | 0.06em |
| Caption | Inter 400 | 13px | 1.5 | 0 |

**Rules**
- Headings use sentence case ("Hand off the busywork."). Only overlines may be uppercase.
- Keep text measure to **≤ 60ch** for body and **≤ 560px** for hero lead copy.
- The gold shimmer text (§7.9) goes on **one short phrase** (2–4 words) per viewport, never a whole heading or paragraph.
- **NEVER** set body text below 15px, or any text below 13px.

---

## 4. Layout and spacing

- **Container:** `max-width: 1160px; margin-inline: auto; padding-inline: 24px` (16px below 480px).
- **Spacing scale (px):** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120. Use the tokens `--space-1` to `--space-13`.
- **Section rhythm:** 120px between major sections on desktop, 80px on tablet and 64px on mobile.
- **Card grid:** `grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 22px`. This gives three columns on desktop, two on tablet and one on mobile.
- **Hero:** centred, 72px top padding below the nav. Order: logo mark → H1 → lead → CTAs. 36px from logo to H1, 24px from H1 to lead, 40px from lead to CTAs.

### Radius
| Token | Value | Use |
|---|---|---|
| `--radius-pill` | 999px | Nav bar, buttons, chips |
| `--radius-card` | 24px | Cards (inner surface 23px) |
| `--radius-tile` | 16px | Icon tiles |
| `--radius-media` | 20px | Photos and video |

### Breakpoints
| Name | Min width | Changes |
|---|---|---|
| base | 0 | Single column, nav collapses to a menu button, 16px gutters |
| `sm` | 480px | 24px gutters |
| `md` | 768px | Two-column cards |
| `lg` | 1024px | Full nav links visible, three-column cards |
| `xl` | 1280px | Container fixed at 1160px |

---

## 5. Surfaces: the glass recipe

Every glass surface stacks the same layers. Learn this once:

1. **Fill:** a vertical white-alpha gradient (brighter at the top) or an opaque dark gradient for cards.
2. **Edge:** a 1px white border that is brighter on the top-left, or a 1px gradient-border wrapper.
3. **Inset highlight:** `inset 0 1px 0 var(--white-14)`, which makes the top edge catch the light.
4. **Glow (optional):** a white outer glow at one of the levels in §6.
5. **Something behind it:** blur only reads as glass if there is light behind it (the beam, particles or radial glow). On flat black, skip `backdrop-filter`.

### 5.1 Glass sheet (mobile menu and dropdowns)
The desktop nav has **no box** (§7.1). This glass recipe is only for the mobile menu sheet and the dropdown panels:
```css
background: linear-gradient(180deg, rgba(20,20,20,.92), rgba(10,10,10,.92));
border: 1px solid var(--white-12);
border-radius: 20px;
box-shadow: inset 0 1px 0 var(--white-14), 0 20px 50px -12px rgba(0,0,0,.8);
backdrop-filter: blur(18px) saturate(140%);
-webkit-backdrop-filter: blur(18px) saturate(140%);
```

### 5.2 Card (standard)
Use a gradient-border wrapper (1px padding) around an opaque inner surface:
```css
.card        { position: relative; padding: 1px; border-radius: 24px;
               background: linear-gradient(160deg, var(--white-28), var(--white-03) 45%, var(--white-10)); }
.card__inner { position: relative; overflow: hidden; height: 100%; padding: 30px; border-radius: 23px;
               background: linear-gradient(180deg, var(--surface-2), var(--surface-1));
               box-shadow: inset 0 1px 0 var(--white-10), inset 0 0 40px var(--white-03); }
```

### 5.3 Featured card (one per section, MUST NOT repeat)
This is the same structure, but with the metallic gold border:
```css
.card--featured        { background: linear-gradient(140deg, #FCDF5C 0%, #E8BC3F 30%, #6F4706 55%, #DEAB35 80%, #FCDF5C 100%);
                         box-shadow: 0 30px 70px -24px rgba(255,255,255,.12); }
.card--featured .card__inner {
  background: radial-gradient(circle at 25% 0%, rgba(255,255,255,.08), transparent 60%),
              linear-gradient(180deg, var(--surface-3), var(--surface-1));
  box-shadow: inset 0 1px 0 rgba(255,255,255,.18), inset 0 0 50px rgba(255,255,255,.04); }
```
The featured card's H3 is `--gold-text`, its body is `--text-featured`, and its icon tile is metallic gold (§7.5).

---

## 6. The glow system (white only)

| Level | Token | Value | Where |
|---|---|---|---|
| 0: none | none | none | Default for most things |
| 1: subtle | `--glow-1` | `0 8px 24px -6px rgba(255,255,255,.22)` | Nav button, icon tiles |
| 2: focal | `--glow-2` | `0 0 0 4px var(--white-06), 0 12px 32px -8px rgba(255,255,255,.25), 0 0 60px -14px rgba(255,255,255,.4)` | The one primary CTA per viewport |
| Hover ring | `--glow-hover` | `0 0 0 1px var(--white-35), 0 0 50px -6px rgba(255,255,255,.18)` | Card hover halo (fades in) |
| Logo | `--glow-logo` | `drop-shadow(0 0 22px rgba(255,255,255,.22)) drop-shadow(0 14px 24px rgba(0,0,0,.6))` | Hero logo only |
| Floor | n/a | `radial-gradient(closest-side, rgba(255,255,255,.20), transparent)` + `blur(12px)` | Pool of light under the hero CTAs |

**Rules**
- **MUST:** at most **one** level-2 glow per viewport.
- **MUST:** glows are white. **NEVER** use gold or coloured glows.
- **NEVER** put a glow behind body text or across a paragraph.
- Hover glows fade in over 450ms. They are never always on.

---

## 7. Components

### 7.1 Navigation (no box)
- **No container, border, background or blur.** The logo, links and button sit straight on the page background, inside the 1160px container, 24px from the top, `padding: 8px 0`, `display:flex; justify-content:space-between; align-items:center`.
- **Left:** logo (46px tall) plus the wordmark "Strategic Assistant Staffing" (Sora 500, 14px, 0.06em, `--gold-text`), 12px gap. Hide the wordmark below 480px.
- **Centre:** Roles ▾ · How It Works · Why SAS ▾ · Clients · About ▾, in Inter 15px `--text-nav`, 30px gap. ▾ is a 12px outline chevron, 6px after the label. Hover turns links `#FFFFFF`; the current page link is `#FFFFFF` with `aria-current="page"`.
- **Dropdowns:** Roles (Sales & Business Development, Executive Assistant, Marketing & Social Media, Customer Service, Bookkeeping, All roles), Why SAS (Why SAS, Why Filipino Virtual Assistants), About (Our Story, Careers, Blog). Each trigger is a `<button aria-expanded>`; the panel uses the glass sheet (§5.1) and opens on click and keyboard, closes on Escape and outside click.
- **Right:** the small primary button "Book a call" (§7.2 `--sm`). There is no "Log in" link.
- **Below 1024px:** links collapse into a 44×44px menu button (`aria-label="Open menu"`, `aria-expanded`) with a thin `--white-16` ring and no fill. It opens a full-width glass sheet (§5.1) with links at 18px and 56px row height. "Book a call" stays visible beside the menu button.
- **Sticky (optional):** if the nav sticks on scroll, fade in a `rgba(7,7,7,.7)` background with `backdrop-filter: blur(12px)` only after the page scrolls 40px. At the top of the page it stays boxless.

### 7.2 Primary button (metallic gold)
```css
.btn-primary {
  position: relative; overflow: hidden; display: inline-flex; align-items: center; justify-content: center;
  min-height: 52px; padding: 0 30px; border-radius: 999px; border: 1px solid var(--gold-highlight);
  background: linear-gradient(180deg, #FCDF5C 0%, #E8BC3F 50%, #C48E24 100%);
  color: var(--on-gold); font: 600 16px/1 var(--font-body);
  box-shadow: inset 0 1px 0 rgba(255,250,230,.85), inset 0 -8px 16px rgba(111,71,6,.45), var(--glow-2);
  transition: transform var(--dur-base) var(--ease-out), filter var(--dur-base) var(--ease-out);
}
.btn-primary:hover  { transform: translateY(-2px); filter: brightness(1.08); }
.btn-primary:active { transform: translateY(0); filter: brightness(.96); }
.btn-primary--sm    { min-height: 44px; padding: 0 22px; font-size: 15px;
                      box-shadow: inset 0 1px 0 rgba(255,250,230,.8), inset 0 -5px 12px rgba(111,71,6,.45), var(--glow-1); }
```
- Labels are verb first, 1–3 words: "Book a call", "Get started", "See pricing".
- Hover adds the light sheen sweep (§9).
- Use one primary button per viewport. Siblings use the ghost button.

### 7.3 Ghost button (glass)
```css
.btn-ghost {
  position: relative; overflow: hidden; display: inline-flex; align-items: center;
  min-height: 52px; padding: 0 28px; border-radius: 999px; border: 1px solid var(--white-18);
  background: linear-gradient(180deg, var(--white-09), var(--white-02));
  color: var(--text-strong); font: 500 16px/1 var(--font-body);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.2);
  backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
}
```

### 7.4 Text link
`--text-nav` turns `#FFFFFF` on hover. Body-copy links are underlined with a 1px underline at 0.2em offset. **Never** make links gold.

### 7.5 Icon tile
- 52×52px with `--radius-tile` and a 24px icon centred inside.
- **Standard:** `background: linear-gradient(145deg, var(--white-10), var(--white-02)); border: 1px solid var(--white-16); box-shadow: inset 0 1px 0 rgba(255,255,255,.22), 0 10px 26px -8px rgba(255,255,255,.12); color: var(--gold-text)`.
- **Featured:** uses the metallic button gradient, `border: 1px solid #FCDF5C`, and an icon in `--on-gold`.
- **Icons:** outline style, 24px, stroke 1.6 (1.8 on gold), round caps and joins. Use Lucide or Tabler outline. **Never** use filled icons, emoji or 3D icons.

### 7.6 Service card
Card (§5.2) → icon tile → H3 (24px gap) → body (10px gap). Optional "Learn more →" text link at the bottom (20px gap).
**Hover:** lift `translateY(-8px)`, fade in the hover ring and run one sheen sweep. Make the whole card clickable only if it links somewhere: wrap it in an `<a>`, not a `div` with an onClick.

### 7.7 Hero (founders)
The homepage hero leads with the four SAS co-founders. Everything is centred. Order, top to bottom:

1. **Atmosphere:** light beam from the top right and particles (§8).
2. **Founders photo:** the transparent cut-out `sas-founders` image (1128×673 source; ask SAS for a 2× original), `width:100%; max-width:1040px`, 28px below the nav. Behind it, a 960×560px `radial-gradient(closest-side, rgba(255,255,255,.11), transparent)` centred at 44% of the photo height. The bottom fades into the page with a mask: `mask-image: linear-gradient(to bottom, #000 50%, transparent 93%)` (plus `-webkit-mask-image`).
3. **Logo over the fade:** the SAS logo, 104px tall, pulled up onto the photo with `margin-top: -176px` so it sits across the founders' crossed arms. Behind it, a 320×220px `radial-gradient(closest-side, rgba(7,7,7,.75), transparent)` keeps it readable. `--glow-logo` drop-shadow, gentle bob (§9), and the small orbit ring (§7.8) around it.
4. **H1:** "Strategic Assistant Staffing", written in normal case and set uppercase with CSS: Sora 600, `clamp(2rem, 4.4vw, 3.5rem)`, line-height 1.1, letter-spacing .02em, white, 30px below the logo.
5. **Tagline:** "Scale your business without *scaling your stress.*", Sora 500, `clamp(1.25rem, 2.2vw, 1.65rem)`, white, with the gold shimmer (§7.9) on the last three words; 14px below the H1.
6. **Lead:** "A skilled Filipino Virtual Assistant trained in your systems, plus a dedicated Account Manager who keeps the work on track." Inter 18px, line-height 1.6, `--text-body`, max-width 620px, 16px below.
7. **CTAs:** primary "Book a call" (to /contact, `--glow-2`) and ghost "See how it works →" (to /how-it-works), 14px gap, 36px below, with the floor glow (§6) beneath them.

**Responsive:** below 768px the logo is 72px with `margin-top: -110px` and the orbit ring scales to 300px wide; below 480px the CTAs stack full-width (max 360px) and the photo may crop its outer edges with `object-fit: cover` at a 4:3 box so faces stay large.
**Performance:** the founders photo is the Largest Contentful Paint element. Load it eagerly with `fetchpriority="high"`, give it width and height, and **never** start it at opacity 0. Only the logo and text may use the rise entrance.
**Alt text:** "The four co-founders of Strategic Assistant Staffing in black SAS polo shirts" until SAS confirms their names, left to right.

### 7.8 Orbit ring (signature element)
A thin white ellipse with a travelling point of light, echoing the swoosh in the logo. It is decorative only, so it MUST have `aria-hidden="true"`, and it MUST NOT cross body text.

**Small ring (hero logo):** centred on the hero logo, slightly below its middle.
```html
<svg class="orbit orbit--logo" aria-hidden="true" viewBox="0 0 420 120">
  <ellipse cx="210" cy="60" rx="200" ry="34" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="1"/>
  <ellipse class="orbit__comet" cx="210" cy="60" rx="200" ry="34" fill="none"
           stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-dasharray="90 741"/>
</svg>
```
```css
.orbit--logo { position: absolute; top: 50%; left: 50%; width: 420px; height: auto;
               transform: translate(-50%, -38%) rotate(-6deg); filter: drop-shadow(0 0 5px rgba(255,255,255,.85));
               pointer-events: none; overflow: visible; }
.orbit--logo .orbit__comet { animation: orbit-logo 9s linear infinite; }
@keyframes orbit-logo { to { stroke-dashoffset: -831; } } /* = this ellipse's circumference */
```

**Wide ring (final call-to-action band only):** wraps that band's heading, flat (ry 75 in a 1000×300 viewBox).
```html
<svg class="orbit" aria-hidden="true" viewBox="0 0 1000 300">
  <ellipse cx="500" cy="150" rx="480" ry="75" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="1"/>
  <ellipse class="orbit__comet" cx="500" cy="150" rx="480" ry="75" fill="none"
           stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-dasharray="220 1764"/>
</svg>
```
```css
/* top: position the ellipse's centre on the final call-to-action heading's vertical centre */
.orbit { position: absolute; top: 160px; left: 50%; width: 1000px; max-width: 120%;
         transform: translateX(-50%) rotate(-6deg); filter: drop-shadow(0 0 6px rgba(255,255,255,.85));
         pointer-events: none; overflow: visible; }
.orbit__comet { animation: orbit 9s linear infinite; }
@keyframes orbit { to { stroke-dashoffset: -1984; } } /* = ellipse circumference */
```

### 7.9 Gold shimmer text
```css
.gold-text {
  background-image: linear-gradient(90deg, #C48E24 0%, #FCDF5C 25%, #E8BC3F 50%, #FCDF5C 75%, #C48E24 100%);
  background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: shine 6s linear infinite;
}
@keyframes shine { to { background-position: 200% 50%; } }
```

### 7.10 Section heading block
Optional overline (Sora 500, 13px, 0.08em, uppercase, `--gold-text`) → H2 (white) → lead (`--text-body`, max 600px). Centre it for feature sections and left-align it for content-heavy sections. Allow 48–64px from the heading block to the content.

### 7.11 Testimonial card
A standard card containing a quote (Inter 18px, `#FFFFFF`, line height 1.6), then the person's photo (48px circle, 1px `--white-16` ring), name (Inter 600, 15px) and role (`--text-muted`). **NEVER** use invented quotes. Use real client quotes only, or `[CLIENT QUOTE: CONFIRM]` placeholders.

### 7.12 FAQ / accordion
Use rows, not cards: a 1px `--white-10` divider between rows, a question in Inter 500 18px, and a 44px chevron button. Open rows reveal the answer with a height and opacity transition over 400ms. Use `<details>`/`<summary>` or proper `aria-expanded`.

### 7.13 Footer
Plain `--bg`, with a 1px `--white-10` top border and 64px padding. Include the logo at 36px, link columns (Inter 15px `--text-nav`, column titles in Sora 500 14px white), and a legal line in `--text-muted` 13px. No glows, beams or gold except the logo.

### 7.14 Forms (contact / booking)
- **Inputs:** 52px tall, 14px radius, `background: var(--white-03)`, `border: 1px solid var(--white-16)`, white text, `--text-muted` placeholder.
- **Focus:** border `rgba(255,255,255,.6)` plus `--focus-ring`.
- **Labels:** always visible above the field (Inter 500 14px `--text-strong`). **Never** rely on a placeholder alone.
- **Errors:** text `#FF8A80` (passes on black) below the field, with `aria-describedby`.

---

## 8. Atmosphere (backgrounds)

| Element | Spec | Limits |
|---|---|---|
| Light beam | Two rotated (34°) strips from the top right. A soft beam 260px wide, `rgba(255,255,255,.18)` mid-stop, `blur(36px)`. A bright core 34px wide, `rgba(255,255,255,.65)`, `blur(10px)`. Opacity pulses .45 → 1 over 7s | Hero and final CTA only |
| Radial glow | 1100×760px, `radial-gradient(closest-side, rgba(255,255,255,.06), transparent)`, centred behind the hero | One per section, max |
| Particles | 2–3px white dots with `box-shadow: 0 0 6px 1px rgba(255,255,255,.75)` that twinkle 5–9s with random negative delays | ≤ 16 per section, hero and final CTA only |
| Plain sections | Just `--bg`. Most sections should have no atmosphere at all | n/a |

**NEVER** use coloured gradient washes, mesh gradients, noise textures, gold light, or a canvas or WebGL particle system.

---

## 9. Motion

### Tokens
| Token | Value |
|---|---|
| `--ease-out` | `cubic-bezier(.2,.7,.2,1)` |
| `--dur-fast` | 200ms (colour changes) |
| `--dur-base` | 400ms (hover lift, button) |
| `--dur-halo` | 450ms (glow fade-in) |
| `--dur-enter` | 1000ms (scroll entrance) |
| `--stagger` | 120ms between siblings |

### Catalogue
| Motion | Spec |
|---|---|
| Entrance "rise" | From `opacity:0; transform: translateY(28px); filter: blur(8px)` to none, over 1000ms with `--ease-out`. Triggered once when 20% of the element is visible (IntersectionObserver). Stagger siblings by 120ms |
| Hero heading | **Transform only** (`translateY(16px)` → 0, 700ms). Never start the H1 at opacity 0, because that delays Largest Contentful Paint |
| Founders photo | **No entrance animation.** It is the Largest Contentful Paint element, so it renders immediately |
| Card hover | `translateY(-8px)` over 400ms, hover ring fades in over 450ms, one sheen sweep |
| Button hover | `translateY(-2px)` with `brightness(1.08)`, plus one sheen sweep |
| Sheen sweep | A 35–40% wide skewed (-20°) white gradient strip, `translateX(-150%)` → `translateX(350%)` over 1.2s. Runs once per hover |
| Orbit comet | `stroke-dashoffset` 0 → -1984 (the ellipse's circumference), 9s linear, infinite |
| Logo bob | `translateY(0)` → `translateY(-8px)` → 0, 6s ease-in-out, infinite |
| Gold shimmer | `background-position` 0% → 200%, 6s linear, infinite |
| Floor glow | Opacity .6 → 1 and scale 1 → 1.08, 5s ease-in-out, infinite |
| Twinkle | Opacity .15 → 1 → .15 with a 12px drift up, 5–9s |

### Rules
- **MUST:** animate only `transform`, `opacity` and (on small elements) `filter`. **NEVER** animate `width`, `height`, `top`, `left` or `box-shadow` on large elements.
- **MUST:** progressive enhancement. Content is visible without JavaScript. Only add the "before" state of an entrance when `html.js` is set.
- **MUST:** honour `prefers-reduced-motion: reduce`. Turn off all ambient loops and entrances, and keep instant state changes.
- **NEVER** use scroll-jacking, parallax that moves text, auto-playing carousels, or bounce/elastic easing.
- Pause ambient loops when they are off-screen (IntersectionObserver toggles `animation-play-state`).

---

## 10. Imagery

- Use real photos of SAS people (assistants, team, founders) working: candid, warm and in focus. **NEVER** use stock handshakes, robots, glowing brains or circuit-board "AI" imagery.
- **Treatment:** slightly dark grade, natural skin tones, soft white rim light where possible. Use `--radius-media` (20px) and a 1px `--white-10` border.
- **Formats:** AVIF with a WebP fallback, responsive `srcset`, `loading="lazy"` below the fold, explicit `width`/`height`.
- Every meaningful image needs descriptive `alt`. Decorative images use `alt=""`.

---

## 11. Logo usage

- **File:** `sas-logo.png` (transparent). **Ask the brand owner for an SVG** and switch to it as soon as it exists.
- **Sizes:** nav 46px tall (minimum 32px), hero 104px (72px below 768px), footer 36px.
- **Clear space:** at least 25% of the logo's height on all sides.
- **Backgrounds:** black or near-black. On white, use it without glow.
- **NEVER** recolour, stretch, rotate, add outlines or put the logo over busy imagery or the light beam's bright core.
- `alt="SAS"` in the nav. Use `alt=""` for decorative repeats (such as the hero mark, when the H1 already names the company or a visible wordmark is present).

---

## 12. Accessibility (MUST)

- Text contrast follows §2.5. Any new colour pair MUST reach 4.5:1 (or 3:1 for text ≥ 24px).
- **Focus:** `:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 3px; }` on every interactive element. **NEVER** use `outline: none` without a replacement.
- Touch targets are at least 44×44px.
- Use real semantics: `<nav>`, `<header>`, `<main>`, `<section aria-labelledby>`, `<button>` for actions, `<a href>` for navigation. **NEVER** put click handlers on a `div` or `span`.
- Every decorative element (beam, particles, orbit, glows, sheen) gets `aria-hidden="true"` and `pointer-events: none`.
- Add a skip link ("Skip to content") as the first focusable element.
- `lang="en"` on `<html>`.
- Reduced motion is respected (§9).

---

## 13. Performance (MUST)

- `backdrop-filter` goes on **at most 6 elements per viewport**, and only where something moves or glows behind them. Cards use opaque gradients and need no blur.
- Particles are CSS-only, ≤ 16 per section. No canvas or WebGL.
- **Fonts:** self-host woff2 with the Latin subset. Preload Sora 600 and Inter 400 and use `font-display: swap`.
- Keep large blurred decorations (beam, radial glow) as static layers. Animate only their opacity.
- **Budgets:** LCP < 2.5s on 4G mid-range Android, CLS < 0.05, total JS < 100KB gzipped on the home page.
- Logo: an SVG when available, otherwise a PNG ≤ 40KB at 2× display size.

---

## 14. Voice and copy on the page

- Calm, plain and confident. Talk to busy business owners. Use short sentences.
- Headlines: one idea, sentence case, ≤ 8 words. CTAs: verb first, 1–3 words.
- **NEVER** invent statistics, client names, logos or testimonials. Use clearly marked placeholders such as `[STAT: CONFIRM]`.
- Current placeholder copy (to be confirmed by SAS): the headline "Hand off the busywork. Keep the growth." and the services Executive and admin assistants, **Bookkeeping** (confirmed), and Customer support.

---

## 15. Starter code

### 15.1 `styles/tokens.css`
```css
:root {
  /* Gold (from logo) */
  --gold-highlight: #FCDF5C;
  --gold-500: #E8BC3F;
  --gold-warm: #D5A037;
  --gold-amber: #C48E24;
  --gold-bronze: #A36F17;
  --gold-deep: #6F4706;
  --gold-text: #F2CD56;
  --on-gold: #2A1A02;
  --gold-metal: linear-gradient(180deg, #FCDF5C 0%, #E8BC3F 50%, #C48E24 100%);
  --gold-border: linear-gradient(140deg, #FCDF5C 0%, #E8BC3F 30%, #6F4706 55%, #DEAB35 80%, #FCDF5C 100%);
  --gold-shimmer: linear-gradient(90deg, #C48E24 0%, #FCDF5C 25%, #E8BC3F 50%, #FCDF5C 75%, #C48E24 100%);

  /* Neutrals */
  --bg: #070707;
  --surface-1: #0A0A0A;
  --surface-2: #141414;
  --surface-3: #151515;
  --text-primary: #FFFFFF;
  --text-strong: #F5F5F7;
  --text-body: #C9C9CF;
  --text-nav: #D6D6DB;
  --text-featured: #E4E4E8;
  --text-muted: #8E8E96;
  --text-error: #FF8A80;

  /* White light */
  --white-02: rgba(255,255,255,.02);
  --white-03: rgba(255,255,255,.03);
  --white-06: rgba(255,255,255,.06);
  --white-07: rgba(255,255,255,.07);
  --white-09: rgba(255,255,255,.09);
  --white-10: rgba(255,255,255,.10);
  --white-12: rgba(255,255,255,.12);
  --white-14: rgba(255,255,255,.14);
  --white-16: rgba(255,255,255,.16);
  --white-18: rgba(255,255,255,.18);
  --white-22: rgba(255,255,255,.22);
  --white-28: rgba(255,255,255,.28);
  --white-35: rgba(255,255,255,.35);

  /* Glow (white only) */
  --glow-1: 0 8px 24px -6px rgba(255,255,255,.22);
  --glow-2: 0 0 0 4px rgba(255,255,255,.06), 0 12px 32px -8px rgba(255,255,255,.25), 0 0 60px -14px rgba(255,255,255,.4);
  --glow-hover: 0 0 0 1px rgba(255,255,255,.35), 0 0 50px -6px rgba(255,255,255,.18);
  --inset-top: inset 0 1px 0 rgba(255,255,255,.14);
  --focus-ring: 0 0 0 2px var(--bg), 0 0 0 4px #FFFFFF;

  /* Type */
  --font-display: "Sora", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-body: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  --fs-display: clamp(2.6rem, 6vw, 4.75rem);
  --fs-h2: clamp(2rem, 4vw, 3rem);
  --fs-h3: 1.3125rem;
  --fs-lead: 1.125rem;
  --fs-body: 1rem;
  --fs-card: .9375rem;
  --fs-small: .875rem;
  --fs-caption: .8125rem;

  /* Space (4 → 120) */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;  --space-5: 20px;
  --space-6: 24px; --space-7: 32px; --space-8: 40px; --space-9: 48px;  --space-10: 64px;
  --space-11: 80px; --space-12: 96px; --space-13: 120px;

  /* Radius */
  --radius-pill: 999px;
  --radius-card: 24px;
  --radius-tile: 16px;
  --radius-media: 20px;

  /* Motion */
  --ease-out: cubic-bezier(.2,.7,.2,1);
  --dur-fast: 200ms;
  --dur-base: 400ms;
  --dur-halo: 450ms;
  --dur-enter: 1000ms;
  --stagger: 120ms;

  /* Layout */
  --container: 1160px;
  --gutter: 24px;
}

html { background: var(--bg); color: var(--text-body); font-family: var(--font-body); }
h1, h2, h3 { font-family: var(--font-display); color: var(--text-primary); font-weight: 600; }
:focus-visible { outline: 2px solid #FFFFFF; outline-offset: 3px; }

/* Hover sheen (add <span class="sheen" aria-hidden="true"></span> inside buttons/cards) */
.sheen { position: absolute; inset: 0 auto 0 0; width: 38%; pointer-events: none;
         background: linear-gradient(90deg, transparent, rgba(255,255,255,.5), transparent);
         transform: translateX(-150%) skewX(-20deg); }
.card .sheen { background: linear-gradient(90deg, transparent, rgba(255,255,255,.08), transparent); }
:is(.btn-primary, .btn-ghost, .card):hover .sheen { animation: sweep 1.2s ease; }
@keyframes sweep { to { transform: translateX(350%) skewX(-20deg); } }

/* Card hover */
.card { transition: transform var(--dur-base) var(--ease-out); }
.card:hover { transform: translateY(-8px); }
.card::after { content: ""; position: absolute; inset: -1px; border-radius: var(--radius-card);
               box-shadow: var(--glow-hover); opacity: 0; transition: opacity var(--dur-halo); pointer-events: none; }
.card:hover::after { opacity: 1; }

/* Scroll entrance (only when JS is present) */
html.js .reveal { opacity: 0; transform: translateY(28px); filter: blur(8px); }
html.js .reveal.is-visible { opacity: 1; transform: none; filter: none;
  transition: opacity var(--dur-enter) var(--ease-out), transform var(--dur-enter) var(--ease-out), filter var(--dur-enter) var(--ease-out); }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  html.js .reveal { opacity: 1; transform: none; filter: none; }
}
```

### 15.2 Reveal script (tiny, no library)
```js
document.documentElement.classList.add('js');
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.style.transitionDelay = `${(Number(e.target.dataset.stagger) || 0) * 120}ms`;
    e.target.classList.add('is-visible');
    io.unobserve(e.target);
  });
}, { threshold: 0.2 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
```

### 15.3 Tailwind (only if the project uses Tailwind)
```js
// tailwind.config.js → theme.extend
colors: {
  bg: 'var(--bg)', surface: { 1: 'var(--surface-1)', 2: 'var(--surface-2)', 3: 'var(--surface-3)' },
  gold: { highlight: 'var(--gold-highlight)', 500: 'var(--gold-500)', amber: 'var(--gold-amber)', deep: 'var(--gold-deep)', text: 'var(--gold-text)', on: 'var(--on-gold)' },
  ink: { primary: 'var(--text-primary)', strong: 'var(--text-strong)', body: 'var(--text-body)', nav: 'var(--text-nav)', muted: 'var(--text-muted)' },
},
fontFamily: { display: 'var(--font-display)', body: 'var(--font-body)' },
borderRadius: { pill: 'var(--radius-pill)', card: 'var(--radius-card)', tile: 'var(--radius-tile)', media: 'var(--radius-media)' },
boxShadow: { 'glow-1': 'var(--glow-1)', 'glow-2': 'var(--glow-2)', 'glow-hover': 'var(--glow-hover)' },
transitionTimingFunction: { out: 'var(--ease-out)' },
maxWidth: { container: 'var(--container)' },
```

---

## 16. Home page blueprint

| # | Section | Contents | Atmosphere |
|---|---|---|---|
| 1 | Nav | §7.1, no box | None |
| 2 | Hero | Founders photo, logo with small orbit ring, H1 "Strategic Assistant Staffing", tagline with one gold phrase, lead, primary and ghost CTA (§7.7) | Beam, particles, radial glow, floor glow |
| 3 | Trust strip | Real client logos in monochrome white at 60% opacity, or `[CLIENT LOGOS: CONFIRM]` | None |
| 4 | The problem | Section heading, 2–3 short pain points as rows or small cards | None |
| 5 | Services | Section heading, card grid with one featured card | None |
| 6 | How it works | Three numbered steps (Sora numerals in `--gold-text`), joined by a thin `--white-12` line | None |
| 7 | Results / testimonials | Real quotes and real numbers only | None |
| 8 | Pricing teaser | 2–3 plan cards, one featured. Prices as `[PRICE: CONFIRM]` until provided | None |
| 9 | FAQ | Accordion rows (§7.12) | None |
| 10 | Final CTA | H2, one line, primary button, orbit ring repeat | Beam, particles, floor glow |
| 11 | Footer | §7.13 | None |

Atmosphere appears **only** in the hero and the final CTA. That restraint is what keeps the effect premium.

---

## 17. Do and don't

| Do | Don't |
|---|---|
| Keep gold to the logo, buttons, one phrase, icons and one featured card | Make glows, borders or backgrounds gold |
| Use white glow for depth | Use coloured or neon glows |
| Use one focal glow per viewport | Make every card and button glow at once |
| Use real photos of real people | Use robots, AI chips or stock handshakes |
| Use dark text on gold | Use white text on gold |
| Keep content visible without JS | Hide content until animation runs |
| Respect reduced motion | Add scroll-jacking or parallax text |
| Mark unknown facts `[CONFIRM]` | Invent stats, clients or quotes |

---

## 18. Definition of done (check before every PR)

- [ ] Only tokens from `tokens.css` are used. No stray hex values.
- [ ] Gold appears only where §2.4 allows it. All glows are white.
- [ ] At most one level-2 glow and one gold shimmer phrase per viewport.
- [ ] Every text pair passes the contrast check in §2.5.
- [ ] Every interactive element has a visible `:focus-visible` style and is at least 44×44px.
- [ ] Decorative layers are `aria-hidden="true"` and `pointer-events: none`.
- [ ] The page works and reads correctly with JavaScript disabled and with reduced motion on.
- [ ] At most 6 `backdrop-filter` elements per viewport, and particles ≤ 16 per section.
- [ ] Mobile (375px) is checked: nav collapses, cards stack, and nothing overflows horizontally.
- [ ] No invented copy, stats, logos or testimonials.

---

*Reference design: the "Black and gold with founders hero" artboard on the SAS design canvas, and reference/SAS-founders-hero.png.*
