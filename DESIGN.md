---
name: Ngọc Âm
description: Tử Vi, Phong Thủy hậu nhân Khâm Thiên Giám — a painting in ink on dó paper.
colors:
  ink: "#2b1f17"
  muted-ink: "#5a4738"
  dó-paper: "#ece2ce"
  raised-paper: "#f6efe2"
  walnut: "#6b4a2f"
  walnut-tint: "#e4d5bd"
  bronze: "#94733a"
  hairline: "rgba(107, 74, 47, 0.3)"
  scroll-rod: "#4a3526"
  lead-ink: "#4a392c"
  reign-ink: "#5a4332"
  label-gilt: "#73592d"
  pill-glow: "#c9a25a"
  lacquer: "#a13a2f"
  seal-vermilion: "#a8231f"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.006em"
  headline:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(26px, 1.2rem + 1.75vw, 44px)"
    fontWeight: 600
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(21px, 1.16rem + 0.6vw, 27px)"
    fontWeight: 600
  body:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  small:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
  caption:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
  label:
    fontFamily: "Be Vietnam Pro, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    letterSpacing: "0.2em"
  numerals:
    fontFamily: "Noto Serif Display, Georgia, serif"
    fontWeight: 300
rounded:
  hairline: "2px"
  sm: "3px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  touch: "44px"
  section: "clamp(80px, 11vw, 150px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.raised-paper}"
    rounded: "{rounded.sm}"
    padding: "0 26px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.walnut}"
    textColor: "{colors.raised-paper}"
  button-ghost:
    backgroundColor: "{colors.raised-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 26px"
    height: "52px"
  link-quiet:
    textColor: "{colors.walnut}"
    height: "44px"
  input-field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "0"
    padding: "10px 12px"
    height: "44px"
---

# Design System: Ngọc Âm

## Overview

**Creative North Star: "A painting in ink on dó paper"**

Every page is a sheet of warm dó paper with a Huế landscape washed onto it in ink, and the words are written onto the painting the way a scholar writes a colophon beside a scroll painting: left-aligned, unhurried, in a few deliberate voices. The paper is the background, the walnut-brown ink is the text, bronze is the thin gilt of a mount, and the painting carries the colour. Nothing glows, floats or competes; depth comes from the painting fading into the paper, not from shadows.

The register is quiet luxury for a lineage house: a client with a large budget should feel they have entered a study of the Nguyễn court's Khâm Thiên Giám, not a website. Space is generous, one idea occupies one screen, and boldness is spent in one place per page (on the home page, the three hanging scrolls). Motion is a single brush stroke at the opening, never a show.

There is one look only: light, paper and ink. There is no dark mode, by the owner's decision (2026-10-03).

**The imagery is kept, not replaced (owner's decision, 2026-10-03).** The owner finds the current paintings luxurious and wants them kept: warm golden-hour Huế and Vietnamese landscapes in a painterly, near-realistic ink-wash manner, with layered depth, mist and real architecture. New or remade images extend this world (sharper, a portrait version for phones, room left for the words); they do not change it. The pages follow one thread, the river: Xuyên (川) is the river, and each page is a moment of one day along the Sông Hương, from dawn on the home page to night in the footer.

**The Dunhuang character stays, in its own colours (owner's decision, 2026-10-03).** The Dunhuang-style motifs already in the artwork are part of Ngọc Âm's own character and are kept as they are, including their colours: the ribbon clouds and ruyi clouds (tường vân) in red, malachite and gold with the gilt sun in the header and footer paintings, the cloud corners of the chart tool's background, the lotus in the "spirit", goods and chart-centre paintings, and the print sheet's cloud border. They are not recoloured to bronze. Dunhuang figures (apsaras, Buddhas, bodhisattvas, cave murals) remain out.

**Key Characteristics:**
- Warm dó paper ground, walnut and ink text, bronze only as a hairline ornament.
- Two voices of type: Cormorant Garamond writes, Be Vietnam Pro informs.
- Left-aligned text over Huế landscape paintings that fade into the paper.
- Small 3px corners, hairline borders, almost no shadow.
- One orchestrated moment per page; everything else is still.

## Colors

A narrow, warm, low-saturation palette of paper, brown ink and one bronze, with colour itself left to the paintings.

### Primary
- **Walnut Ink** (#6b4a2f): links, hover state of the primary button, the ghost button's border, the active-page stroke in the header, focus outlines. The brand's "accent", used sparingly on words that can be acted on.

### Secondary
- **Mount Bronze** (#94733a): ornaments only: the hairline under the lineage line, the underline of quiet links, the bronze rule beside a master's view, the focus underline of card titles. Never a fill, never body text.

### Neutral
- **Ink** (#2b1f17): body text, headings, the primary button's fill, the footer.
- **Muted Ink** (#5a4738): secondary text, captions, placeholders, the privacy note (6.8:1 on paper).
- **Lead Ink** (#4a392c): the home opening's lead sentences, a step softer than body text.
- **Reign Ink** (#5a4332): the small spaced capitals of the reign line ("Vua Minh Mạng · triều Nguyễn").
- **Dó Paper** (#ece2ce): the page ground.
- **Raised Paper** (#f6efe2): surfaces lifted from the page: the header veil, cards, the bottom bar, the ghost button, the menu sheet.
- **Walnut Tint** (#e4d5bd): soft tints and pill grounds.
- **Hairline** (rgba(107, 74, 47, 0.3)): borders and dividers.
- **Scroll Rod** (#4a3526): the wooden rods of the hanging scrolls.
- **Label Gilt** (#73592d): a darker gilt brown for small group labels and key-word lists on the home pillar cards (passes 4.5:1 on paper, unlike bronze).
- **Pill Glow** (#c9a25a): the small lit dot on the dark booking pill and header button, and its soft pulse; it sits on ink, never on paper.
- **Seal Vermilion** (#a8231f): the ink of Ngọc Âm's seal (ấn triện Xuyên) in the "Khám Phá" button, and nothing else. It rises inside the seal as the page is read and fills it while the menu is open. Never a text colour, a fill or a decorative accent elsewhere.

### Semantic
- **Lacquer** (#a13a2f): form errors only. It is a warning colour, never a decorative accent.

### Named Rules
**The Painting Carries the Colour Rule.** The interface itself stays in paper, brown and bronze; any colour stronger than walnut comes from a painting or a portrait, never from a UI fill, gradient or badge.

**The Gilt Hairline Rule.** Bronze appears as lines a pixel or two thick, never as a filled area or as text.

## Typography

**Display Font:** Cormorant Garamond (with Georgia, serif), weights 500 and 600.
**Body Font:** Be Vietnam Pro (with system-ui, sans-serif), weights 400, 500 and 600.
**Numerals:** Noto Serif Display, for calendar and chart numerals. **Hán characters:** Noto Serif TC.
All load the Vietnamese subset from `public/fonts` (`src/app/fonts.css`), not from Google. (Playfair Display remains only in `/admin` and the chart tool's v1 parts.)

**Character:** Cormorant is the brush, high-contrast and literary, for everything that is "written" (names, lineage, scrolls, headings); Be Vietnam Pro is the clear modern hand for everything that is "read or done" (prose, buttons, labels, forms).

### Hierarchy
- **Display** (Cormorant 500, scrolls up to 78px, lineage line up to 64px, line-height ~1.1): the home opening only: the lineage line and the three scrolls "Hiểu Mình · Thuận Thế · Vững Bước".
- **Name** (Cormorant 600, clamp(34px … 56px)): a master's name, a page title.
- **Headline** (Cormorant 600, clamp(26px … 44px)): section titles; always smaller than the page title.
- **Title** (Cormorant 600, clamp(21px … 27px)): card and item titles.
- **Lead** (Be Vietnam Pro 400, 16px phone → 17–19px tablet → 16.5–22px wide, line-height 1.7): opening paragraphs, one sentence per line where the owner wrote it so.
- **Body** (Be Vietnam Pro 400, 16px phone / 17px from 1024px, line-height 1.7, ~68 characters per line): all reading text. Long articles at 18px.
- **Small** (Be Vietnam Pro 400, 15px): secondary lines: hints, notes, form labels, prices' small print, the footer's lists.
- **Caption** (Be Vietnam Pro 400, 14px): the smallest reading size: legal lines, chart labels on a phone, table headings. Nothing read goes below it.
- **Label** (Be Vietnam Pro 500, 13–20px, letter-spacing 0.2–0.26em, uppercase): only the reign line and a few group names where the label carries real information.

### Named Rules
**The Two Hands Rule.** Cormorant writes, Be Vietnam Pro informs; no third family enters the public site. One exception: the Hán characters engraved on the la bàn and the 24 sơn (Bản Đồ Tịnh Hoá, Kinh Dịch) use Noto Serif TC, because neither family has CJK glyphs; the engraved ring numerals there may go below Caption, as engraving, never as reading text.

**The 14px Floor Rule.** Nothing read is under 14px and reading text is never under 16px; reading sizes are whole pixels.

**The Glued Phrase Rule.** Vietnamese compound words and brand terms (Tử Vi, Phong Thuỷ, căn nguyên, Xuyên vấn…) never break across a line: glue them with a no-break space and break lines where the sense breaks.

## Layout

- **Page margin:** clamp(20px, 4vw, 48px) everywhere: header, sections, openings, footer and the phone's bottom bar share one axis. Content is capped near 1280px.
- **Alignment:** left-aligned text throughout, including the home opening; centred headlines are not used.
- **Openings:** full-viewport (100svh) painting with the text block anchored low on the left; on phones and tablets a paper gradient rises under the text so it reads over the painting. Each opening painting has two drawings in `public/images/nen/`: a wide 3840×2160 one for tablets and computers and an upright one for phones (under 640px), served through `Painting.tsx` as AVIF (WebP fallback) at quality 85, sized for how wide the painting is actually drawn when it covers the frame. On tablets the wide painting's focal point is shifted (97%) so the subject stays visible.
- **Rhythm:** one idea per screen; sections alternate between dó and raised paper; sections breathe with clamp(80px, 11vw, 150px) of vertical padding.
- **Breakpoints in use:** 480px (phone to large phone/tablet layout), 640px, 768px, 860px (header collapses to the menu), 1024px (desktop type and layout), 1180px and 1280px (header links drop away progressively). Range queries such as `(480px <= width < 1024px)` avoid fractional gaps.
- **Short screens:** sizes on the desktop opening are capped by viewport height (min(vw, vh)) so a 13-inch laptop keeps the booking button on the first screen.
- **Phone:** a fixed bottom bar ("Đặt Lịch Xuyên Vấn" + "Nhắn Zalo") appears once the opening's own buttons scroll away; it respects the safe-area inset.

## Elevation & Depth

The system is flat paper. Depth comes from the painting fading into the paper and from raised-paper surfaces with hairline borders, not from shadows. The few shadows are long, faint and warm-brown, used only where a surface genuinely floats.

### Shadow Vocabulary
- **Header settle** (`box-shadow: 0 10px 28px -22px rgba(43, 31, 23, 0.55)`): the header once the page scrolls under it.
- **Floating sheet** (`box-shadow: 0 18px 40px -24px rgba(43, 31, 23, 0.55)`): the open "Khám Phá" menu.
- **Tool card** (`box-shadow: 0 34px 60px -42px rgba(43, 31, 23, 0.5)`): the chart tool's form card.

### Named Rules
**The Paper Doesn't Float Rule.** Cards, sections and buttons sit on the paper; a shadow is allowed only for something that truly lies above the page (header, menu, tool card).

## Shapes

Small, quiet corners and thin lines. Buttons and inputs use a 3px radius (3px) or square corners; ornaments such as the scroll rods use 2–3px. The only round shape is the floating booking pill (999px). Borders are one-pixel hairlines in walnut at 30%. The recurring silhouette is the hanging scroll: a paper panel between two dark wooden rods that overhang it by 7px.

## Components

### Buttons
Restrained and solid, like a seal pressed once.
- **Shape:** gently squared (3px).
- **Primary:** ink fill with raised-paper text, 52px tall (50–58px on desktop, 54px on tablets), 26–40px side padding, Be Vietnam Pro 500, 15.5–17px. Hover and focus turn it walnut.
- **Ghost:** raised paper at 70% with a walnut hairline border and ink text; on hover/focus an ink wash spreads from the pointer (a circular clip-path, 550ms) and the text turns to paper.
- **Focus:** a 2px walnut outline, 3px offset, on every interactive element.
- **Pairing:** an opening carries at most two buttons: the booking action and one way to learn more.

### Quiet Links
- Walnut text with a bronze underline 6px below, at least 44px tall; the underline thickens on hover/focus. Used for secondary actions ("Đặt Lịch Xuyên Vấn Cùng Cô") instead of more buttons.

### Inputs / Fields
- **Style:** transparent ground, a walnut hairline at 30%, square corners, 44px minimum height, Be Vietnam Pro 16px on phones so iOS does not zoom.
- **Placeholder:** muted ink at full opacity.
- **Focus:** border turns gold with a 2px gold ring on keyboard focus.
- **Error:** lacquer border and a message next to the field saying what to fix; the submit button fills the form's width on phones.

### Navigation
- **Header:** fixed, 68px, a raised-paper veil (72%) over the header painting; the brand name in Cormorant 600; links in Be Vietnam Pro 500 15.5px with a short walnut brush stroke under the current or hovered word; a booking button at the right.
- **Below 1024px** the links collapse progressively into the "Khám Phá" menu (on phones "Menu"): a raised-paper sheet, hairline border, links in Cormorant 600 ~25px, anchored to the page margins on phones.
- **Footer:** the ink that stayed: the footer painting under a deep ink veil (#1f1712 at 88–94%) with light paper text and a pale-gold accent.

### The Seal Button (signature)
The "Khám Phá" / "Menu" button opens the full menu with Ngọc Âm's seal (ấn triện Xuyên: three strokes of 川 in a broken square frame; the left stroke's flame head on top and the right one's below are the âm and dương halves, the middle stroke with its spiral joins them). Masks live in `public/images/an-trien/` (frame, middle, âm, dương).
- **At rest:** ink brown like the menu text; Seal Vermilion rises from the bottom as the page scrolls (a scroll-driven timeline, no script).
- **Hover, keyboard focus, opening:** the frame and the middle stroke stay; the two halves tilt back into depth behind the middle stroke, darken while hidden, turn half a round and surface in each other's place (about 0.95s). Open, the whole seal is vermilion.
- **Reduced motion:** no turn; only the colour changes. Phones have no hover, so the turn plays on tap.
- It is the only seal on the site; it never replaces the logo (the "Trăng Xoắn" moon with its golden-ratio spiral stays the brand mark).

### Hanging Scrolls (signature)
Three short vertical panels of paper between dark rods, each holding one Cormorant phrase ("Hiểu Mình", "Thuận Thế", "Vững Bước"), set as a staircase that rises left to right on the home page. They are brushed in once on load (a 0.9s clip reveal, staggered 0.3/0.45/0.6s) and are the page's single bold element.

### Lineage Line (signature)
The lineage "Hậu nhân Khâm Thiên Giám" in Cormorant 500 over a bronze hairline, with the reign "Vua Minh Mạng · triều Nguyễn" beneath in small spaced capitals. Used in the home opening; its proportions (display line ≈ 78% of the scrolls, reign ≈ 37% of the line) are fixed.

## Do's and Don'ts

### Do:
- **Do** keep the page a light paper-and-ink sheet; colour comes from the paintings and portraits.
- **Do** align text left on the shared clamp(20px, 4vw, 48px) margin.
- **Do** use Cormorant for what is written and Be Vietnam Pro for what is read or done.
- **Do** keep every touch target at least 44×44px and text contrast at least 4.5:1, including captions over paintings.
- **Do** spend motion on one moment per page (the scrolls brushing in, a painting settling) and honour reduced motion; booking buttons and key text are visible immediately.
- **Do** use the logo only from the kit files in `public/images/logo/` (Logo Kit v1.2, "Trăng Xoắn"), untouched, with clear space of 1/4 of the moon's diameter around it. Horizontal lockup no narrower than 140px, symbol alone no smaller than 24px; reversed version on dark; the chart sheet uses the colour version; Than Mực single colour for stamps and engraving. No shadow, outline, recolouring or motion.
- **Do** show master portraits in natural colour.
- **Do** keep the current painting world (golden-hour, misty, painterly Huế landscapes) and its Dunhuang clouds, gilt sun and lotus in their own colours; extend it, page by page, as moments of one day along the river.
- **Do** give every important painting a landscape version (3840×2160) and its own portrait version for phones (1440×3120), with the words' area left open in the composition.

### Don't:
- **Don't** add a dark mode or dark-toned sections beyond the ink footer.
- **Don't** centre the main headings or the opening text.
- **Don't** use fortune-telling imagery (crystal balls, zodiac wheels as decoration, tarot, mystical purple, star-and-moon kitsch), dragons as a page's decoration (the print sheet's existing roof finial stays; one exception, owner 2026-11-04: Phong Thuỷ Là Tịnh's Bản Đồ Tịnh Hoá may carry a Nguyễn-style dragon hidden in clouds, faint bronze engraving on dó paper, `public/images/tinh-hoa/`), or Dunhuang figures (apsaras, Buddhas, bodhisattvas).
- **Don't** recolour or remove the Dunhuang clouds, gilt sun and lotus already in the paintings; they keep their own colours.
- **Don't** replace the painterly golden-hour landscapes with sparse line-engraving or generative "code art" backgrounds; new images extend the current paintings.
- **Don't** use SaaS or tech looks: gradient blobs, glassmorphism, neon, big rounded cards everywhere, bento grids, emoji.
- **Don't** put prices or long descriptions on the first screen or in the three pillar cards on the home page.
- **Don't** add pointer-following ripple effects or black-and-white portraits.
- **Don't** fade or slide every section in; no bouncing, spinning, zooming, confetti or cursor trails, and never animate the logo.
- **Don't** add a tracked uppercase eyebrow above every heading, an arrow after every link, or 01/02/03 markers on content that is not a sequence.
- **Don't** animate layout properties (padding, width, height); change colour or transform instead.
