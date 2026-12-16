export const BRAND = {
  name: 'CHAMPION MINDS',
  nameFirst: 'CHAMPION',
  nameSecond: 'MINDS',
  tagline: 'Sharp focus. Smart habits. Win every day.',
  handle: '@ChampionMinds',
  description:
    'Welcome to Champion Minds — your space for sharp focus, smart habits, and real personal growth. No fluff, just practical mindset shifts and clear strategies to help you think better and win every day. Subscribe and level up your mind.',
  colors: {
    deepBlack: '#060A13',
    charcoal: '#0B1222',
    graphite: '#141E33',
    pureWhite: '#FFFFFF',
    gold: '#F5B800',
    goldBright: '#FBBF24',
    softSilver: '#F5B800',
    mutedSilver: '#94A3B8',
    hairline: 'rgba(245, 184, 0, 0.28)',
    subtleSurface: 'rgba(11, 18, 34, 0.88)',
  },
  gradients: {
    obsidian:
      'radial-gradient(circle at 50% 42%, #141E33 0%, #0A101E 55%, #060A13 100%)',
    chiaroscuro:
      'linear-gradient(135deg, #0D1526 0%, #060A13 65%, #121B2E 100%)',
    silverSheen:
      'linear-gradient(90deg, rgba(245,184,0,0) 0%, rgba(251,191,36,0.85) 50%, rgba(245,184,0,0) 100%)',
  },
  fonts: {
    display: '"Montserrat", "Inter", sans-serif',
    body: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  assets: {
    banner: 'assets/branding/banner.jpeg',
    philosopher: 'assets/branding/banner.jpeg',
    profile: 'assets/branding/profile.jpeg',
  },
} as const;
