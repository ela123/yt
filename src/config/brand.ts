export const BRAND = {
  name: 'ELEVIO',
  tagline: 'Think deeper. Grow further.',
  handle: '@ELEVIO',
  colors: {
    deepBlack: '#050505',
    charcoal: '#111111',
    graphite: '#202020',
    pureWhite: '#FFFFFF',
    softSilver: '#B8B8B8',
    mutedSilver: '#7A7A7A',
    hairline: 'rgba(255, 255, 255, 0.14)',
    subtleSurface: 'rgba(17, 17, 17, 0.88)',
  },
  gradients: {
    obsidian: 'radial-gradient(circle at 50% 45%, #181818 0%, #0A0A0A 55%, #050505 100%)',
    chiaroscuro: 'linear-gradient(135deg, #161616 0%, #050505 65%, #0D0D0D 100%)',
    silverSheen: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.65) 50%, rgba(255,255,255,0) 100%)',
  },
  fonts: {
    display: '"Cormorant Garamond", Georgia, serif',
    body: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  assets: {
    philosopher: 'assets/branding/philosopher.jpg',
  },
} as const;
