# Design

## Principles

- Calm, editorial, and legible. The product is about decisions, not spectacle.
- Show reasoning. Scores always come with a breakdown.
- Prefer white space and hairlines over cards inside cards.
- Never use fake social proof or invented numbers.
- Make empty and unconfigured states honest.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#0B1729` | Primary text, dark sections. |
| `ink-soft` | `#2A3A55` | Body text on white. |
| `ink-mute` | `#5B6B85` | Secondary text. |
| `accent` | `#1E5BB8` | Links, bars, focus. |
| `accent-soft` | `#E9F0FB` | Selected states. |
| `mist` | `#F4F7FB` | Section backgrounds. |
| `line` | `#E3E9F2` | Borders and dividers. |

No purple-blue gradients, gradient text, neon glows, or glossy blobs.

## Typography

- **Space Grotesk** for UI and headings.
- **Instrument Serif** italic for short editorial accents.
- Headings are tight and balanced. Body copy is 15–17px with generous leading.

## Layout

- `max-w-content` is 1180px.
- Content pages use `container-content` with responsive padding.
- Sections alternate white and `mist/50` to create rhythm without shadows.
- Cards use `card-surface` sparingly: one surface per idea.

## Components

- Buttons: primary ink, secondary outline, ghost, accent, inverse.
- Badges: neutral, accent, positive, caution.
- Score bars: 1.5px track, accent fill, numeric label.
- Empty states: a short explanation and one action.

## Motion

- One entrance animation per hero (`rise` or `fade`).
- Transitions are color and border changes, not movement.
- Reduced-motion users get near-instant transitions.

## Accessibility

- Visible `:focus-visible` outline.
- Native radio and checkbox inputs with labels.
- Fieldsets and legends for question groups.
- Contrast checked for text on white, mist, and ink.
- No information conveyed by color alone; labels and numbers accompany bars.

## Content rules

- Say “match”, not “prediction”.
- Say “guidance”, not “guarantee”.
- Show salary ranges as source ranges.
- Point to official sources for exams, colleges, and scholarships.
- If a feature is not configured, say so and explain the setup.
