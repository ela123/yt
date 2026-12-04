export const BRAND = {
  name: 'ELEVIO',
  tagline: '',
  handle: '@ELEVIO',
  colors: {
    deepBlack: '#070B14',
    charcoal: '#0F172A',
    graphite: '#1E293B',
    pureWhite: '#F8FAFC',
    softSilver: '#38BDF8',
    mutedSilver: '#94A3B8',
    hairline: 'rgba(56, 189, 248, 0.22)',
    subtleSurface: 'rgba(15, 23, 42, 0.88)',
  },
  gradients: {
    obsidian: 'radial-gradient(circle at 50% 45%, #162447 0%, #0B1120 55%, #070B14 100%)',
    chiaroscuro: 'linear-gradient(135deg, #0F172A 0%, #070B14 65%, #131C31 100%)',
    silverSheen: 'linear-gradient(90deg, rgba(56,189,248,0) 0%, rgba(56,189,248,0.75) 50%, rgba(245,158,11,0) 100%)',
  },
  fonts: {
    display: '"Space Grotesk", "Inter", sans-serif',
    body: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  assets: {
    philosopher: 'assets/branding/philosopher.jpg',
    profile: 'assets/branding/profile.jpg',
  },
} as const;
