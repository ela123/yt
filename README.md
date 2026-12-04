# ELEVIO — Cinematic YouTube Motion Graphics System

A deterministic, frame-based Remotion + React + TypeScript motion graphics system for **ELEVIO** (*"Think deeper. Grow further."*).

## Setup & Installation

```bash
npm install
npm run build   # Runs tsc --noEmit
```

## Development & Preview

```bash
npm run dev     # Opens Remotion Studio
```

Registered compositions in `src/Root.tsx`:
- `ElevioIntro` (1920×1080, 30 FPS) + `ElevioIntro-720p`
- `ElevioOutro` (1920×1080, 30 FPS) + `ElevioOutro-720p`
- `ElevioHookTransition` (1920×1080, 30 FPS)
- `ElevioLowerThird` (1920×1080, 30 FPS, transparent)
- `ElevioSubscribeNudge` (1920×1080, 30 FPS, transparent)

## Rendering Commands

```bash
npm run render:intro        # -> renders/elevio-intro.mp4 (H.264)
npm run render:outro        # -> renders/elevio-outro.mp4 (H.264)
npm run render:transition   # -> renders/elevio-hook-transition.mp4 (H.264)
npm run render:lower-third  # -> renders/elevio-lower-third.mov (ProRes 4444 + alpha)
npm run render:nudge        # -> renders/elevio-subscribe-nudge.mov (ProRes 4444 + alpha)
```

### Transparent Export (ProRes 4444)
`ElevioLowerThird` and `ElevioSubscribeNudge` render with `backgroundColor: 'transparent'` using:
`--codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --image-format=png`

## Brand & Asset Customization

- **Brand tokens & copy**: Edit `src/config/brand.ts` (`name`, `tagline`, `handle`, `colors`, `fonts`, `assets`).
- **Timing & springs**: Edit `src/config/animation.ts` (`FPS`, `SPRING_CONFIGS`, `EASINGS`, `TIMING`).
- **Subscriber count & lower-third props**: Pass `channelName`, `subscriberCount`, `avatar`, `buttonLabel`, `duration`, and `theme` (`'light' | 'dark'`) to `ChannelLowerThird`.
- **Visual & audio assets**: Replace `public/assets/branding/philosopher.jpg` or add local audio files to `public/assets/audio/` (`intro-music.mp3`, `cinematic-whoosh.mp3`, `transition.mp3`).
