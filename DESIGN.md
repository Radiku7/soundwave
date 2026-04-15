# Design Brief

## Purpose & Tone
Modern music sharing platform designed as **editorial discovery experience** — not generic playlist tool. Premium, rhythmic, minimalist-luxury aesthetic. Users curate and discover music with intentional visual depth and interactive delight.

## Color Palette

| Token               | Light OKLCH       | Dark OKLCH         | Usage                                    |
| ------------------- | ----------------- | ------------------ | ---------------------------------------- |
| Background          | `0.99 0 0`        | `0.08 0 0`         | Page base, ambient space                 |
| Foreground          | `0.15 0 0`        | `0.95 0 0`         | Primary text, high contrast              |
| Card                | `0.97 0 0`        | `0.12 0 0`         | Content containers, elevated depth      |
| Primary (Violet)    | `0.58 0.23 142`   | `0.68 0.28 142`    | Play buttons, active states              |
| Secondary (Coral)   | `0.76 0.15 35`    | `0.72 0.22 35`     | Accent highlights, warmth                |
| Destructive         | `0.62 0.26 23`    | `0.65 0.28 25`     | Delete, remove, danger actions           |
| Border              | `0.88 0 0`        | `0.22 0 0`         | Subtle dividers, input edges             |

## Typography

| Use        | Font           | Scale (base 16px) | Weight |
| ---------- | -------------- | ----------------  | ------ |
| Display    | GeneralSans    | 2rem–3.5rem       | 700    |
| Body       | DMSans         | 0.875rem–1rem     | 400    |
| Mono       | JetBrainsMono  | 0.75rem–0.875rem  | 400    |

## Spacing & Density
Minimal radius: `0.125rem` (2px) for cards/inputs. Tight padding (8px–16px). Content grid uses alternating card depths for visual rhythm. Music player floats at bottom with glassmorphic styling.

## Structural Zones

| Zone              | Treatment                          | Purpose                          |
| -------- | ---------------------------------- | -------------------------------- |
| Header/Nav        | `bg-card` elevated with `border-b` | Search, navigation fixed on scroll |
| Content Grid      | `bg-background` with card overlays | Song discovery, music tiles |
| Player (Floating) | `glass-effect` + backdrop blur     | Always-visible playback controls |
| Profile Sidebar   | `bg-card` with subtle border       | User stats, avatar, navigation |

## Shape Language
- Cards: 2px border-radius (minimal, modern)
- Buttons: 0–2px radius (flat, intentional)
- Icons: minimal, monoline, 20–24px scale
- Inputs: 2px radius, subtle focus ring with primary color

## Component Patterns
- **Song Cards**: album art (16:9 ratio), waveform accent gradient top, artist/title left-aligned, like/menu buttons overlay
- **Play Button**: large primary-colored circle, pulsing animation on hover
- **Music Player**: glassmorphic bar, progress slider, time display mono font
- **Auth Forms**: minimal labels, dark input fields, primary CTA button
- **Like System**: outline icon → filled on interaction, count right-aligned

## Motion & Interaction
- `transition-smooth`: 0.3s cubic-bezier(0.4, 0, 0.2, 1) for all interactive elements
- `pulse-play`: 2s loop on play button hover
- `slide-up`: 0.4s entrance for modals, cards
- No skeuomorphism; pure digital, crisp micro-interactions

## Signature Detail
**Waveform gradient accent** on song cards: linear gradient (violet → coral → red) applied as text shadow or SVG element, reinforces audio/music metaphor without literal visualization. Creates visual rhythm across grid.

## Dark Mode
Primary theme. Background is near-black (`0.08 0 0`), cards emerge with subtle elevation. Primary accent (violet) elevated to `0.68 0.28 142` for visibility in dark. Foreground text locked at `0.95 0 0` for AA+ contrast.

## Differentiation
- **Waveform visual language** ties every song card to audio identity
- **Glassmorphic player** feels modern, not dated (limited to player only, not full-page effect)
- **Typography hierarchy** through spacing, not just size — breathing room between elements
- **Minimal radius** contrasts with industry trend toward soft/rounded; modern, intentional
- **Violet + coral palette** avoids Spotify green; distinctive, memorable color pairing
