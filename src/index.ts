// ─── IT Companies ─────────────────────────────────────────────────────────────

// Amazon
export const AMAZON_BLACK = '#000000' as const;
export const AMAZON_ORANGE = '#FF9900' as const;

// Apple
export const APPLE_BLACK = '#000000' as const;
export const APPLE_GRAY = '#999999' as const;
export const APPLE_WHITE = '#FFFFFF' as const;

// Google
export const GOOGLE_BLUE = '#4285F4' as const;
export const GOOGLE_GREEN = '#34A853' as const;
export const GOOGLE_RED = '#EA4335' as const;
export const GOOGLE_YELLOW = '#FBBC05' as const;

// IBM
export const IBM_BLUE = '#006699' as const;

// Intel
export const INTEL_BLUE = '#0071C5' as const;

// LinkedIn
export const LINKEDIN_BLUE = '#0A66C2' as const;

// Meta (Facebook)
export const META_BLUE = '#1877F2' as const;
export const META_WHITE = '#FFFFFF' as const;

// Microsoft
export const MICROSOFT_BLUE = '#00A1F1' as const;
export const MICROSOFT_GREEN = '#7CBB00' as const;
export const MICROSOFT_RED = '#F65314' as const;
export const MICROSOFT_YELLOW = '#FFBB00' as const;

// Netflix
export const NETFLIX_BLACK = '#000000' as const;
export const NETFLIX_RED = '#E50914' as const;
export const NETFLIX_WHITE = '#FFFFFF' as const;

// Samsung
export const SAMSUNG_BLACK = '#000000' as const;
export const SAMSUNG_BLUE = '#1428A0' as const;

// Spotify
export const SPOTIFY_BLACK = '#191414' as const;
export const SPOTIFY_GREEN = '#1DB954' as const;
export const SPOTIFY_WHITE = '#FFFFFF' as const;

// Tesla
export const TESLA_RED = '#CC0000' as const;
export const TESLA_WHITE = '#FFFFFF' as const;

// TikTok
export const TIKTOK_BLACK = '#010101' as const;
export const TIKTOK_CYAN = '#69C9D0' as const;
export const TIKTOK_PINK = '#EE1D52' as const;
export const TIKTOK_WHITE = '#FFFFFF' as const;

// X (Twitter)
export const X_BLACK = '#000000' as const;
export const X_WHITE = '#FFFFFF' as const;

// YouTube
export const YOUTUBE_RED = '#FF0000' as const;
export const YOUTUBE_WHITE = '#FFFFFF' as const;

// ─── Global Brands ────────────────────────────────────────────────────────────

// Coca-Cola
export const COCA_COLA_BLACK = '#000000' as const;
export const COCA_COLA_RED = '#F40000' as const;
export const COCA_COLA_WHITE = '#FFFFFF' as const;

// Disney
export const DISNEY_BLUE = '#113CCF' as const;

// IKEA
export const IKEA_BLUE = '#003399' as const;
export const IKEA_YELLOW = '#FFDA1A' as const;

// Louis Vuitton
export const LOUIS_VUITTON_BEIGE = '#E3C99A' as const;
export const LOUIS_VUITTON_BROWN = '#6B3F23' as const;

// McDonald's
export const MC_DONALDS_RED = '#DA291C' as const;
export const MC_DONALDS_YELLOW = '#FFCC00' as const;

// Nike
export const NIKE_BLACK = '#111111' as const;
export const NIKE_WHITE = '#FFFFFF' as const;

// Pepsi
export const PEPSI_BLUE = '#004B93' as const;
export const PEPSI_DARK_BLUE = '#05345C' as const;
export const PEPSI_RED = '#ED1C24' as const;

// Red Bull
export const RED_BULL_BLUE = '#223971' as const;
export const RED_BULL_RED = '#CC1E29' as const;
export const RED_BULL_SILVER = '#B0B0B0' as const;
export const RED_BULL_YELLOW = '#FFC906' as const;

// Starbucks
export const STARBUCKS_BLACK = '#1E3932' as const;
export const STARBUCKS_GREEN = '#00704A' as const;

// Toyota
export const TOYOTA_RED = '#EB0A1E' as const;
export const TOYOTA_SILVER = '#8C8C8C' as const;

// Uber
export const UBER_BLACK = '#000000' as const;
export const UBER_WHITE = '#FFFFFF' as const;

// Visa
export const VISA_BLUE = '#1A1F71' as const;
export const VISA_GOLD = '#F7A823' as const;

// ─── All brand colors ─────────────────────────────────────────────────────────

export const ALL_BRAND_COLORS = [
  AMAZON_BLACK,
  AMAZON_ORANGE,
  APPLE_BLACK,
  APPLE_GRAY,
  APPLE_WHITE,
  COCA_COLA_BLACK,
  COCA_COLA_RED,
  COCA_COLA_WHITE,
  DISNEY_BLUE,
  GOOGLE_BLUE,
  GOOGLE_GREEN,
  GOOGLE_RED,
  GOOGLE_YELLOW,
  IBM_BLUE,
  IKEA_BLUE,
  IKEA_YELLOW,
  INTEL_BLUE,
  LINKEDIN_BLUE,
  LOUIS_VUITTON_BEIGE,
  LOUIS_VUITTON_BROWN,
  MC_DONALDS_RED,
  MC_DONALDS_YELLOW,
  META_BLUE,
  META_WHITE,
  MICROSOFT_BLUE,
  MICROSOFT_GREEN,
  MICROSOFT_RED,
  MICROSOFT_YELLOW,
  NETFLIX_BLACK,
  NETFLIX_RED,
  NETFLIX_WHITE,
  NIKE_BLACK,
  NIKE_WHITE,
  PEPSI_BLUE,
  PEPSI_DARK_BLUE,
  PEPSI_RED,
  RED_BULL_BLUE,
  RED_BULL_RED,
  RED_BULL_SILVER,
  RED_BULL_YELLOW,
  SAMSUNG_BLACK,
  SAMSUNG_BLUE,
  SPOTIFY_BLACK,
  SPOTIFY_GREEN,
  SPOTIFY_WHITE,
  STARBUCKS_BLACK,
  STARBUCKS_GREEN,
  TESLA_RED,
  TESLA_WHITE,
  TIKTOK_BLACK,
  TIKTOK_CYAN,
  TIKTOK_PINK,
  TIKTOK_WHITE,
  TOYOTA_RED,
  TOYOTA_SILVER,
  UBER_BLACK,
  UBER_WHITE,
  VISA_BLUE,
  VISA_GOLD,
  X_BLACK,
  X_WHITE,
  YOUTUBE_RED,
  YOUTUBE_WHITE,
] as const;

export type BrandColor = (typeof ALL_BRAND_COLORS)[number];
