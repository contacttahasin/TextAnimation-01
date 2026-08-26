# TextAnimation-01 — Particle Text

A canvas-based particle text animation for Next.js, written in TypeScript and styled with Tailwind CSS.
Text is rasterized to an offscreen canvas, sampled into particles, scattered, and then gathered back into
place. The pointer repels nearby particles, and `prefers-reduced-motion` is respected.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Usage

```tsx
import ParticleText from '@/components/ParticleText';

<div className="h-[360px] w-full bg-[#09090f]">
  <ParticleText
    text="Future Interfaces"
    particleSize={2.2}
    density={4}
    color="#f8fafc"
    highlightColor="#8b5cf6"
    scatter={190}
    gatherDuration={1600}
    stagger={420}
    pointerRepel={42}
    repelRadius={120}
    idleDrift={0.8}
    trigger="mount"
    fontSize="clamp(3.5rem, 13vw, 9rem)"
    fontWeight={800}
    fontFamily="inherit"
    glow
  />
</div>
```

The component is a client component (`'use client'`), so it can be imported directly into a server
component page.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `'React Bits'` | Text to render as particles. |
| `particleSize` | `number` | `2` | Base particle size in pixels. |
| `density` | `number` | `4` | Sampling step in pixels; lower means more particles. |
| `color` | `string` | `'#ffffff'` | Base particle color (6-digit hex). |
| `highlightColor` | `string` | `'#8b5cf6'` | Gradient/glow color blended across the text. |
| `scatter` | `number` | `180` | Scatter distance before gathering. |
| `gatherDuration` | `number` | `1600` | Gather animation duration in ms. |
| `stagger` | `number` | `420` | Max per-particle start delay in ms. |
| `pointerRepel` | `number` | `40` | Repel strength at the pointer. |
| `repelRadius` | `number` | `120` | Repel radius in pixels. |
| `idleDrift` | `number` | `0.7` | Idle drift amplitude after gathering. |
| `trigger` | `'mount' \| 'hover' \| 'click'` | `'mount'` | What replays the gather animation. |
| `fontSize` | `number \| string` | `'clamp(3rem, 12vw, 8rem)'` | Number (px) or any CSS length. |
| `fontWeight` | `number \| string` | `800` | Font weight used for rasterization. |
| `fontFamily` | `string` | `'inherit'` | `'inherit'` picks up the container font. |
| `glow` | `boolean` | `true` | Canvas shadow glow around particles. |
| `className` | `string` | `''` | Extra classes on the wrapper. |
| `style` | `CSSProperties` | — | Inline styles on the wrapper. |

The wrapper fills its parent, so give the parent an explicit height.

## Accessibility

- The visible text is exposed through `aria-label` plus a screen-reader-only span; the canvas is `aria-hidden`.
- With `prefers-reduced-motion: reduce`, particles render in place with no scatter, drift, or repel.

## Tech

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4
