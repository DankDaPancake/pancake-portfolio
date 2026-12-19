export type Locale = 'en' | 'vi';
export type LocalizedText = Record<Locale, string>;
export type ThemeId = 'coffee' | 'chess' | 'cafe';

export interface SiteSettings {
  activeTheme: ThemeId;
  defaultLocale: Locale;
  siteTitle: string;
  favicon: string;
  metaDescription?: Partial<LocalizedText>;
}

export interface ProfileData {
  identity: {
    name: LocalizedText;
    role: LocalizedText;
    bio: LocalizedText;
    portraitAlt: LocalizedText;
    portrait?: string | null;
    links: { linkedin: string; github: string; email?: string | null; cv?: string | null };
  };
  highlights: LocalizedText[];
  skills: { id: string; label: LocalizedText; items: string[] }[];
  experience: { id: string; name: string; period: LocalizedText; description: LocalizedText }[];
  projects: {
    id: string;
    name: string;
    period?: Partial<LocalizedText> | null;
    description: LocalizedText;
    technologies: string[];
    url?: string | null;
    linkLabel?: Partial<LocalizedText> | null;
    image?: string | null;
  }[];
}

export interface BaseThemeConfig {
  colors: Record<string, string>;
  typography: { display: string; body: string; mono: string; googleFontsUrl?: string };
  media?: Record<string, string | null>;
  features?: Record<string, boolean>;
  rough?: { roughness: number; bowing: number };
}

export interface ThemeProps {
  profile: ProfileData;
  config: BaseThemeConfig;
  locale: Locale;
}
