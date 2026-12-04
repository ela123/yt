# AETHER — YouTube Motion Graphics

A Remotion + React + TypeScript motion-graphics system for the **AETHER** YouTube channel (`@AETHER`).

## Setup

```bash
npm install
```

## Development & Preview

Start Remotion Studio to preview `FinalVideo` and individual compositions (in the `Parts-Preview` folder):

```bash
npm run dev
```

Type-check the project:

```bash
npm run build
```

## Render Final Video

Render the single unified video (`FinalVideo`) to `out/final.mp4`:

```bash
npm run render
```

## Customization

- **Brand & Look**: Edit [src/config/brand.ts](src/config/brand.ts) (channel name, tagline, handle, colors, gradients, fonts, and asset paths).
- **Timing & Springs**: Edit [src/config/animation.ts](src/config/animation.ts) (`TIMING` and `SPRING_CONFIGS`).
- **Master Timeline**: Edit [src/compositions/FinalVideo.tsx](src/compositions/FinalVideo.tsx).
